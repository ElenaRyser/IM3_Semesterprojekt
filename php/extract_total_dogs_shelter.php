<?php
/**
 * Extract: Hunde in Tierheimen (CSV)
 *
 * Liest data/total_dogs_shelter.csv mit readCsv() aus extract_helpers.php.
 * Die Spalte AnimalCentre enthält hier die Anzahl Hunde in Tierheimen.
 *
 * Rückgabe: [['Year' => '2016', 'Month' => '1', 'AnimalCentre' => '1326'], ...]
 */

declare(strict_types=1);

require_once __DIR__ . '/extract_helpers.php';

$totalDogsShelter = readCsv('total_dogs_shelter.csv');

showIfCalledDirectly(__FILE__, $totalDogsShelter, 'Zeilen');

return $totalDogsShelter;
