<?php
/**
 * Load – schreibt die bereinigten Daten aus transform.php mit PDO in MySQL.
 *
 * Ablauf: load.php -> transform.php -> extract_*.php
 * Ein Aufruf von load.php reicht für den ganzen ETL-Prozess.
 *
 * Vorher sql/schema.sql in phpMyAdmin ausführen.
 *
 * Aufruf nur mit dem geheimen Schlüssel aus config.php ($etlKey):
 *   load.php?key=…             Daten neu laden
 *   load.php?key=…&refresh=1   zusätzlich neue Hundebilder von der API holen
 * Im Terminal (php php/load.php) braucht es keinen Schlüssel.
 *
 * Speichert:
 * - Monatliche Hundedaten in monthly_dog_statistics
 * - Geprüfte Bild-URLs in dog_images
 *
 * Alle Schreiboperationen laufen in einer Transaktion. Entweder wird der
 * komplette neue Datenstand gespeichert oder bei einem Fehler gar nichts.
 */

declare(strict_types=1);

header('Content-Type: text/plain; charset=utf-8');

$configPath = __DIR__ . '/../config.php';

if (!is_file($configPath)) {
    http_response_code(503);
    exit("Konfiguration fehlt.\n");
}

require $configPath;

// Zugriffsschutz: Im Browser nur mit dem richtigen Schlüssel (?key=…).
// hash_equals vergleicht in konstanter Zeit, damit man den Schlüssel
// nicht über die Antwortzeit erraten kann.
$isCli = PHP_SAPI === 'cli';
// trim(): Leerzeichen entfernen, die beim Kopieren oft mitkommen.
$expectedKey = trim((string)($etlKey ?? ''));
$givenKey = trim((string)($_GET['key'] ?? ''));

if (!$isCli && $expectedKey === '') {
    // In config.php fehlt $etlKey: load.php bleibt ganz gesperrt.
    http_response_code(503);
    exit("Gesperrt: In config.php ist kein Schlüssel (\$etlKey) hinterlegt.\n");
}

if (!$isCli && !hash_equals($expectedKey, $givenKey)) {
    http_response_code(403);
    exit("Zugriff verweigert: Schlüssel fehlt oder ist falsch.\n");
}

// Ab hier ist der Aufruf erlaubt. extract_image_dog.php prüft diese Konstante,
// bevor es auf ?refresh=1 reagiert.
define('ETL_AUTHORIZED', true);

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (Throwable $error) {
    // Genaue Meldung nur ins Server-Log, nicht in den Browser.
    error_log('load.php: Datenbankverbindung fehlgeschlagen: ' . $error->getMessage());
    http_response_code(500);
    exit("Datenbankverbindung fehlgeschlagen. Details stehen im Server-Log.\n");
}

$result = include __DIR__ . '/transform.php';

if (!is_array($result)) {
    die("FEHLER: transform.php hat kein Array zurückgegeben.\n");
}

echo "Transform wurde erfolgreich geladen.\n";
echo "Keys: " . implode(', ', array_keys($result)) . "\n";

$monthlyData = $result['monthlyDogData'];
$imageData = $result['dogImageData'];
$metadata = $result['metadata'];

echo "Transform liefert " . count($monthlyData) . " Monatsdaten.\n";
echo "Transform liefert " . count($imageData) . " Bild-URLs.\n\n";

// Ohne Daten nichts löschen – sonst wäre die Datenbank danach leer.
if ($monthlyData === [] || $imageData === []) {
    http_response_code(500);
    exit("Abbruch: Transform hat keine Monatsdaten oder keine Bilder geliefert. Datenbank bleibt unverändert.\n");
}

try {
    echo "Verbindung steht.\n\n";

    $pdo->beginTransaction();

    $deletedStats = $pdo->exec('DELETE FROM monthly_dog_statistics');
    $deletedImages = $pdo->exec('DELETE FROM dog_images');

    echo $deletedStats . " alte Monatsdaten gelöscht.\n";
    echo $deletedImages . " alte Bild-URLs gelöscht.\n\n";

    // Insert monatliche Statistiken
    $insertStat = $pdo->prepare(
        'INSERT INTO monthly_dog_statistics
            (year, month, dogsInLand, dogsInShelter, dogShelters)
         VALUES
            (:year, :month, :dogsInLand, :dogsInShelter, :dogShelters)'
    );

    foreach ($monthlyData as $row) {
        $insertStat->execute([
            'year' => $row['year'],
            'month' => $row['month'],
            'dogsInLand' => $row['dogsInLand'],
            'dogsInShelter' => $row['dogsInShelter'],
            'dogShelters' => $row['dogShelters'],
        ]);
    }

    // Insert Bild-URLs (nur die URLs, nicht die Dateien selbst)
    $insertImage = $pdo->prepare(
        'INSERT INTO dog_images (imageUrl, validated) VALUES (:imageUrl, :validated)'
    );

    foreach ($imageData as $row) {
        $insertImage->execute([
            'imageUrl' => $row['imageUrl'],
            'validated' => (int)$row['validated'],
        ]);
    }

    $pdo->commit();

    echo count($monthlyData) . " Monatsdaten geschrieben.\n";
    echo count($imageData) . " Bild-URLs geschrieben.\n\n";

    $totalStats = $pdo->query('SELECT COUNT(*) FROM monthly_dog_statistics')->fetchColumn();
    echo "In monthly_dog_statistics stehen jetzt {$totalStats} Zeilen.\n\n";

    $totalImages = $pdo->query('SELECT COUNT(*) FROM dog_images')->fetchColumn();
    echo "In dog_images stehen jetzt {$totalImages} Zeilen.\n\n";

    $check = $pdo->query(
        'SELECT year, COUNT(*) AS months,
                MIN(dogsInLand) AS minLand, MAX(dogsInLand) AS maxLand,
                MIN(dogsInShelter) AS minShelter, MAX(dogsInShelter) AS maxShelter,
                MIN(dogShelters) AS minShelters, MAX(dogShelters) AS maxShelters
         FROM monthly_dog_statistics
         GROUP BY year
         ORDER BY year'
    );

    echo "Datenbereich pro Jahr:\n";
    foreach ($check->fetchAll() as $year) {
        echo "  {$year['year']}: {$year['months']} Monate\n";
        echo "    - Hunde im Land: {$year['minLand']} – {$year['maxLand']}\n";
        echo "    - Hunde im Tierheim: {$year['minShelter']} – {$year['maxShelter']}\n";
        echo "    - Tierheime: {$year['minShelters']} – {$year['maxShelters']}\n";
    }

} catch (Throwable $error) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log('load.php: Load fehlgeschlagen: ' . $error->getMessage());
    http_response_code(500);
    exit("Load fehlgeschlagen, die Datenbank bleibt unverändert. Details stehen im Server-Log.\n");
}
