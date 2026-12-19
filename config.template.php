<?php
/**
 * Vorlage für die Zugangsdaten (ohne echte Werte).
 *
 * So legst du deine eigene Fassung an – im Hauptordner des Projekts:
 *
 *     cp config.template.php config.php
 *
 * Danach in config.php die echten Werte eintragen.
 * config.php steht in .gitignore und landet nie auf GitHub. PhpStorm lädt sie
 * trotzdem per FTP auf den Server, denn dort wird sie gebraucht.
 * Diese Vorlage bleibt im Repository, damit alle wissen, welche Angaben nötig sind.
 */

// --- Zugangsdaten zur Datenbank ---------------------------------------------
//
// Alle Werte stehen im Control Panel von Hostpoint.
// Hostpoint setzt den Kontonamen vor Host, Datenbank und Benutzer, z. B.:
//
//   Host       konto.mysql.db.hostpoint.ch
//   Datenbank  konto_im3
//   Benutzer   konto_im3

$host     = '';
$dbname   = '';
$username = '';
$password = '';

// --- DSN: die Adresse der Datenbank -----------------------------------------
//
// charset=utf8mb4 sorgt dafür, dass Umlaute richtig ankommen.

$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

// --- Optionen für PDO -------------------------------------------------------

$options = [
    // Fehler lösen eine Exception aus, statt still zu scheitern.
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,

    // Zeilen kommen als assoziative Arrays zurück: $row['year'].
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,

    // Platzhalter werden von der Datenbank selbst eingesetzt, nicht von PHP.
    PDO::ATTR_EMULATE_PREPARES   => false,
];

// --- Schlüssel für den ETL-Prozess ------------------------------------------
//
// php/load.php läuft nur mit diesem Schlüssel:
//
//     https://deine-domain.ch/php/load.php?key=DEIN_SCHLÜSSEL
//
// Ohne Schlüssel könnte jede Person im Internet die Datenbank neu laden.
// Einen zufälligen Schlüssel erzeugen, z. B. im Terminal:
//
//     php -r 'echo bin2hex(random_bytes(16)), PHP_EOL;'
//
// Bleibt der Wert leer, verweigert load.php jeden Aufruf aus dem Browser.

$etlKey = '';
