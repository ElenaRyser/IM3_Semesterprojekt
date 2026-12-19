-- ============================================================================
-- DATENBANKSCHEMA FÜR HUNDEDATEN-PROJEKT
-- ============================================================================
--
-- Einmal in phpMyAdmin ausführen, bevor php/load.php zum ersten Mal läuft.
--
-- ENGINE=InnoDB: Nur InnoDB unterstützt Transaktionen. load.php braucht sie,
-- damit bei einem Fehler alle Änderungen zurückgenommen werden (Rollback).
-- utf8mb4: Umlaute und Sonderzeichen werden korrekt gespeichert.

-- Tabelle: Monatliche Hunde-Statistiken (aus den drei CSV-Dateien)
CREATE TABLE IF NOT EXISTS monthly_dog_statistics (
    id INT PRIMARY KEY AUTO_INCREMENT,
    year INT NOT NULL,
    month INT NOT NULL,
    dogsInLand INT,
    dogsInShelter INT,
    dogShelters INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    -- Jeder Monat darf nur einmal vorkommen.
    -- Der Schlüssel dient gleichzeitig als Index für Abfragen nach Jahr
    -- (WHERE year BETWEEN … in unload.php) und für ORDER BY year, month.
    -- Ein zusätzlicher Index nur auf year ist darum nicht nötig.
    UNIQUE KEY unique_year_month (year, month)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabelle: Hunde-Bilder (URLs von der Dog CEO API)
CREATE TABLE IF NOT EXISTS dog_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    imageUrl VARCHAR(500) NOT NULL,
    validated TINYINT(1) DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Jede Bild-URL darf nur einmal gespeichert werden.
    UNIQUE KEY unique_image_url (imageUrl),

    -- unload.php fragt WHERE validated = 1 ab.
    INDEX idx_validated (validated)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
