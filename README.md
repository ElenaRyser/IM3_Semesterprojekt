# Spurensuche

Kurze Beschreibung des Projekts mit folgenden Themen: 

● Kurzbeschreibung des Projekts (ca. 500 Zeichen) 

● Learnings 

● Schwierigkeiten 

● benutzte Ressourcen 

● mindestens jeweils ein Screenshot in Mobile- und Desktop-Ansicht 

● Foto des Marktstands


# Spurensuche 🐾

**Semesterprojekt — Interaktive Medien III (IM3)**  
_FH Graubünden (FHGR)_

- **Website:** https://im3-projekt.otiwovuw.myhostpoint.ch/index.html
- **Daten:** [Identitas AG, Tierstatistik (Open Data)](https://tierstatistik.identitas.ch/de/)
- **API:** [Dog CEO API](https://dog.ceo/dog-api/)

---

## Projektübersicht

**Spurensuche** ist eine datenjournalistische Website, die ein Paradoxon rund um Hunde und Tierheime in der Schweiz untersucht: Entgegen der weitverbreiteten Annahme eines permanent überlasteten Tierschutzes hat sich die Situation in den Schweizer Tierheimen strukturell entlastet: Während der Gesamthundebestand im Land und die Anzahl der registrierten Tierheime seit 2018 massiv angestiegen sind, ist der totale Bestand an Hunden in Tierheimen kontinuierlich zurückgegangen, was zu einer stark gesunkenen Durchschnittsbelastung pro Institution führt.  
Mit einer interaktiven Data Story macht das Projekt die Entwicklung über mehrere Jahre sichtbar und lädt dazu ein, die Zahlen und ihre Zusammenhänge genauer zu erkunden.

## Die Story

Die Website führt in mehreren Abschnitten durch die Daten und die daraus entstehende Fragestellung:

**Fragestellung:** Wie hat sich das Verhältnis zwischen der allgemeinen Hundepopulation in der Schweiz, der physischen Tierheim-Infrastruktur und dem tatsächlichen Belegungsdruck in den Tierheimen zwischen 2018 und 2025 entwickelt?

1. **Prolog – Das Bild im Kopf:** Einstieg über die verbreitete Vorstellung überfüllter Tierheime und Medienberichte nach der Pandemie. Eine Schätzfrage: Wie hat sich die Zahl der Hunde in Schweizer Tierheimen seit 2018 verändert?
2. **Kapitel 1 – Der Widerspruch:** Seit 2018 ist die Zahl der registrierten Hunde in der Schweiz um rund 10 % gestiegen (von rund 502’000 auf 552’538 Ende 2025). In den Tierheimen ist es umgekehrt: von 2’156 Hunden Ende 2018 auf 1’288 Ende 2025, rund 40 % weniger.
3. **Kapitel 2 – Die falsche Spur:** Die Zahl der registrierten Tierheime stieg von 11 (2016) auf 91 (2025). Die Statistik beginnt aber erst mit der Hundedatenbank AMICUS am 1.1.2016. Der Anstieg zeigt deshalb vor allem, wie die Heime nach und nach erfasst wurden. Ab 2018 gerechnet schrumpft er von +727 % auf +117 %. Auch «51 Hunde pro Heim 2018, 14 im Jahr 2025» ist darum kein Beleg für Entlastung.
4. **Kapitel 3 – Zwei Arten zu zählen:** Identitas zählt, wie viele Hunde an einem Stichtag im Heim sind (das Foto), der Schweizer Tierschutz STS, wie viele im Lauf eines Jahres ankommen (der Film). 2024 nahmen die STS-Heime 1’826 Hunde auf, nur 12 weniger als im Vorjahr; 1’009 davon wurden freiwillig abgegeben, 17 % mehr als 2023. Eine Simulation zeigt, warum ein kleinerer Bestand nicht weniger Arbeit bedeutet.
5. **Kapitel 4 – Wer schnell geht und wer bleibt:** Die meisten Hunde finden schnell ein Zuhause, alte, kranke und schwierige Hunde bleiben lange. Dazu drei Hürden bei der Vermittlung. 2025 nahmen die STS-Heime 1’696 Hunde auf, entspannt hat sich die Lage dadurch nicht.
6. **Fazit – Der Zwinger ist leerer, aber nicht leichter:** Was die Daten zeigen, was sie nicht zeigen und was das für die Heime heisst.

Die Website ist als fortlaufende Data Story aufgebaut. Sie kombiniert Texte, Kennzahlen und Diagramme. Einzelne Animationen können erneut abgespielt werden.


### Schwierigkeiten

Zu Beginn empfanden wir den Unterricht teilweise als unstrukturiert. Dadurch war für uns nicht immer nachvollziehbar, was genau unsere Aufgabe war. Es fiel uns auch schwer, die Inputs im Unterricht direkt aufzunehmen und in konkrete Arbeitsschritte zu übersetzen.

Der UX-Input brachte anschliessend einen ersten Lichtblick: Wir begannen, die Aufgabenstellung und den Aufbau des Projekts besser zu verstehen. Der Code-Input von Wolfgang half uns danach ebenfalls weiter. Trotzdem mussten wir vieles selbstständig nacharbeiten und uns zusätzliche Erklärungen und Lösungen erarbeiten, weil die Vermittlung im Unterricht für uns teilweise schwierig nachzuvollziehen war.

Eine weitere Herausforderung war das Zusammenspiel von Frontend und Backend. Die Daten mussten so aufbereitet und bereitgestellt werden, dass sie im Frontend korrekt dargestellt werden konnten. Dafür war eine gute Kommunikation im Team wichtig. Wir mussten uns regelmässig abstimmen, damit Datenstruktur, technische Umsetzung und Gestaltung zusammenpassen. Rückblickend ist uns diese Zusammenarbeit gut gelungen.

### Learnings

- **Daten verständlich erzählen:** Wir haben gelernt, Daten nicht nur darzustellen, sondern sie in eine nachvollziehbare Geschichte mit einer klaren Fragestellung einzubetten.
- **ETL-Prozess verstehen:** Wir haben uns mit den einzelnen Schritten Extract, Transform, Load und Unload auseinandergesetzt und gelernt, wie Daten aus unterschiedlichen Quellen eingelesen, aufbereitet, in einer Datenbank gespeichert und für die Website wieder ausgegeben werden.
- **Datenaufbereitung:** Wir haben gelernt, dass Rohdaten nicht automatisch in der Form vorliegen, die das Frontend benötigt. Die Struktur und das Format müssen zum jeweiligen Verwendungszweck passen.
- **Frontend und Backend verbinden:** Das Projekt hat gezeigt, wie wichtig ein gemeinsames Verständnis der Datenstruktur ist, damit die Daten im Frontend korrekt visualisiert werden.
- **Selbstständiges Problemlösen:** Weil nicht alle Schritte im Unterricht für uns direkt nachvollziehbar waren, mussten wir vieles selbstständig recherchieren, testen und nacharbeiten. Hier haben wir viel mit KI gearbeitet, die uns Schritt für Schritt den Prozess geschrieben und erklärt hat, sodass wir unseren Code auch verstehen.
- **Kommunikation im Team und Zusammenarbeit:** Eine regelmässige Kommunikation war entscheidend, um die Arbeit von Frontend und Backend aufeinander abzustimmen. 
Wir informierten uns gegenseitig über unsere aktuellen Arbeitsschritte und den Projektstand, sodass alle Beteiligten wussten, woran die anderen arbeiteten. 
Durch gegenseitiges Feedback konnten wir Unklarheiten frühzeitig klären, unsere Arbeit vereinheitlichen und das Projekt laufend verbessern. Rückblickend ist uns die Zusammenarbeit gut gelungen, wodurch die einzelnen Bestandteile zu einem stimmigen Gesamtergebnis zusammengeführt werden konnten.

### Fazit

Die Recherche zeigt: Weniger Hunde im Tierheim bedeuten nicht weniger Arbeit. Die naheliegende Erklärung einer «Entlastung» hält dem Datencheck nicht stand, weil der Bestand nur einen Stichtag zeigt, die Aufnahmen hoch bleiben und schwer vermittelbare Hunde länger bleiben.

Spurensuche verbindet Datenaufbereitung, Webentwicklung und Storytelling. Während der Arbeit haben wir uns sowohl mit der technischen Verarbeitung der Daten als auch mit ihrer verständlichen Darstellung auseinandergesetzt. Besonders deutlich wurde, dass ein funktionierendes Datenprojekt nicht nur aus einzelnen technischen Komponenten besteht: Entscheidend ist auch, dass die Daten, die Geschichte und die Gestaltung zusammenpassen. Die Zusammenarbeit und die selbstständige Nachbearbeitung waren wichtige Bestandteile unseres Lernprozesses.

---

## Benutzte Ressourcen

### Datenquellen

Für die Datenaufbereitung wurden folgende Dateien beziehungsweise Datenquellen verwendet:

- `registered_dogs.csv` — Daten zu registrierten Hunden in der Schweiz.
- `total_dogs_shelter.csv` — Daten zu Hunden in Tierheimen.
- `animal_shelters.csv` — Daten zu registrierten Tierheimen.
- **Schweizer Tierschutz STS** — Hundestatistik 2020–2025 (Aufnahmen, Verzicht-, Findel- und beschlagnahmte Hunde, Vermittlungen), auf Anfrage erhalten. Die Zahlen sind im JavaScript hinterlegt, da es dafür keine API gibt.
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
- **Visual Studio Code** — Bearbeitung der Projektdateien.

---

## Technische Umsetzung und Datenfluss

Die Datenverarbeitung folgt einer ETL-Pipeline. Dabei werden die Daten aus verschiedenen Quellen eingelesen (Extract), aufbereitet (Transform), in der Datenbank gespeichert (Load) und für die Darstellung auf der Website wieder ausgelesen (Unload).

### 1. Datenbankstruktur – `schema.sql`

Mit der Datei `schema.sql` wird die Struktur der MySQL-Datenbank definiert. Sie enthält zwei separate Tabellen:

| Tabelle | Inhalt |
| --- | --- |
| `monthly_dog_statistics` | Monatliche Statistiken zu registrierten Hunden, Hunden in Tierheimen und der Anzahl registrierter Tierheime. Die Daten werden anhand von Jahr und Monat zugeordnet. |
| `dog_images` | Validierte Bild-URLs von Hunden. Die Tabelle enthält die Bild-URL (`imageUrl`) und den Validierungsstatus (`validated`). |

Die beiden Tabellen enthalten unterschiedliche Daten. Die Hundebilder stammen aus der Dog CEO API und haben keinen direkten statistischen Zusammenhang mit den monatlichen Hundestatistiken.

### 2. Extract – Quelldaten einlesen

Die Extract-Dateien lesen Daten aus drei CSV-Dateien und einer API ein:

- `extract_registered_dogs.php`: liest die registrierten Hunde aus `registered_dogs.csv`.
- `extract_total_dogs_shelter.php`: liest die Hunde in Tierheimen aus `total_dogs_shelter.csv`.
- `extract_animal_shelters.php`: liest die Anzahl der Tierheime aus `animal_shelters.csv`.
- `extract_image_dog.php`: ruft über die Dog CEO API eine zufällige Hundebild-URL ab und prüft, ob sie ein gültiges Bildformat besitzt und erreichbar ist.

Die drei CSV-Dateien liefern die statistischen Rohdaten. Die API liefert unabhängig davon eine validierte Bild-URL.

### 3. Transform – Daten aufbereiten

`transform.php` bereitet die eingelesenen Daten für die Speicherung vor.

**Monatliche Statistiken:**
- Zahlenwerte werden bereinigt und in geeignete Datentypen umgewandelt.
- Die drei CSV-Datensätze werden anhand von Jahr und Monat zusammengeführt.
- Die kombinierten Daten werden chronologisch sortiert.

**Hundebilder:**
- Die Bild-URL wird auf ein gültiges Dateiformat und ihre Erreichbarkeit geprüft.
- Die Bilddaten werden separat von den statistischen Daten aufbereitet.

Als Ergebnis entstehen zwei getrennte Datenarrays: `monthlyDogData` für die monatlichen Statistiken und `dogImageData` für die validierten Hundebilder. Zusätzlich werden Metadaten zur Verarbeitung bereitgestellt.

### 4. Load – Daten in der Datenbank speichern

`load.php` übernimmt die aufbereiteten Daten und speichert sie in der MySQL-Datenbank.

Der Ablauf umfasst:
1. Laden der Datenbankkonfiguration aus `config.php`.
2. Ausführen von `transform.php`, um die aufbereiteten Daten zu erhalten.
3. Aufbau einer Datenbankverbindung über PDO.
4. Starten einer Transaktion.
5. Löschen der bestehenden Datensätze in den beiden Tabellen.
6. Einfügen der monatlichen Statistiken in `monthly_dog_statistics` und der validierten Bild-URLs in `dog_images`.
7. Bestätigen der Transaktion bei erfolgreicher Verarbeitung oder Zurücksetzen der Änderungen bei einem Fehler.

Die Statistiken und Hundebilder werden in getrennten Tabellen gespeichert. Dadurch bleiben die Bilddaten unabhängig von den statistischen Daten.

### 5. Unload – Daten für das Frontend bereitstellen

Der Unload-Schritt liest die benötigten Daten aus der Datenbank aus und bereitet sie für die Website auf.

Dazu gehören:
- Abrufen der monatlichen Statistiken aus `monthly_dog_statistics`.
- Berechnen jährlicher Durchschnittswerte sowie Minimal- und Maximalwerte.
- Berechnen prozentualer Veränderungen anhand des Referenzwerts vom Dezember 2018.
- Abrufen validierter Bild-URLs aus `dog_images`.
- Zusammenstellen der Ergebnisse und Metadaten in einer JSON-Ausgabe.

Die JSON-Daten werden anschliessend vom Frontend verwendet, um die Kennzahlen und Diagramme der Data Story darzustellen. Die Hundebilder werden unabhängig von den statistischen Daten bereitgestellt.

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
├── Statistiken auslesen und berechnen
└── Validierte Bild-URLs auslesen
↓
JSON
↓
Frontend / Diagramme und Data Story
```

---

## Bilddokumentation

Die folgenden Platzhalter können durch die eigenen Bilder ersetzt werden. Passe die Dateipfade an die tatsächliche Ordnerstruktur im Repository an.

### Desktop-Ansicht

<!-- Screenshot der Website in der Desktop-Ansicht hier einfügen -->
![Screenshot der Desktop-Ansicht](screenshots/spurensuche-desktop.png)

### Mobile-Ansicht

<!-- Screenshot der Website in der Mobile-Ansicht hier einfügen -->
![Screenshot der Mobile-Ansicht](screenshots/spurensuche-mobile.png)

### Foto des Marktstands

<!-- Foto des Marktstands hier einfügen -->
![Foto des Marktstands](screenshots/marktstand.jpg)

---

## Wichtige Hinweise zur Interpretation

Die Website stellt Entwicklungen anhand der verfügbaren Daten dar. Die dargestellten Zahlen zeigen zunächst, wie sich die erfassten Werte über die Zeit verändern. Aus diesen Zahlen allein lässt sich nicht automatisch erklären, weshalb sich eine Entwicklung verändert hat oder welche Ursachen dahinterstehen. Die Interpretation sollte deshalb bei den tatsächlich erhobenen und dargestellten Daten bleiben.
Dabei gelten folgende Grenzen:

AMICUS gibt es erst seit dem 1.1.2016, frühere Jahre fehlen.
Identitas zählt alle Heime, der STS nur die Heime seiner Sektionen (2025: 66).
Zur Aufenthaltsdauer der Hunde und zur Zahl der Plätze pro Heim gibt es keine Daten.

---

## Projekt und Repository

**Projekt:** Spurensuche  
**Studiengang:** Multimedia Production, FHGR  
**Frontend:** Lea Kamber, Catia Guerreiro 
**Backend:** Elena Ryser, Cenia Revel
**Modul:** Interaktive Medien III (IM3)

<!-- Falls gewünscht ergänzen: Teammitglieder, Semester, Projekt-URL und GitHub-Repository -->
