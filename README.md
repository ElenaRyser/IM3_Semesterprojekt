# Spurensuche 🐾

**Semesterprojekt — Interaktive Medien III (IM3)**  
_FH Graubünden (FHGR)_

- **Website:** https://im3-projekt.otiwovuw.myhostpoint.ch/index.html
- **Daten:** [Identitas AG, Tierstatistik (Open Data)](https://tierstatistik.identitas.ch/de/)
- **API:** [Dog CEO API](https://dog.ceo/dog-api/)

---

## Projektübersicht

**Spurensuche** ist eine datenjournalistische Website über Hunde und Tierheime in der Schweiz. Seit 2018 ist die Zahl der registrierten Hunde um rund 10 % gestiegen, die Zahl der Hunde in Tierheimen aber um rund 40 % gesunken. Sind die Heime also entlastet? Die Data Story prüft diese naheliegende Erklärung mit Daten von Identitas und dem Schweizer Tierschutz STS und zeigt: Ein Teil der Entlastung ist echt, der Bestand an einem Stichtag ist aber viel stärker gesunken als die Aufnahmen. Gleichzeitig vermitteln die STS-Heime deutlich weniger Hunde. Weniger Hunde im Heim heisst deshalb nicht automatisch weniger Arbeit.

## Die Story

Die Website führt in mehreren Abschnitten durch die Daten und die daraus entstehende Fragestellung:

**Fragestellung:** Wie hat sich das Verhältnis zwischen der allgemeinen Hundepopulation in der Schweiz, der physischen Tierheim-Infrastruktur und dem tatsächlichen Belegungsdruck in den Tierheimen zwischen 2018 und 2025 entwickelt?

1. **Prolog – Das Bild im Kopf:** Einstieg über die verbreitete Vorstellung überfüllter Tierheime und Medienberichte nach der Pandemie. Eine Schätzfrage: Wie hat sich die Zahl der Hunde in Schweizer Tierheimen seit 2018 verändert?
2. **Kapitel 1 – Der Widerspruch:** Seit 2018 ist die Zahl der registrierten Hunde in der Schweiz um rund 10 % gestiegen (von rund 501’000 Ende 2018 auf 552’538 Ende 2025). In den Tierheimen ist es umgekehrt: von 2’156 Hunden Ende 2018 auf 1’288 Ende 2025, rund 40 % weniger.
3. **Kapitel 2 – Die falsche Spur:** Ist der Rückgang nur ein Zählfehler? Die Statistik beginnt mit der Hundedatenbank AMICUS am 1.1.2016, seither wurden laufend Heime erfasst: 11 (2016), 42 (2018), 91 (2025). Obwohl sich die Zahl der erfassten Heime seit 2018 mehr als verdoppelt hat, ist die Zahl der Hunde im Heim um rund 40 % gesunken. Das spricht dafür, dass der Rückgang echt ist. «51 Hunde pro Heim 2018, 14 im Jahr 2025» ist darum kein Beleg für Entlastung.
4. **Kapitel 3 – Zwei Arten zu zählen:** Identitas zählt, wie viele Hunde an einem Stichtag im Heim sind (das Foto), der Schweizer Tierschutz STS, wie viele im Lauf eines Jahres ankommen (der Film). 2024 nahmen die STS-Heime 1’826 Hunde auf, nur 12 weniger als im Vorjahr; 1’009 davon wurden freiwillig abgegeben, 17 % mehr als 2023. Eine Simulation zeigt, warum ein kleinerer Bestand nicht wenigerEine Simulation zeigt, warum ein kleinerer Bestand nicht automatisch weniger Arbeit bedeutet.
5. **Kapitel 4 – Wer schnell geht und wer bleibt:** Die meisten Hunde finden schnell ein Zuhause, alte, kranke und schwierige Hunde bleiben lange. Dazu drei Hürden bei der Vermittlung. 2025 nahmen die STS-Heime 1’696 Hunde auf, vermittelt wurden noch 695 Hunde (2020: 1’260). Entspannt hat sich die Lage laut Schweizer Tierschutz nicht.
6. **Fazit – Der Zwinger ist leerer, aber nicht leichter:** Antwort auf die Fragestellung, was die Daten zeigen, was sie nicht zeigen und was das für die Heime heisst.

Die Website ist als fortlaufende Data Story aufgebaut. Sie kombiniert Texte, Kennzahlen und Diagramme.

## Schwierigkeiten

Zu Beginn empfanden wir den Unterricht teilweise als unstrukturiert. Dadurch war für uns nicht immer nachvollziehbar, was genau unsere Aufgabe war. Es fiel uns auch schwer, die Inputs im Unterricht direkt aufzunehmen und in konkrete Arbeitsschritte zu übersetzen.

Der UX-Input brachte anschliessend einen ersten Lichtblick: Wir begannen, die Aufgabenstellung und den Aufbau des Projekts besser zu verstehen. Der Code-Input von Wolfgang half uns danach ebenfalls weiter. Trotzdem mussten wir vieles selbstständig nacharbeiten und uns zusätzliche Erklärungen und Lösungen erarbeiten, weil die Vermittlung im Unterricht für uns teilweise schwierig nachzuvollziehen war.

Eine weitere Herausforderung war das Zusammenspiel von Frontend und Backend. Die Daten mussten so aufbereitet und bereitgestellt werden, dass sie im Frontend korrekt dargestellt werden konnten. Dafür war eine gute Kommunikation im Team wichtig. Wir mussten uns regelmässig abstimmen, damit Datenstruktur, technische Umsetzung und Gestaltung zusammenpassen. Rückblickend ist uns diese Zusammenarbeit gut gelungen.

## Learnings

- **Daten verständlich erzählen:** Wir haben gelernt, Daten nicht nur darzustellen, sondern sie in eine nachvollziehbare Geschichte mit einer klaren Fragestellung einzubetten.
- **ETL-Prozess verstehen:** Wir haben uns mit den einzelnen Schritten Extract, Transform, Load und Unload auseinandergesetzt und gelernt, wie Daten aus unterschiedlichen Quellen eingelesen, aufbereitet, in einer Datenbank gespeichert und für die Website wieder ausgegeben werden.
- **Datenaufbereitung:** Wir haben gelernt, dass Rohdaten nicht automatisch in der Form vorliegen, die das Frontend benötigt. Die Struktur und das Format müssen zum jeweiligen Verwendungszweck passen.
- **Frontend und Backend verbinden:** Das Projekt hat gezeigt, wie wichtig ein gemeinsames Verständnis der Datenstruktur ist, damit die Daten im Frontend korrekt visualisiert werden.
- **Selbstständiges Problemlösen:** Weil nicht alle Schritte im Unterricht für uns direkt nachvollziehbar waren, mussten wir vieles selbstständig recherchieren, testen und nacharbeiten. Hier haben wir viel mit KI gearbeitet, die uns Schritt für Schritt den Prozess geschrieben und erklärt hat, sodass wir unseren Code auch verstehen.
- **Kommunikation im Team und Zusammenarbeit:** Eine regelmässige Kommunikation war entscheidend, um die Arbeit von Frontend und Backend aufeinander abzustimmen.
  Wir informierten uns gegenseitig über unsere aktuellen Arbeitsschritte und den Projektstand, sodass alle Beteiligten wussten, woran die anderen arbeiteten.
  Durch gegenseitiges Feedback konnten wir Unklarheiten frühzeitig klären, unsere Arbeit vereinheitlichen und das Projekt laufend verbessern. Rückblickend ist uns die Zusammenarbeit gut gelungen, wodurch die einzelnen Bestandteile zu einem stimmigen Gesamtergebnis zusammengeführt werden konnten.

## Fazit

Die Recherche zeigt: Weniger Hunde im Tierheim heisst nicht automatisch weniger Arbeit. Ein Teil der Entlastung ist echt, der Bestand ist aber viel stärker gesunken als die Aufnahmen, und die STS-Heime vermitteln heute rund 45 % weniger Hunde als 2020. Den Belegungsdruck selbst misst keine öffentliche Statistik.

Spurensuche verbindet Datenaufbereitung, Webentwicklung und Storytelling. Während der Arbeit haben wir uns sowohl mit der technischen Verarbeitung der Daten als auch mit ihrer verständlichen Darstellung auseinandergesetzt. Besonders deutlich wurde, dass ein funktionierendes Datenprojekt nicht nur aus einzelnen technischen Komponenten besteht: Entscheidend ist auch, dass die Daten, die Geschichte und die Gestaltung zusammenpassen. Die Zusammenarbeit und die selbstständige Nachbearbeitung waren wichtige Bestandteile unseres Lernprozesses.
 
---

## Benutzte Ressourcen

### Datenquellen

Für die Datenaufbereitung wurden folgende Dateien beziehungsweise Datenquellen verwendet:

- `registered_dogs.csv` — Daten zu registrierten Hunden in der Schweiz.
- `total_dogs_shelter.csv` — Daten zu Hunden in Tierheimen.
- `animal_shelters.csv` — Daten zu registrierten Tierheimen.

Die drei CSV-Dateien stammen aus der Tierstatistik der Identitas AG (Hundedatenbank AMICUS). Heruntergeladen wurden sie von diesen Seiten, die inzwischen nicht mehr erreichbar sind:

- https://tierstatistik.identitas.ch/de/dogs-CH.html
- https://tierstatistik.identitas.ch/de/dogs-Centres.html
- https://tierstatistik.identitas.ch/de/dogs-AnimalCentres.html

Die Dateien liegen deshalb im Ordner `data/` des Repositorys.

- **Schweizer Tierschutz STS** — Hundestatistik 2020–2025 (Aufnahmen, Verzicht-, Findel- und beschlagnahmte Hunde, Vermittlungen), auf Anfrage per E-Mail erhalten am 24.09.2026. Die Zahlen sind im JavaScript hinterlegt, da es dafür keine API gibt.
- **Dog CEO API** — Quelle für zufällig geladene Hundebilder: https://dog.ceo/dog-api/
- **Recherche** — Medienberichte und Merkblätter aus dem Quellenverzeichnis der Website (u. a. Blick, SRF, Plattform J, 20 Minuten, STS-Tierschutzstatistik 2024, Merkblatt zu AMICUS).

Die Hundebilder dienen der visuellen Gestaltung und haben keinen direkten Zusammenhang mit den statistischen Daten.

### Technologien und Werkzeuge

- **HTML, CSS und JavaScript** — Aufbau, Gestaltung und Interaktivität der Website.
- **PHP** — Verarbeitung der Daten und Bereitstellung der Datenbankinhalte.
- **MySQL** — Speicherung der aufbereiteten statistischen Daten.
- **Chart.js** — Darstellung der Diagramme.
- **Hostpoint** — Hosting der Website und Datenbank.
- **GitHub** — Versionsverwaltung und Zusammenarbeit am Code.
- **PhpStorm** — Bearbeitung der Projektdateien und Upload auf den Server per FTP.

---

## Technische Umsetzung und Datenfluss

Die Datenverarbeitung folgt einer ETL-Pipeline. Dabei werden die Daten aus verschiedenen Quellen eingelesen (Extract), aufbereitet (Transform), in der Datenbank gespeichert (Load) und für die Darstellung auf der Website wieder ausgelesen (Unload).

### 1. Datenbankstruktur – `schema.sql`

Mit der Datei `schema.sql` wird die Struktur der MySQL-Datenbank definiert. Sie enthält zwei separate Tabellen:

| Tabelle                  | Inhalt                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `monthly_dog_statistics` | Monatliche Statistiken zu registrierten Hunden, Hunden in Tierheimen und der Anzahl registrierter Tierheime. Die Daten werden anhand von Jahr und Monat zugeordnet. |
| `dog_images`             | Validierte Bild-URLs von Hunden. Die Tabelle enthält die Bild-URL (`imageUrl`) und den Validierungsstatus (`validated`).                                            |

Die beiden Tabellen enthalten unterschiedliche Daten. Die Hundebilder stammen aus der Dog CEO API und haben keinen direkten statistischen Zusammenhang mit den monatlichen Hundestatistiken.

Die Datenbank schützt sich selbst vor doppelten Einträgen: `UNIQUE (year, month)` erlaubt jeden Monat nur einmal, `UNIQUE (imageUrl)` jede Bild-URL nur einmal. Beide Tabellen nutzen InnoDB, weil nur diese Speicher-Engine Transaktionen unterstützt, die `load.php` für das Zurücksetzen bei Fehlern braucht.

### 2. Extract – Quelldaten einlesen

Die Extract-Dateien lesen Daten aus drei CSV-Dateien und einer API ein:

- `extract_registered_dogs.php`: liest die registrierten Hunde aus `registered_dogs.csv`.
- `extract_total_dogs_shelter.php`: liest die Hunde in Tierheimen aus `total_dogs_shelter.csv`.
- `extract_animal_shelters.php`: liest die Anzahl der Tierheime aus `animal_shelters.csv`.
- `extract_image_dog.php`: ruft über die Dog CEO API 127 zufällige Hundebild-URLs ab (in Paketen von höchstens 50, so viele erlaubt die API pro Anfrage) und speichert sie in `data/dog_images.json`. Bei späteren Läufen wird diese Datei verwendet, statt die API erneut abzufragen. Neue Bilder holt `load.php?key=…&refresh=1`.

Die gemeinsamen Funktionen stehen in `extract_helpers.php`: `readCsv()` liest eine CSV-Datei ein (Spaltennamen aus der ersten Zeile, leere und fehlerhafte Zeilen werden übersprungen), `showIfCalledDirectly()` zeigt die Daten zur Kontrolle an, wenn eine Extract-Datei direkt im Browser geöffnet wird. So steht dieser Code nur einmal im Projekt.

Die drei CSV-Dateien liefern die statistischen Rohdaten. Die API liefert unabhängig davon die Bild-URLs. Die Extract-Dateien geben nur Rohdaten zurück: Geprüft wird erst in `transform.php`.

### 3. Transform – Daten aufbereiten

`transform.php` bereitet die eingelesenen Daten für die Speicherung vor.

**Monatliche Statistiken:**
- Zahlenwerte werden bereinigt und in geeignete Datentypen umgewandelt.
- Die drei CSV-Datensätze werden anhand von Jahr und Monat zusammengeführt.
- Die kombinierten Daten werden chronologisch sortiert.

**Hundebilder:**
- Nur URLs mit gültigem Bildformat (jpg, jpeg, png) werden übernommen, doppelte URLs werden entfernt.
- Jede URL wird per HEAD-Request auf Erreichbarkeit geprüft. Die Anfragen laufen parallel (`curl_multi`), damit die Prüfung nur wenige Sekunden dauert.
- Die Bilddaten werden separat von den statistischen Daten aufbereitet.

Als Ergebnis entstehen zwei getrennte Datenarrays: `monthlyDogData` für die monatlichen Statistiken und `dogImageData` für die validierten Hundebilder. Zusätzlich werden Metadaten zur Verarbeitung bereitgestellt.

### 4. Load – Daten in der Datenbank speichern

`load.php` übernimmt die aufbereiteten Daten und speichert sie in der MySQL-Datenbank.

Der Ablauf umfasst:
1. Laden der Datenbankkonfiguration aus `config.php`. Diese Datei ist nicht im Repository, weil sie die Zugangsdaten enthält. Die Vorlage ohne Werte ist `config.template.php`.
2. Prüfen des geheimen Schlüssels: Im Browser läuft `load.php` nur als `load.php?key=…`, sonst antwortet es mit Status 403. So kann nicht jede Person die Datenbank neu laden.
3. Aufbau einer Datenbankverbindung über PDO.
4. Ausführen von `transform.php`, um die aufbereiteten Daten zu erhalten. Liefert Transform keine Daten, bricht `load.php` ab und die Datenbank bleibt unverändert.
5. Starten einer Transaktion.
6. Löschen der bestehenden Datensätze in den beiden Tabellen.
7. Einfügen der monatlichen Statistiken in `monthly_dog_statistics` und der validierten Bild-URLs in `dog_images`.
8. Bestätigen der Transaktion bei erfolgreicher Verarbeitung oder Zurücksetzen der Änderungen bei einem Fehler.

Die Statistiken und Hundebilder werden in getrennten Tabellen gespeichert. Dadurch bleiben die Bilddaten unabhängig von den statistischen Daten.

### 5. Unload – Daten für das Frontend bereitstellen

`unload.php` liest die benötigten Daten aus der Datenbank und gibt sie als JSON aus. Das Frontend (`script.js`) ruft die Datei per `fetch()` auf.

| Aufruf                      | Inhalt                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `unload.php`                | Monatliche Statistiken 2016–2025 aus `monthly_dog_statistics`, chronologisch sortiert |
| `unload.php?dataset=images` | Validierte Bild-URLs aus `dog_images`                                                 |

- Es werden nur die Spalten abgefragt, die das Frontend braucht (kein `SELECT *`). Mit `AS` erhalten sie die mit dem Frontend vereinbarten Namen (`animal_shelter`, `total_dogs_shelter`, `registered_dogs`, `image_dog`).
- Nur die Werte `months` und `images` sind als Parameter erlaubt, alles andere wird mit Status 400 abgelehnt.
- Bei einem Datenbankfehler wird die genaue Meldung ins Server-Log geschrieben und das Frontend erhält nur eine kurze Fehlermeldung.

Die Berechnungen für die Story (z. B. prozentuale Veränderungen seit 2018) macht das Frontend mit diesen Daten.

### Übersicht des Datenflusses

```text
schema.sql
↓
Datenbankstruktur erstellen
↓
EXTRACT
├── registered_dogs.csv
├── total_dogs_shelter.csv
├── animal_shelters.csv
└── Dog CEO API
↓
TRANSFORM
├── Monatliche Statistiken zusammenführen
└── Hundebilder separat validieren
↓
LOAD
├── monthly_dog_statistics
└── dog_images
↓
UNLOAD
├── Statistiken auslesen
└── Validierte Bild-URLs auslesen
↓
JSON
↓
Frontend / Diagramme und Data Story
```
 
---

## Bilddokumentation

### Desktop-Ansicht

![Screenshot der Desktop-Ansicht](img/screenshots/spurensuche_desktop.png)

### Mobile-Ansicht

<img src="img/screenshots/spurensuche_mobile.jpg" alt="Screenshot der Mobile-Ansicht" width="320">

### Foto des Marktstands

![Foto des Marktstands](img/screenshots/marktstand.jpeg)
 
---

## Datenstand und Methodik

|                           | Identitas (Datenbank)                                                                                   | Schweizer Tierschutz STS                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Bezug**                 | 3 CSV-Dateien, heruntergeladen am 12.10.2026, 13:43 Uhr                                                 | per E-Mail erhalten am 24.09.2026                                          |
| **Zeitraum der Daten**    | Januar 2016 bis August 2026                                                                             | 2020 bis 2025                                                              |
| **Was ein Wert bedeutet** | Bestand am Monatsende (Stichtag): so viele Hunde bzw. Heime waren am letzten Tag des Monats registriert | Aufnahmen und Vermittlungen im ganzen Jahr in den Heimen der STS-Sektionen |
| **Weg auf die Website**   | ETL → Datenbank → `unload.php`                                                                          | direkt im JavaScript hinterlegt                                            |

- **Nur ganze Jahre:** Die Story vergleicht ganze Jahre von 2016 bis 2025. Für 2026 liegen erst die Monate Januar bis August vor. Die Daten werden zwar vollständig in die Datenbank geladen, `unload.php` gibt aber nur 2016–2025 aus.
- **Jahresvergleiche mit dem Dezember-Wert:** Wenn die Website «Ende 2018» oder «Ende 2025» nennt, ist der Bestand am 31. Dezember des jeweiligen Jahres gemeint.
- **Basisjahr 2018:** Prozentuale Veränderungen werden ab Ende 2018 berechnet, weil die Tierheime in AMICUS in den ersten Jahren nach dem Start 2016 erst nach und nach erfasst wurden (siehe Kapitel 2 der Story).
- **Bestand und Aufnahmen sind nicht direkt vergleichbar:** Identitas zeigt den Bestand an einem Stichtag (das «Foto»), der STS die Aufnahmen über ein ganzes Jahr (der «Film»). Zudem zählt Identitas alle Heime, der STS nur die Heime seiner Sektionen.

---

## Wichtige Hinweise zur Interpretation

Die Website stellt Entwicklungen anhand der verfügbaren Daten dar. Die dargestellten Zahlen zeigen zunächst, wie sich die erfassten Werte über die Zeit verändern. Aus diesen Zahlen allein lässt sich nicht automatisch erklären, weshalb sich eine Entwicklung verändert hat oder welche Ursachen dahinterstehen. Die Interpretation sollte deshalb bei den tatsächlich erhobenen und dargestellten Daten bleiben.
Dabei gelten folgende Grenzen:

- AMICUS gibt es erst seit dem 1.1.2016, frühere Jahre fehlen.
- Identitas zählt alle Heime, der STS nur die Heime seiner Sektionen (2025: 66).
- Zur Aufenthaltsdauer der Hunde und zur Zahl der Plätze pro Heim gibt es keine Daten.
- Ob die Heime jeden Hund in AMICUS auf sich eintragen, ist nicht bekannt.
- «Vermittelt» zählt beim STS auch Hunde, die zu ihren Besitzerinnen und Besitzern zurückgehen.

---

## Projekt und Repository

**Projekt:** Spurensuche  
**Studiengang:** Multimedia Production, FHGR  
**Frontend:** Lea Kamber, Cátia Guerreiro  
**Backend:** Elena Ryser, Cenia Revel  
**Modul:** Interaktive Medien III (IM3)
 