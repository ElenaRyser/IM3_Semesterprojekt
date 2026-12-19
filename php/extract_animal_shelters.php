<?php
/**
 * Extract: Registrierte Tierheime (CSV)
 *
 * Liest data/animal_shelters.csv mit readCsv() aus extract_helpers.php.
 * Die Spalte AnimalCentre enthält hier die Anzahl registrierter Tierheime.
 *
 * Rückgabe: [['Year' => '2016', 'Month' => '1', 'AnimalCentre' => '9'], ...]
 */

declare(strict_types=1);

require_once __DIR__ . '/extract_helpers.php';

$animalShelters = readCsv('animal_shelters.csv');

showIfCalledDirectly(__FILE__, $animalShelters, 'Zeilen');

return $animalShelters;
