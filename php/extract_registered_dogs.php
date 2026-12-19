<?php
/**
 * Extract: Registrierte Hunde in der Schweiz (CSV)
 *
 * Liest data/registered_dogs.csv mit readCsv() aus extract_helpers.php.
 *
 * Rückgabe: [['Year' => '2016', 'Month' => '1', 'Total' => '485504'], ...]
 */

declare(strict_types=1);

require_once __DIR__ . '/extract_helpers.php';

$registeredDogs = readCsv('registered_dogs.csv');

showIfCalledDirectly(__FILE__, $registeredDogs, 'Zeilen');

return $registeredDogs;
