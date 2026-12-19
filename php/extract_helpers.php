<?php
/**
 * Gemeinsame Funktionen für alle Extract-Dateien.
 *
 * Die drei CSV-Extracts lesen gleich aufgebaute Dateien ein. Damit der Code
 * nicht dreimal kopiert wird, steht er einmal hier und wird mit
 * require_once eingebunden.
 */

declare(strict_types=1);

/**
 * Liest eine CSV-Datei ein und gibt jede Zeile als assoziatives Array zurück.
 *
 * - Die erste Zeile enthält die Spaltennamen (Leerzeichen werden entfernt).
 * - Leere Zeilen werden übersprungen.
 * - Zeilen mit falscher Spaltenanzahl werden übersprungen, statt einen
 *   Fehler auszulösen.
 *
 * Beispiel: readCsv('registered_dogs.csv')
 *   → [['Year' => '2016', 'Month' => '1', 'Total' => '485504'], ...]
 *
 * @param string $fileName Dateiname im Ordner data/
 * @return array<int, array<string, string>>
 */
function readCsv(string $fileName): array
{
    $path = __DIR__ . '/../data/' . $fileName;

    $handle = @fopen($path, 'r');
    if ($handle === false) {
        throw new RuntimeException("CSV-Datei nicht gefunden: data/{$fileName}");
    }

    // Erste Zeile = Spaltennamen
    $firstRow = fgetcsv($handle, null, ',', '"', '');
    if ($firstRow === false) {
        fclose($handle);
        return []; // leere Datei
    }
    $header = array_map('trim', $firstRow);

    $rows = [];
    while (($row = fgetcsv($handle, null, ',', '"', '')) !== false) {
        if ($row[0] === null || trim($row[0]) === '') {
            continue; // leere Zeile
        }
        if (count($row) !== count($header)) {
            continue; // kaputte Zeile
        }
        $rows[] = array_combine($header, $row);
    }
    fclose($handle);

    return $rows;
}

/**
 * Zeigt die Daten zur Kontrolle an, wenn eine Extract-Datei direkt im
 * Browser geöffnet wird. Wird sie von transform.php eingebunden, passiert nichts.
 *
 * @param string $extractFile __FILE__ der aufrufenden Extract-Datei
 * @param array  $data        die eingelesenen Daten
 * @param string $unit        Bezeichnung für die Anzahl, z. B. "Zeilen"
 */
function showIfCalledDirectly(string $extractFile, array $data, string $unit): void
{
    if (realpath($_SERVER['SCRIPT_FILENAME']) !== $extractFile) {
        return;
    }

    header('Content-Type: text/plain; charset=utf-8');
    print_r($data);
    echo count($data) . " {$unit}\n";
}
