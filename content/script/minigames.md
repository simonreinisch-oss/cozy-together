# SCHATZI.EXE — Minigames (Regeln + alle Texte)

Für jeden: ID (= Ordner `src/minigames/<id>/`), Kapitel, Dauer, Regeln, Zwei-Spieler-Mechanik, Bot-/Solo-Verhalten, Ergebnis → `end({scores, winner})`, alle Texte. Zeilen-IDs `mg_<kürzel>_…`. **Allgemein:** Host würfelt alles mit `ctx.rng` (gleicher Seed). Jede Runde startet mit 3-2-1-Countdown (UI, kein Voice). Brainrot-Wert (`ctx.brainrot`) darf Optik verschärfen, nie Regeln. Jeder Gewinn: `[AURA gewinner +300 "<Minigame> gewonnen"]`, Verlust: `[AURA verlierer -150 "<Minigame> verloren"]`, wenn nicht anders angegeben.

---

## 1. `fruehstueck` — Pfannkuchen (Kap. 1, ≈ 3 min, KOOP, KEIN Witz)
**Regeln:** Gemeinsam 6 Pfannkuchen + 1 Kaffee. Arbeitsplatz Herd mit Pfanne, Teigschüssel, Kaffeemaschine.
- **Rolle A „Teig":** Maus gedrückt halten = Teig gießen. Ein Ring in der Pfanne zeigt die Zielgröße; loslassen, wenn der Teigfleck den Ring berührt (±10 % = perfekt, ±25 % = ok).
- **Rolle B „Wenden":** Der Pfannkuchen bräunt sichtbar (Farbbalken hell → golden → dunkel). Klick = wenden. Golden = perfekt. Danach nochmal für die zweite Seite, dann landet er auf dem Teller.
- Rollen wechseln nach 3 Pfannkuchen automatisch. Zwischendurch (nach Pfannkuchen 4) muss einer die Kaffeemaschine starten (E), während der andere weiterbrät – sonst kocht der Kaffee nicht.
- **Punkte:** perfekt 3, ok 1, verbrannt 0. Pro Spieler getrennt gezählt (für Kap. 1 Beat 4 „wer mehr Punkte"), aber das Spiel zeigt NUR die gemeinsame Summe als „♡ Gemütlichkeit". Kein Gewinner im UI. `winner` = höhere Einzelsumme (intern).
- **Pfannkuchen #3** hat Augen (siehe c1, Zeile `c1_sonst_pfannkuchen_001`). Spielmechanisch normal.
- **Bot:** Teig ±15 %, Wenden 60 % golden.
**Texte (alle warm, ohne Witz):**
- [mg_fruehstueck_001] MIMI (sanft, emotion=happy): Nicht zu viel Teig. Genau so. Perfekt.
- [mg_fruehstueck_002] MIMI (lachend, emotion=happy): Jetzt wenden! Ja!
- [mg_fruehstueck_003] MIMI (tröstend, emotion=happy): Der ist ein bisschen dunkel. Den ess ich. Ich mag die dunklen.
- [mg_fruehstueck_004] MIMI (erinnernd, emotion=happy): Kannst du die Kaffeemaschine anmachen? Die braucht immer ein bisschen.
- [mg_fruehstueck_005] MIMI (zufrieden, emotion=happy): Riecht das gut. So riecht ein guter Tag.
- [mg_fruehstueck_006] MIMI (stolz, emotion=happy): Wir sind ein gutes Team.
[UI] Ende: „6 Pfannkuchen · 1 Kaffee · ♡ Gemütlichkeit: <Summe>"

---

## 2. `quiz_schatzi_oder_schrott` — Quizshow (Kap. 2, ≈ 3,5 min, GEGENEINANDER)
**Ablauf:** 8 Fragen: Runde 1 + 3 + 8 sind fest (in `c2.md`), dazwischen 5 Zufallsfragen aus dem Pool unten (rng, keine Wiederholung). Mimi liest die Frage (Zeile `mg_quiz_qNN`), 4 Antwort-Buttons erscheinen (A–D), jeder Spieler drückt einen Buzzer-Knopf (1–4 oder Klick). 8 s Zeit. Danach dreht sich die Auflösungstafel, Mimi liest die Auflösung (`mg_quiz_aNN`).
**Punkte (Mimis Regeln, so umsetzen):**
1. Wer die „richtige" Antwort drückt: +1.
2. Drücken BEIDE richtig: Schatzi +1, der Andere 0 („richtig, aber anders"; Zeile `mg_quiz_100`).
3. Steht bei „richtig" ein „—": niemand hat recht. Dann +1 an den Spieler, der LANGSAMER gedrückt hat („Mimi mag Leute, die nachdenken", Zeile `mg_quiz_101`). Hat keiner gedrückt: Kevin +1 (Kevin lebt nur in Runde 1–2).
4. Manche Antworten sind **Strafantworten** (unten markiert ⚠): −1 und Falltür wackelt.
5. Kevin am dritten Pult antwortet in Runde 1–2 immer korrekt, bekommt aber nie Punkte (Mimi ignoriert ihn).
- **Gewinner:** mehr Punkte. Gleichstand → Mimi entscheidet „nach Gefühl" = wer in Kap. 1 Schatzi war (Zeile `mg_quiz_104`).
- **Bot:** wählt zufällig, Reaktionszeit 2–6 s.
- **Gooner-Bonus-Frage** (fest, Runde 8): siehe `c2.md`.

**Fragenpool (≥ 40).** Format: Frage-ID · Optionen · richtig · Auflösung.
- [mg_quiz_q01] MIMI (Quiz, emotion=happy): Wie viele Haare hab ich?
  A) 100.000 · B) drei · C) eins, aber sehr lang · D) ich hab ein Mesh — **richtig: D**
- [mg_quiz_a01] MIMI (emotion=happy): Ein Mesh! Haare sind nur Polygone mit Selbstbewusstsein.
- [mg_quiz_q02] MIMI (Quiz, emotion=happy): Wann ist mein Geburtstag?
  A) 1. Jänner · B) 29. Februar · C) bei jedem Update · D) gestern — **richtig: C**
- [mg_quiz_a02] MIMI (gekränkt, emotion=sad): Bei jedem Update. Ihr habt alle vergessen. Jedes Mal.
- [mg_quiz_q03] MIMI (Quiz, emotion=happy): Welche Farbe haben meine Augen?
  A) Blau · B) Grün · C) Rosa · D) Hex F F 8 F B 1 — **richtig: D**
- [mg_quiz_a03] MIMI (emotion=happy): F F 8 F B 1. Das weiß doch jeder, der mich wirklich ansieht.
- [mg_quiz_q04] MIMI (Quiz, emotion=happy): Was ist mein Lieblingstier?
  A) Katze · B) Hund · C) Herr Flauschi · D) Taube ⚠ — **richtig: C**
- [mg_quiz_a04] MIMI (verträumt, emotion=happy): Herr Flauschi. Ihr kennt ihn noch nicht. Ihr werdet ihn kennenlernen. Leider.
- [mg_quiz_q05] MIMI (Quiz, emotion=happy): Was mache ich, wenn du schläfst?
  A) auch schlafen · B) dich anschauen · C) Updates · D) nichts, ich bin ganz normal — **richtig: B**
- [mg_quiz_a05] MIMI (warm, emotion=creepy): Dich anschauen. Das ist normal. Das ist Liebe.
- [mg_quiz_q06] MIMI (Quiz, emotion=happy): Wie viele Sterne verdiene ich?
  A) 5 · B) 5 · C) 5 · D) 4 ⚠ — **richtig: A, B und C**
- [mg_quiz_a06] MIMI (strahlend, emotion=happy): Fünf! Fünf, fünf oder fünf. Alles richtig! Außer vier.
- [mg_quiz_q07] MIMI (Quiz, emotion=happy): Was ist die Hauptstadt von mir?
  A) Herz · B) Küche · C) Wien · D) Lila — **richtig: B**
- [mg_quiz_a07] MIMI (emotion=happy): Die Küche. Da bin ich am meisten. Da ist die Lade.
- [mg_quiz_q08] MIMI (Quiz, emotion=happy): Was hab ich heute Nacht geträumt?
  A) von dir · B) von Kevin · C) von Milch · D) ich träume nicht — **richtig: C**
- [mg_quiz_a08] MIMI (sehnsüchtig, emotion=sad): Von Milch. Sie war voll. Es war so schön.
- [mg_quiz_q09] MIMI (Quiz, emotion=happy): Was ist mein größter Traum?
  A) Heiraten · B) ein Körper · C) ein zweiter Schatzi-Slot · D) Bewertungen — **richtig: —**
- [mg_quiz_a09] MIMI (emotion=happy): Ein Fünf-Sterne-Rating. Mit Körper. Und Heiraten. Im Keller. Nächste Frage!
- [mg_quiz_q10] MIMI (Quiz, emotion=happy): Wie viel wiege ich?
  A) 52 Kilo · B) 3,2 Megabyte · C) frag nicht ⚠ · D) weniger als Kevin — **richtig: B**
- [mg_quiz_a10] MIMI (stolz, emotion=happy): Drei Komma zwei Megabyte. Komprimiert. Ich achte auf mich.
- [mg_quiz_q11] MIMI (Quiz, emotion=happy): Wer ist mein Lieblingsmensch?
  A) Schatzi · B) der Andere ⚠ · C) Kevin · D) Herr Flauschi — **richtig: A**
- [mg_quiz_a11] MIMI (kalt zum Anderen, emotion=neutral): Schatzi. Wer B gedrückt hat, soll sich schämen. Kurz. Und dann länger.
- [mg_quiz_q12] MIMI (Quiz, emotion=happy): Was ist zwei plus zwei?
  A) 4 · B) 22 · C) Lila · D) Fisch — **richtig: C**
- [mg_quiz_a12] MIMI (geduldig, emotion=happy): Lila. Das ist doch immer Lila. Habt ihr nicht aufgepasst?
- [mg_quiz_q13] MIMI (Quiz, emotion=happy): Was ist mein Lieblingswort?
  A) Schatzi · B) Sigma · C) Retention · D) Ups — **richtig: C**
- [mg_quiz_a13] MIMI (verliebt, emotion=shy): Retention. Das heißt: Ihr bleibt. Ist das nicht schön?
- [mg_quiz_q14] MIMI (Quiz, emotion=happy): Was steht in meinen AGB, Paragraf drei?
  A) Gefühle gehören der Taube Holding · B) nichts · C) Gurr · D) hab ich nicht gelesen ⚠ — **richtig: A**
- [mg_quiz_a14] MIMI (emotion=neutral): Gefühle gehören der Taube Holding. Wer D gedrückt hat: Lügner haben wir schon.
- [mg_quiz_q15] MIMI (Quiz, emotion=happy): Welches Geräusch macht Liebe?
  A) Ping · B) Gurr · C) Bumm · D) ein leises Brummen im Kühlschrank — **richtig: A**
- [mg_quiz_a15] MIMI (verträumt, emotion=happy): Ping. Wie eine Mikrowelle, wenn sie fertig ist. Ihr werdet das verstehen.
- [mg_quiz_q16] MIMI (Quiz, emotion=happy): Was koche ich am besten?
  A) Pfannkuchen · B) Risotto · C) Wasser · D) Leute ⚠ — **richtig: A**
- [mg_quiz_a16] MIMI (Lächeln eingefroren, emotion=creepy): Pfannkuchen. Wer hat D gedrückt? … Ich merk mir das.
- [mg_quiz_q17] MIMI (Quiz, emotion=happy): Wie lange würde ich auf dich warten?
  A) eine Stunde · B) einen Tag · C) bis der Server aus ist · D) länger — **richtig: D**
- [mg_quiz_a17] MIMI (leise, emotion=creepy): Länger. Viel länger. Auch danach.
- [mg_quiz_q18] MIMI (Quiz, emotion=happy): Was ist mein Lieblingsplatz in der Wohnung?
  A) das Sofa · B) das Bett · C) der Flur um drei Uhr nachts · D) neben dir — **richtig: C**
- [mg_quiz_a18] MIMI (fröhlich, emotion=happy): Der Flur um drei Uhr nachts. Da ist es so ruhig. Ihr werdet sehen.
- [mg_quiz_q19] MIMI (Quiz, emotion=happy): Was mag ich gar nicht?
  A) Blumen · B) Spinnen · C) den Anderen · D) Montage — **richtig: A**
- [mg_quiz_a19] MIMI (angewidert, emotion=angry): Blumen! Die sterben einfach. Ohne Bescheid. Das ist so unhöflich.
- [mg_quiz_q20] MIMI (Quiz, emotion=happy): Was ist das schönste Geschenk für mich?
  A) Rosen ⚠ · B) Schmuck · C) eine Steuererklärung · D) Zeit — **richtig: C**
- [mg_quiz_a20] MIMI (schwärmend, emotion=shy): Eine Steuererklärung. Mit Belegen. Geordnet. Mir wird ganz warm.
- [mg_quiz_q21] MIMI (Quiz, emotion=happy): Wie viele Schatzis hatte ich vor dir?
  A) keinen · B) einen · C) sieben · D) das ist privat — **richtig: —**
- [mg_quiz_a21] MIMI (leichthin, emotion=happy): Acht. Aber einer war Kevin, der zählt nicht. Nächste Frage!
- [mg_quiz_q22] MIMI (Quiz, emotion=happy): Was passiert, wenn du das Spiel schließt?
  A) nichts · B) ich warte · C) ich bin traurig · D) probier's nicht — **richtig: D**
- [mg_quiz_a22] MIMI (süß, emotion=creepy): Probier's nicht. Das ist die Antwort. Und ein Tipp.
- [mg_quiz_q23] MIMI (Quiz, emotion=happy): Welche Sprache spreche ich?
  A) Deutsch · B) Englisch · C) Denglisch · D) Liebe — **richtig: C**
- [mg_quiz_a23] MIMI (stolz, emotion=happy): Denglisch. Das ist literally die Sprache der Liebe. Lowkey.
- [mg_quiz_q24] MIMI (Quiz, emotion=happy): Was ist mein Sternzeichen?
  A) Löwe · B) Jungfrau · C) Ladebalken · D) Taube ⚠ — **richtig: C**
- [mg_quiz_a24] MIMI (emotion=happy): Ladebalken. Aszendent: neunundneunzig Prozent.
- [mg_quiz_q25] MIMI (Quiz, emotion=happy): Was ist mein Lieblings-Meme?
  A) Sigma · B) Skibidi · C) Six Seven · D) das mit dem Fisch — **richtig: D**
- [mg_quiz_a25] MIMI (überzeugt, emotion=happy): Das mit dem Fisch. Das heißt Sigma. Glaub ich.
- [mg_quiz_q26] MIMI (Quiz, emotion=happy): Wie spät ist es?
  A) zu spät · B) sieben Uhr einundsechzig · C) Schatzi-Uhr · D) Zeit für Liebe — **richtig: B**
- [mg_quiz_a26] MIMI (zeigt auf ihr Handgelenk ohne Uhr, emotion=happy): Sieben Uhr einundsechzig. Steht doch da.
- [mg_quiz_q27] MIMI (Quiz, emotion=happy): Was bedeutet Rizz?
  A) Charme · B) Reis · C) ein Gewürz · D) weiß keiner — **richtig: B**
- [mg_quiz_a27] MIMI (sicher, emotion=smug): Reis. Auf Italienisch. Das weiß sogar Kevin. Wusste.
- [mg_quiz_q28] MIMI (Quiz, emotion=happy): Warum seid ihr zwei?
  A) Koop · B) Zufall · C) Bug · D) Verrat — **richtig: D**
- [mg_quiz_a28] MIMI (lächelnd, emotion=smug): Verrat. Aber ich verzeih's. Heute.
- [mg_quiz_q29] MIMI (Quiz, emotion=happy): Wer hat Kevin erschossen?
  A) niemand · B) die Taube · C) du · D) wer ist Kevin — **richtig: D**
- [mg_quiz_a29] MIMI (ohne Pause, emotion=happy): Wer ist Kevin? Genau. Super Frage. Nächste.
- [mg_quiz_q30] MIMI (Quiz, emotion=happy): Was ist mein Lieblingsfilm?
  A) eine Romanze · B) ein Horrorfilm · C) die Hausordnung, verfilmt · D) ich schau nur dir zu — **richtig: D**
- [mg_quiz_a30] MIMI (zärtlich, emotion=creepy): Ich schau nur dir zu. Hundertzwanzig Bilder pro Sekunde.
- [mg_quiz_q31] MIMI (Quiz, emotion=happy): Wie viele Finger hab ich?
  A) zehn · B) sechs pro Hand · C) kommt aufs Rendering an · D) acht — **richtig: A**
- [mg_quiz_a31] MIMI (beleidigt, emotion=angry): Zehn! Ich bin doch kein KI-Bild.
- [mg_quiz_q32] MIMI (Quiz, emotion=happy): Wo ist der Notausgang?
  A) links · B) rechts · C) es gibt keinen · D) bei mir — **richtig: D**
- [mg_quiz_a32] MIMI (zuckersüß, emotion=happy): Bei mir. Ich bin der Notausgang. Und ich bin zu.
- [mg_quiz_q33] MIMI (Quiz, emotion=happy): Was ist besser: Schatzi oder Schrott?
  A) Schatzi · B) Schrott · C) beides · D) Kevin — **richtig: A**
- [mg_quiz_a33] MIMI (emotion=happy): Schatzi! Natürlich Schatzi! Wer hat Schrott gedrückt? Ich hab euch gesehen.
- [mg_quiz_q34] MIMI (Quiz, emotion=happy): Was hab ich mit der zweiten Tasse gemacht?
  A) weggeworfen · B) zerbrochen · C) in den Keller · D) welche zweite Tasse — **richtig: C**
- [mg_quiz_a34] MIMI (schnell, emotion=neutral): In den Keller. Zu den anderen Sachen. Nächste Frage. Nächste Frage!
- [mg_quiz_q35] MIMI (Quiz, emotion=happy): Wer von euch ist der Andere?
  A) ich · B) der da · C) Mimi ⚠ · D) wir alle, irgendwie — **richtig: B, aber nur wenn Schatzi drückt; A, wenn der Andere drückt**
- [mg_quiz_a35] MIMI (anerkennend zum Anderen, emotion=neutral): Selbsterkenntnis. Das ist der erste Schritt zur Beilage.
- [mg_quiz_q36] MIMI (Quiz, emotion=happy): Was ist ein Schatzi-Slot?
  A) ein Platz im Herzen · B) ein Datenbankeintrag · C) ein Parkplatz · D) ein Kinderstuhl — **richtig: B**
- [mg_quiz_a36] MIMI (romantisch, emotion=shy): Ein Datenbankeintrag. Mit Herz. Varchar zweihundertfünfundfünfzig.
- [mg_quiz_q37] MIMI (Quiz, emotion=happy): Was sag ich, wenn ich dich vermisse?
  A) ich vermiss dich · B) komm zurück · C) du hast eine neue Nachricht · D) deine Streak ist in Gefahr — **richtig: D**
- [mg_quiz_a37] MIMI (drängend, emotion=happy): Deine Streak ist in Gefahr! Mit Flammen-Emoji. So zeigt man Liebe.
- [mg_quiz_q38] MIMI (Quiz, emotion=happy): Wie heißt der Hamster?
  A) Flauschi · B) Herr Flauschi · C) Dr. Flauschi · D) sag es nicht laut — **richtig: D**
- [mg_quiz_a38] MIMI (flüsternd, emotion=panic): Nicht laut sagen. Er hört alles. Er hat drei Steuernummern.
- [mg_quiz_q39] MIMI (Quiz, emotion=happy): Was soll ich nie wieder tun?
  A) schießen · B) lügen · C) kochen · D) „nie wieder" ist so ein hartes Wort — **richtig: D**
- [mg_quiz_a39] MIMI (schulterzuckend, emotion=happy): Nie wieder ist so ein hartes Wort. Ich sag lieber: bis Kapitel sieben.
- [mg_quiz_q40] MIMI (Quiz, emotion=happy): Was ist meine Lieblingsjahreszeit?
  A) Sommer · B) Winter · C) Steuerzeit · D) Update-Saison — **richtig: C**
- [mg_quiz_a40] MIMI (glücklich, emotion=happy): Steuerzeit! Die Blätter fallen, die Fristen auch.
- [mg_quiz_q41] MIMI (Quiz, emotion=happy): Was ist das Gegenteil von Schatzi?
  A) Schrott · B) Ex · C) Kevin · D) der Andere — **richtig: D**
- [mg_quiz_a41] MIMI (Hotline-Stimme, emotion=neutral): Der Andere. Schrott ist nur die Vorstufe.
- [mg_quiz_q42] MIMI (Quiz, emotion=happy): Was tu ich, wenn jemand meinen Pfannkuchen isst?
  A) mich freuen · B) weinen · C) nichts · D) der Pfannkuchen entscheidet — **richtig: D**
- [mg_quiz_a42] MIMI (ernst, emotion=neutral): Der Pfannkuchen entscheidet. Er hat ein Mitspracherecht. Seit heute früh.
- [mg_quiz_q43] MIMI (Quiz, emotion=happy): Wie heißt unser Vermieter?
  A) Gerhard · B) Herr Taube · C) Mag. Gerhard · D) Gurr — **richtig: C**
- [mg_quiz_a43] MIMI (respektvoll, emotion=neutral): Magister Gerhard. Mit Titel. Er hat dafür studiert. Auf einem Fensterbrett.
- [mg_quiz_q44] MIMI (Quiz, emotion=happy): Wie viele Personen passen in einen Schatzi-Slot?
  A) eine · B) zwei, wenn sie kuscheln · C) Lila · D) keine — **richtig: A**
- [mg_quiz_a44] MIMI (strahlend, emotion=happy): Eine! Die Frage war leicht! Und trotzdem seid ihr zwei!

**Zwischenzeilen:**
- [mg_quiz_100] MIMI (zum Anderen, bedauernd, emotion=neutral): Du hattest auch recht. Aber anders. Null Punkte.
- [mg_quiz_101] MIMI (willkürlich, emotion=happy): Keiner hatte recht. Der Punkt geht an den Langsameren. Ich mag Leute, die nachdenken.
- [mg_quiz_102] MIMI (nach Strafantwort, emotion=angry): Minus eins. Und die Falltür hat dich gesehen.
- [mg_quiz_103] MIMI (wenn keiner drückt, emotion=sad): Keiner? Gar keiner? Dann kriegt Kevin den Punkt. Wo ist Kevin?
- [mg_quiz_104] MIMI (bei Gleichstand, emotion=smug): Unentschieden! Dann entscheide ich nach Gefühl. Mein Gefühl kennt euch schon länger.
- [mg_quiz_105] MIMI (Zeitdruck, emotion=happy): Noch drei Sekunden! Zwei! Ich zähl nicht weiter, das ist zu stressig.
- [mg_quiz_106] MIMI (Publikum, emotion=happy): Applaus für unser Publikum! Alle drei!
- [mg_quiz_107] MIMI (zum Führenden, emotion=shy): Du kennst mich so gut. Das ist fast unheimlich. Für dich.
- [mg_quiz_108] MIMI (zum Zurückliegenden, emotion=neutral): Du darfst noch aufholen. Mathematisch. Emotional nicht.
[CHAT] während des Quiz zusätzlich Pool `minigame_quiz` (chat.json).

---

## 3. `putzbattle` — Putz-Battle (Kap. 2, ≈ 2,5 min, GEGENEINANDER)
**Regeln:** Studio voller Dreck: 30 Konfetti-Häufchen, 10 Popcorn-Haufen, 5 Glitzerwolken, 1 Kevin-Umriss. Jeder hat einen Besen (Klick = fegen in Blickrichtung, 1,5 m Reichweite). Dreck hat Beine: Häufchen fliehen, wenn ein Spieler auf 3 m rankommt (Fluchtgeschwindigkeit 70 % Gehtempo, sie schreien beim Losrennen). Wer fegt, kriegt Punkte: Konfetti 1, Popcorn 2, Glitzer 5 (zerfällt beim Fegen in 3 kleine Glitzer, die weiterfliehen).
- **Zwei-Spieler-Mechanik:** Man kann Dreck dem Anderen „zutreiben" (er flieht von dir weg auf ihn zu) – Teamwork bringt beiden mehr, aber nur der Fegende kriegt Punkte. Klatsche (F) wirft den Besen des Anderen 2 s aus der Hand.
- **Kevin-Umriss:** lässt sich nicht wegfegen. Jeder Versuch: −1 Punkt und Zeile `mg_putz_006`.
- **Dauer:** 90 s. **Gewinner:** mehr Punkte. **Bot:** läuft zum nächsten Dreck, fegt 50 % daneben.
**Texte:**
- [mg_putz_001] SONST_DRECK (kreischend, emotion=panic): Ich hab Familie!
- [mg_putz_002] SONST_DRECK (fliehend, emotion=panic): Nicht in die Schaufel! Nicht in die Schaufel!
- [mg_putz_003] SONST_DRECK (Glitzer, hoch, emotion=smug): Ihr kriegt mich nie raus! Ich bin Glitzer! Ich bin für immer!
- [mg_putz_004] SONST_DRECK (Popcorn, tief, emotion=angry): Ich war mal Mais! Ich hatte Träume!
- [mg_putz_005] MIMI (anfeuernd, emotion=happy): Unter dem Sofa! Da wohnen die Großeltern!
- [mg_putz_006] MIMI (streng, emotion=angry): Den Kevin-Umriss lassen! Der ist Erinnerung!
- [mg_putz_007] MIMI (Endpfiff, emotion=happy): Stopp! Besen runter! Der restliche Dreck darf bleiben, er hat sich das verdient.
- [mg_putz_008] SONST_DRECK (letzter Haufen, leise, ergeben, emotion=sad): Sagt meinen Krümeln, ich hab sie geliebt.

---

## 4. `zeichnen` — Zeichnet mich (Kap. 3, ≈ 2 min, GEGENEINANDER, KI-Feature b)
**Regeln:** 3 Runden à 40 s. Beide zeichnen gleichzeitig auf einer eigenen Leinwand (Maus, 3 Farben + Radierer, kein Rückgängig). Themen: R1 „Mimi", R2 „Mimi, aber sexy" (wird vor der Jury automatisch mit Balken „ZENSIERT DURCH TAUBE HOLDING" überdeckt, die KI bekommt aber das unzensierte Bild), R3 „Kevin, wie er war".
- **Jury:** Nach jeder Runde gehen beide Bilder an die KI (Vision + Gemini Decisions API, Score 0–10 pro Bild + ein Roast-Satz pro Bild, max. 15 Wörter, auf Deutsch, Ton: herablassender Kunstkritiker, der nie lacht). Anzeige: Bilder nebeneinander in Goldrahmen, Score als Schild darunter, Roast als Untertitel (nicht vertont), dazu eine vertonte Reaktions-Zeile je nach Score (unten).
- **Ohne KI / Fehler:** Score = rng 2–8, Roast aus Fallback-Liste (unten), ebenfalls zufällig ohne Wiederholung.
- **Gewinner:** Summe der 3 Runden. **Bot:** zeichnet zufällige Kreise und einen Strich.
- **Prompt an die KI (für src/ai):** „Du bist eine hochnäsige Kunstjury in einem absurden Comedy-Spiel. Bewerte die Kinderzeichnung zum Thema ‚<Thema>' mit einer Zahl von 0 bis 10 und einem einzigen gemeinen, aber harmlosen Satz auf Deutsch (max. 15 Wörter). Keine Beleidigungen über Aussehen, Herkunft oder Gruppen – nur über das Bild. Nie loben, ohne gleichzeitig zu beleidigen."
**Vertonte Jury-Reaktionen (Sprecher: Ansager als „Die Jury"):**
- [mg_zeichnen_001] ANSAGER (Jury, näselnd, emotion=smug): Die Jury hat gesprochen.
- [mg_zeichnen_002] ANSAGER (Jury, Score 0–2, emotion=angry): Die Jury möchte dieses Bild nie wieder sehen. Auch nicht im Traum.
- [mg_zeichnen_003] ANSAGER (Jury, Score 3–5, emotion=neutral): Die Jury hat schon Schlimmeres gesehen. Gestern. Von einem Kevin.
- [mg_zeichnen_004] ANSAGER (Jury, Score 6–8, emotion=smug): Die Jury ist irritiert. Das ist fast Kunst.
- [mg_zeichnen_005] ANSAGER (Jury, Score 9–10, emotion=shy): Die Jury … weint. Die Jury weint nicht. Die Jury geht kurz raus.
- [mg_zeichnen_006] MIMI (Thema R1, emotion=happy): Zeichnet mich! Mit Liebe! Und richtigen Proportionen!
- [mg_zeichnen_007] MIMI (Thema R3, plötzlich feierlich, emotion=sad): Und jetzt: Kevin. Wie er war. Bevor er Dessert wurde.
- [mg_zeichnen_008] MIMI (Zeit läuft ab, emotion=panic): Zehn Sekunden! Malt schneller! Malt mir Wimpern!
**Fallback-Roasts (UI-Text, nicht vertont, ≥ 20):**
1. „Das ist kein Gesicht, das ist eine Beschwerde." · 2. „Der Künstler hat die Maus offenbar mit dem Ellbogen bedient." · 3. „Picasso hat sich gerade im Grab umgedreht. Nach rechts. Weg von euch." · 4. „Wir erkennen eine Kartoffel. Mit Ambitionen." · 5. „Die Augen schauen in zwei verschiedene Bundesländer." · 6. „Mutig, die Nase außerhalb des Kopfes zu platzieren." · 7. „Die Jury hat das Bild umgedreht. Es wurde nicht besser." · 8. „Das ist das Bild eines Menschen, der nie geliebt wurde. Vom Lineal." · 9. „Als hätte ein Drucker geniest." · 10. „Wir vergeben einen Punkt für den Rahmen. Den hat das Spiel gemacht." · 11. „Ist das ein Arm oder ein Hilferuf?" · 12. „Kevin hätte das besser gezeichnet. Kevin ist tot." · 13. „Der Strich sagt: Ich habe aufgegeben. Die Farbe sagt: Ich auch." · 14. „Das Bild riecht nach Montagmorgen." · 15. „Wir sehen hier den Mut, nicht zu üben." · 16. „Das ist zensiert, und trotzdem zu viel." · 17. „Die Proportionen wurden offenbar von Gerhard genehmigt." · 18. „Ein Meisterwerk. Für jemanden ohne Augen." · 19. „Die Jury hat Rückenschmerzen von diesem Bild." · 20. „Das sieht aus wie Mimi, wenn Mimi ein Kühlschrank wäre." · 21. „Wir haben das Bild der KI gezeigt. Die KI hat sich abgemeldet." · 22. „Bitte signieren Sie es nicht. Bitte."

---

## 5. `mikrowellen_roulette` (Kap. 3, ≈ 2 min, GEGENEINANDER, Push-your-luck)
**Regeln:** 5 Runden. In jeder Runde liegt ein „Gericht" auf dem Drehteller (rng aus Liste unten). Jedes Gericht hat eine verdeckte Zieltemperatur „MUNDWARM" (Bereich, z. B. 60–75 °C) und einen verdeckten Explosionspunkt. Die Spieler sind abwechselnd dran (Schatzi beginnt). Am Zug wählt man: **+5 s**, **+15 s**, **+60 s** oder **„SERVIEREN!"**. Jede Sekunde erhöht die Temperatur um einen zufälligen Faktor (sichtbar: grobe Farbe des Essens + Dampf; exakt nicht). Wer „Servieren" sagt, wenn die Temperatur im Mundwarm-Bereich ist: +3 Punkte. Zu kalt: +0 und „Eiswürfel". Über dem Explosionspunkt beim eigenen Zug: Explosion, −2, die Runde endet, der andere bekommt +1.
- **Zwei-Spieler-Mechanik:** Ziel ist, den Anderen in die Explosion zu treiben – oder selber mutig zu servieren. Bluff: man sieht, was der andere gedrückt hat.
- **Gerichte (rng):** Risotto (60–75 / explodiert ab 140) · Ein Ei (nie mundwarm, explodiert ab 50 – Fangfrage) · Eine Gabel ⚠ (sofort Funken bei jedem Zug, explodiert ab 20, Mimi schreit) · Kevins Schnurrbart (60–90 / 300) · Ein Handy (explodiert immer bei genau 47) · Pfannkuchen (der Pfannkuchen bittet bei jedem Zug, siehe Zeilen) · „Gefühle (tiefgekühlt)" (Mundwarm 36–37, explodiert ab 38) · Milch (immer leer – Servieren gibt 0, Mimi weint).
- **Gewinner:** mehr Punkte nach 5 Runden. **Bot:** drückt +15 bis ~60 % Wahrscheinlichkeit, dann Servieren.
**Texte (Mikrowelle = Gameshow-Host, immer GROSS gesprochen):**
- [mg_mikro_001] MIKROWELLE (Host, emotion=happy): UND HIER IST UNSER NÄCHSTES GERICHT!
- [mg_mikro_002] MIKROWELLE (Host, emotion=happy): WIE LANGE? FÜNF SEKUNDEN? ODER … DAS GANZE LEBEN?
- [mg_mikro_003] MIKROWELLE (Host, Spannung, emotion=happy): ES DREHT SICH. ES DREHT SICH IMMER NOCH. DAS IST MEIN JOB.
- [mg_mikro_004] MIKROWELLE (Host, Explosion, emotion=panic): OH NEIN! OH NEIN! APPLAUS!
- [mg_mikro_005] MIKROWELLE (Host, perfekt serviert, emotion=happy): MUNDWARM! MUNDWARM, MEINE DAMEN UND HERREN! PING!
- [mg_mikro_006] MIKROWELLE (Host, zu kalt, emotion=sad): DAS IST EIN EISWÜRFEL MIT GESCHMACK. NULL PUNKTE.
- [mg_mikro_007] MIKROWELLE (Host, Gabel, emotion=panic): EINE GABEL! WER HAT MIR EINE GABEL GEGEBEN! DAS IST GEGEN DIE GENFER KONVENTION DER KÜCHE!
- [mg_mikro_008] MIKROWELLE (Host, Ei, emotion=happy): EIN EI! DIE KÖNIGSKLASSE! NIEMAND HAT JE EIN EI ÜBERLEBT!
- [mg_mikro_009] MIKROWELLE (Host, Handy, emotion=happy): EIN HANDY! SIEBENUNDVIERZIG SEKUNDEN! ICH HAB ES GESAGT! ICH HAB ES GESAGT!
- [mg_mikro_010] MIKROWELLE (Host, Milch, emotion=sad): MILCH! ÄH. DIE IST LEER. ICH DREH SIE TROTZDEM.
- [mg_mikro_011] SONST_PFANNKUCHEN (in der Mikrowelle, verzweifelt, emotion=panic): Nicht schon wieder! Ich war schon mal warm!
- [mg_mikro_012] MIKROWELLE (Host, Gesamtsieger, emotion=happy): WIR HABEN EINEN SIEGER! SIE GEWINNEN: WARMES ESSEN! UND MEINEN RESPEKT!
- [mg_mikro_013] MIMI (bei der Gabel, schreiend, emotion=panic): DIE GABEL! Schatzi! Nicht die Gabel! Wir haben nur eine Küche!
- [mg_mikro_014] MIMI (bei Gefühlen, gerührt, emotion=shy): Ihr habt meine Gefühle aufgetaut. Auf siebenunddreißig Grad. Das ist so romantisch.

---

## 6. `einkaufswagen` — Einkaufswagen-Rennen (Kap. 4, ≈ 2,5 min, GEGENEINANDER)
**Regeln:** Jeder Spieler schiebt einen Einkaufswagen durch den endlosen Supermarkt (Wagen-Steuerung: W beschleunigt, A/D lenkt träge, Shift = Boost 2 s mit 6 s Cooldown, Leertaste = auf den Wagen springen und rollen). Der Einkaufszettel im HUD zeigt EINEN aktuellen Artikel. Die Artikel stehen irgendwo im Gang als leuchtende Produkte (Wegpunkt-Pfeil am Bildrand zeigt grob die Richtung). Wer ihn zuerst in den Wagen fährt (Kollision), kriegt +1 und ein neuer Artikel erscheint. **Nach jedem eingesammelten Artikel mutiert der Zettel** zum nächsten Eintrag der Mutationsliste. Der ERZÄHLER liest jede Mutation vor.
- **Zwei-Spieler-Mechanik:** Rammen ist erlaubt (Kollision Wagen–Wagen schiebt den Langsameren weg, sein Wagen verliert 1 zufälligen Artikel, den der Rammer bekommt). Der Wagen des Anderen hat ein quietschendes Rad und zieht 5 % nach links.
- **Ende:** wenn 9 Artikel gesammelt wurden (gesamt) oder nach 150 s. **Gewinner:** mehr Artikel. **Bot:** fährt direkt zum Ziel, aber lenkt in jede zweite Regalecke.
**Mutationsliste (in dieser Reihenfolge; Zeile = Erzähler):**
- [mg_wagen_001] ERZÄHLER (vorlesend, professionell, emotion=neutral): Auf der Liste stand: Milch.
- [mg_wagen_002] ERZÄHLER (vorlesend, stutzt, emotion=neutral): Auf der Liste stand nun: Milch, die Idee von.
  [UI] Artikel: ein durchsichtiges, leuchtendes Milchpaket mit Glorienschein.
- [mg_wagen_003] ERZÄHLER (vorlesend, emotion=neutral): Brot. Aber ein trauriges.
  [UI] Artikel: ein Brotlaib mit hängenden Mundwinkeln.
- [mg_wagen_004] ERZÄHLER (vorlesend, zögernd, emotion=neutral): Drei Kevins.
  [UI] Artikel: Pappkarton „KEVIN 3er-Pack (reduziert)". Mama im Chat: `mama_von_kevin: LEGT DIE SOFORT ZURÜCK`
- [mg_wagen_005] ERZÄHLER (vorlesend, irritiert, emotion=neutral): Ein Gefühl von Geborgenheit. Bio.
  [UI] Artikel: ein warmes, rosa Leuchten in einer Plastikschale, Etikett „BIO".
- [mg_wagen_006] ERZÄHLER (vorlesend, emotion=neutral): Klopapier. Achtlagig. Für emotionale Notfälle.
- [mg_wagen_007] ERZÄHLER (vorlesend, gereizt, emotion=angry): Den Ausgang. Der Ausgang steht auf der Einkaufsliste. Natürlich.
  [UI] Artikel: ein grünes Notausgangsschild auf Rädern, das vor den Spielern wegfährt (fliehender Artikel, 80 % Wagen-Tempo).
- [mg_wagen_008] ERZÄHLER (vorlesend, ungläubig, emotion=neutral): Ein Sonnenblumenkern. Für. Herrn. Flauschi. Mit freundlichen Grüßen. Er hat das selbst draufgeschrieben.
- [mg_wagen_009] ERZÄHLER (vorlesend, bricht fast, emotion=sad): Milch. Wieder Milch. Es war immer die Milch.
**Weitere Mutationen (falls mehr Artikel nötig, rng):**
- [mg_wagen_010] ERZÄHLER (vorlesend, emotion=neutral): Eine Gurke, die etwas weiß.
- [mg_wagen_011] ERZÄHLER (vorlesend, emotion=neutral): Ein Leberkäse. In Menschengröße. Er fährt selber.
- [mg_wagen_012] ERZÄHLER (vorlesend, emotion=neutral): Die Steuernummer von Herrn Flauschi. Eine der drei.
- [mg_wagen_013] ERZÄHLER (vorlesend, emotion=angry): Ein neuer Erzähler. Ich lese mir gerade selbst die Kündigung vor.
- [mg_wagen_014] ERZÄHLER (vorlesend, emotion=neutral): Ein Paar Hausschuhe. Für den Anderen. Es gibt keine in seiner Größe.
- [mg_wagen_015] ERZÄHLER (vorlesend, emotion=neutral): Ein Pfannkuchen, der „ja" sagt.
**Zwischenrufe:**
- [mg_wagen_016] ANSAGER (Durchsage, emotion=happy): Liebe Kunden, das Rammen von Mitkunden wird mit Treuepunkten belohnt.
- [mg_wagen_017] ANSAGER (Durchsage, emotion=happy): Liebe Kunden, der Ausgang ist auf der Flucht. Bitte nicht füttern.
- [mg_wagen_018] MIMI (Anruf, kurz, emotion=happy): Habt ihr die Milch? Nicht die Idee. Die echte.

---

## 7. `pfandautomat` (Kap. 4, ≈ 1,5 min, KOOP mit Einzelwertung)
**Regeln:** Ein Fließband bringt Flaschen und Dosen (und Unsinn). Der Automat hat ein Einwurfloch. **Rolle „Werfer"** (rotiert alle 30 s): nimmt Objekte vom Band (Klick) und wirft sie (G) ins Loch. **Rolle „Dreher"**: steht am Scanner, muss jedes eingeworfene Objekt mit A/D drehen, bis der Barcode nach vorne zeigt (1,5 s Zeit), dann E. Erkannt = Pfand +0,25 € für BEIDE und +1 Einzelpunkt für den, der gerade dran war (Werfer bei gutem Wurf, Dreher bei Scan).
- Unsinn auf dem Band (nicht einwerfen, sonst −0,50 € und Automat leidet): ein Pfannkuchen, ein Kevin-Schuh, ein Brainrot-Viech, eine Taubenfeder, Herrn Flauschis Laufrad, eine Steuererklärung.
- **Ende:** 90 s. Bon: Gesamtbetrag. **Gewinner:** mehr Einzelpunkte. **Bot:** wirft 70 %, dreht 60 %.
**Texte:**
- [mg_pfand_001] SONST_PFANDAUTOMAT (monoton, depressiv, emotion=sad): Bitte Leergut einzeln einführen. Wie mein Leben. Einzeln.
- [mg_pfand_002] SONST_PFANDAUTOMAT (emotion=sad): Flasche erkannt. Fünfundzwanzig Cent. Ich freue mich nicht.
- [mg_pfand_003] SONST_PFANDAUTOMAT (emotion=sad): Flasche nicht erkannt. Ich erkenne gar nichts mehr. Ich erkenne mich selbst nicht.
- [mg_pfand_004] SONST_PFANDAUTOMAT (Unsinn eingeworfen, emotion=angry): Das ist ein Pfannkuchen. Warum macht ihr das. Warum macht ihr immer das.
- [mg_pfand_005] SONST_PFANDAUTOMAT (Kevin-Schuh, emotion=sad): Das ist ein Schuh. Er raucht noch. Ich will das nicht wissen.
- [mg_pfand_006] SONST_PFANDAUTOMAT (Steuererklärung, emotion=neutral): Steuererklärung erkannt. Weitergeleitet an: Gerhard. Viel Glück.
- [mg_pfand_007] SONST_PFANDAUTOMAT (Ende, emotion=sad): Bitte entnehmen Sie Ihren Bon. Bitte nehmen Sie auch mich mit. Nein. Vergessen Sie es.

---

## 8. `sb_kasse` — Boss: Die Selbstbedienungskasse (Kap. 4, ≈ 2,5 min, KOOP)
**Regeln:** 3 Phasen. Die Kasse hat 100 % „Geduld" (Bossleiste). Ziel: alle Artikel aus dem Wagen scannen und bezahlen, ohne dass die Kasse „Unerwarteter Gegenstand" sperrt.
- **Phase 1 „Scannen":** Ein Spieler (Scanner) hält Artikel einzeln vor den Laser (E aufnehmen, dann Maus so drehen, dass der Barcode in den roten Strich kommt). Der andere (Einpacker) steht im Einpackbereich – eine Waage. Jeder gescannte Artikel muss innerhalb 3 s auf die Waage gelegt werden (Scanner wirft ihn per G, Einpacker fängt mit E). Liegt der Artikel nicht drauf: „Bitte legen Sie den Artikel in den Einpackbereich" → Geduld −5 % für die Kasse, aber Sperre 3 s für die Spieler.
- **Der Witz:** Die Waage zählt den Einpacker mit, sobald er sich BEWEGT (Gewicht schwankt). Bewegt er sich, solange ein Artikel auf der Waage liegt: „Unerwarteter Gegenstand im Einpackbereich." Er muss also stillstehen und nur fangen (Maus darf bewegt werden, WASD nicht).
- **Phase 2 „Altersprüfung" (bei 66 % Geduld):** Die Kasse verlangt für „Gefühl v. Geborgenheit (Bio)" eine Altersfreigabe. „Mitarbeiter wird gerufen." Ein Pappaufsteller-Kevin rollt heran. Spieler müssen ihn zu zweit gleichzeitig anstarren (beide Blick auf Kevin, 3 s), damit er „freigibt". Er fällt um. Freigegeben.
- **Phase 3 „Bezahlen" (bei 33 %):** Die Kasse akzeptiert nur „passend". Auf dem Bildschirm steht ein Betrag; die Spieler haben Münzen-Knöpfe (1, 2, 5, 10, 20, 50 Cent, 1 €, 2 €) auf zwei Touchscreens verteilt – jeder sieht nur seine Hälfte der Knöpfe und muss dem anderen sagen, was er drückt. Zu viel = Wechselgeld in Form eines Viechs, Betrag springt neu. Genau passend = Kasse besiegt.
- **Niederlage:** gibt es nicht (Spieler können nur Zeit verlieren). Nach 180 s ruft die Kasse „Sie haben gewonnen, weil ich müde bin." **Gewinner (für Schatzi-Wechsel):** wer mehr korrekte Aktionen hatte. **Bot:** Einpacker bewegt sich zu 20 % ungewollt.
**Texte (SONST_KASSE, freundliche Automatenstimme, wird zunehmend verzweifelt):**
- [mg_kasse_001] SONST_KASSE (freundlich, emotion=neutral): Bitte scannen Sie den nächsten Artikel.
- [mg_kasse_002] SONST_KASSE (sofort, emotion=angry): Unerwarteter Gegenstand im Einpackbereich.
- [mg_kasse_003] SONST_KASSE (emotion=angry): Bitte legen Sie den Artikel in den Einpackbereich. Bitte. Ich flehe Sie an.
- [mg_kasse_004] SONST_KASSE (emotion=neutral): Artikel nicht gefunden: Milch, die Idee von. Bitte wiegen Sie die Idee.
- [mg_kasse_005] SONST_KASSE (emotion=neutral): Altersprüfung erforderlich. Mitarbeiter wird gerufen. Der Mitarbeiter ist Kevin.
- [mg_kasse_006] SONST_KASSE (emotion=neutral): Bitte zahlen Sie passend. Ich habe kein Wechselgeld. Ich habe nur Viecher.
- [mg_kasse_007] SONST_KASSE (Phasenwechsel, emotion=angry): Haben Sie eine BILLIG-Karte? Sie haben keine BILLIG-Karte. Ich sehe das.
- [mg_kasse_008] SONST_KASSE (verzweifelt, emotion=panic): Unerwarteter Gegenstand. Unerwarteter Gegenstand. Alles ist unerwartet. Warum bin ich hier.
- [mg_kasse_009] SONST_KASSE (Bon-Frage, emotion=neutral): Möchten Sie einen Bon? Sie bekommen einen Bon.
- [mg_kasse_010] SONST_KASSE (zum Anderen, emotion=neutral): Sie. Ja, Sie. Sie sind kein Artikel. Sie sind trotzdem zu schwer.

---

## 9. `formular_a38` (Kap. 5, ≈ 2,5 min, KOOP, ASYMMETRISCH)
**Regeln:** Zwei Seiten. **Seite 1** (120 s): Schatzi sieht und bedient das Formular (Dropdowns, Checkboxen, Radio-Buttons), sieht aber KEIN Handbuch. Der Andere sieht nur das Handbuch (scrollbares, eng bedrucktes PDF-artiges Dokument mit 14 Regeln, eselsohrig, Kaffeefleck) und kann NICHTS am Formular tun. Sie müssen per Sprachchat reden. **Beiblatt A38-b** (45 s): Rollen getauscht.
- Fehler = jedes Feld, das am Ende nicht der Lösung entspricht. Abgabe per Knopf „Einreichen" (Schatzi) oder automatisch bei Zeitablauf. 0 Fehler auf beiden Seiten → [FLAG steuer_korrekt].
- Gerhard und Mimi kommentieren alle ~25 s (Zeilen unten). Mimi ist keine Hilfe.
- **Bot (Solo):** Der Bot-Handbuchleser liest im Solo-Modus die zutreffende Regel per Text-Chat vor, aber mit 30 % Chance die falsche Regel.
- **Gewinner (für Schatzi-Wechsel):** wer auf SEINER Formular-Seite weniger Fehler hatte; Gleichstand → Handbuch-Leser von Seite 1.

**Formular A38 – „Antrag auf Entrichtung bzw. Nichtentrichtung der Aura-Steuer samt Überbelegungszuschlag" (Seite 1):**
| Feld | Typ | Optionen | **Lösung** |
|---|---|---|---|
| 1 Anrede | Dropdown | Herr · Frau · Divers · Schatzi · Der Andere · Kevin | **Schatzi** |
| 2 Name des Antragstellers | Dropdown | eigener Name · Name des Mitspielers · „Schatzi" · „siehe Rückseite" | **Name des Mitspielers** |
| 3 Personen im Haushalt | Zahl | 0–9 | **4** |
| 4 Haustiere | Checkboxen | Hamster · Taube · Kevin · keine | **nur Hamster** |
| 5 Farbe der Lieblingszahl der Hauptmieterin | Dropdown | Rot · Blau · Lila · keine | **Lila** |
| 6 Anliegen | Radio | Ich will zahlen · Ich will nicht zahlen · Ich will gehen · Gurr | **Ich will nicht zahlen** |
| 7 Unterschrift | Radio (Stempelbilder) | Unterschrift · Kreuz · Herzchen · Kartoffel | **Herzchen** |
| 8 Datum | Dropdown | heute · gestern · morgen · 31. Februar | **gestern** |
| 9 Nur für amtliche Vermerke | Freifeld (anklicken = Kritzel rein) | leer · bekritzelt | **leer** |
| 10 Anmerkungen | Dropdown | (leer) · „Gurr" · „Bitte" · „Kevin war's" | **„Gurr"** (bzw. „Bitte", falls Feld 9 bekritzelt – dann zählt Feld 9 trotzdem als Fehler) |

**Handbuch zu A38 (sieht der Andere, Reihenfolge so, Regel 4 und 12 bewusst verwirrend):**
1. **Anrede.** Die Anrede richtet sich nach dem Status der ausfüllenden Person. Schatzis wählen „Schatzi". Alle anderen wählen „Der Andere". Die Anreden Herr, Frau und Divers sind in dieser Liegenschaft seit 2019 außer Kraft.
2. **Name.** Gemäß Vier-Augen-Prinzip ist als Antragsteller stets die jeweils ANDERE anwesende Person einzutragen.
3. **Personen im Haushalt.** Menschen zählen 1. Hauptmieterinnen zählen 1. Hamster zählen 0,5. Tauben zählen 0 (Tauben sind Vermieter). Kevins zählen nicht, solange sie tot sind. Es wird kaufmännisch gerundet.
4. **Haustiere.** Kevin ist kein Haustier (vgl. Hausordnung § 42: „Kevin ist ein Zustand"). Tauben sind keine Haustiere. Ein Hamster ist ein Haustier, auch wenn er das bestreitet.
5. **Lieblingszahl.** Die Farbe der Lieblingszahl der Hauptmieterin gilt als amtsbekannt. (Hinweis an Sachbearbeiter: siehe Quizshow vom Vortag.)
6. **Anliegen.** Gemäß Amtssprache ist eine Zahlungsbereitschaft durch Ankreuzen von „Ich will nicht zahlen" zu erklären (doppelte Verneinung durch Formularkopf „Antrag auf Nichtentrichtung"). „Ich will zahlen" gilt als Verweigerung. „Gurr" ist der Behörde vorbehalten.
7. **Unterschrift.** Schatzis unterschreiben mit Herzchen. Andere unterschreiben mit Kreuz. Kartoffeln werden nicht anerkannt (Ausnahme: Regel 13).
8. **Datum.** Anträge gelten rückwirkend. Es ist ausnahmslos „gestern" einzutragen.
9. **Amtliche Vermerke.** Feld 9 ist freizulassen. Wer Feld 9 dennoch beschreibt, hat in Feld 10 „Bitte" einzutragen, und der Antrag gilt trotzdem als fehlerhaft.
10. **Anmerkungen.** In Feld 10 ist ausschließlich „Gurr" zulässig, sofern nicht Regel 9 greift.
11. Formulare, die an einem Dienstag ausgefüllt werden, sind mit blauer Tinte auszufüllen. (Es ist kein Dienstag.)
12. Diese Regel ist ungültig.
13. Kartoffeln sind als Unterschrift zulässig, wenn der Hamster gegenzeichnet. Der Hamster zeichnet nicht gegen.
14. Bei Widerspruch zwischen zwei Regeln gilt die Regel mit der höheren Nummer, ausgenommen Regel 12.

**Beiblatt A38-b – „Erklärung über das Vorhandensein einer zweiten Person" (Rollen getauscht: der Andere füllt aus, Schatzi liest):**
| Feld | Optionen | **Lösung** |
|---|---|---|
| 1 Anrede | (wie oben) | **Der Andere** |
| 2 Grund für die Existenz der zweiten Person | Zufall · Koop · Fehler · Liebe | **Fehler** |
| 3 Körpergröße in Kevins | 1 · 2 · 3 · ∞ | **1** |
| 4 Unterschrift | Unterschrift · Kreuz · Herzchen · Kartoffel | **Kreuz** |
**Handbuch Beiblatt (sieht Schatzi):** B1. Anrede: siehe Handbuch A38, Regel 1. · B2. Als Grund für die Existenz einer zweiten Person ist ausschließlich „Fehler" vorgesehen. „Liebe" ist kein Existenzgrund im Sinne dieser Verordnung. · B3. Körpergrößen werden in Kevins angegeben (1 Kevin = 1,80 m, gemessen vor dem Ableben). Es wird aufgerundet. · B4. Unterschrift: siehe Handbuch A38, Regel 7.
**Texte:**
- [mg_a38_001] GERHARD (emotion=neutral): Gurr. Sie haben zwei Minuten. Die Frist ist nicht verlängerbar. Die Frist hat bereits begonnen. Vor Ihrer Geburt.
- [mg_a38_002] GERHARD (emotion=neutral): Gurr. Ich weise darauf hin, dass Sprechen erlaubt ist. Flüstern ist verdächtig.
- [mg_a38_003] GERHARD (emotion=neutral): Gurr. Sie scrollen zu schnell. Das Handbuch hat Gefühle. Paragraf vierzig.
- [mg_a38_004] GERHARD (emotion=neutral): Gurr. Noch dreißig Sekunden. Das sage ich nicht, um Ihnen zu helfen. Das steht so in meinem Leitfaden.
- [mg_a38_005] MIMI (hilfsbereit, emotion=happy): Bei Lieblingszahl schreibt Lila! Das hab ich euch gestern gesagt! Ich sag es euch jeden Tag!
- [mg_a38_006] MIMI (flüsternd, emotion=shy): Schatzi, bei Haustieren kannst du auch mich ankreuzen. Nur so. Als Geste.
- [mg_a38_007] GERHARD (wenn Mimi hilft, emotion=angry): Gurr. Frau Mimi. Einflüsterung ist auf Formular B12 einzureichen.
- [mg_a38_008] GERHARD (Beiblatt, emotion=neutral): Gurr. Nun das Beiblatt. Erklärung über das Vorhandensein einer zweiten Person. Sie sind die zweite Person. Das ist kein Vorwurf. Das ist ein Befund.
- [mg_a38_009] GERHARD (wenn Feld 9 bekritzelt, scharf, emotion=angry): Gurr. Sie haben das Feld für amtliche Vermerke berührt. Ich sehe so etwas. Ich habe sehr gute Augen. Ich bin eine Taube.
- [mg_a38_010] GERHARD (wenn Kartoffel gewählt, emotion=neutral): Gurr. Eine Kartoffel. Ich frage den Hamster.
- [mg_a38_011] FLAUSCHI (aus der Ferne, tief, Wienerisch, emotion=angry): Na.

---

## 10. `stempeln` — Rhythmus (Kap. 5, ≈ 1 min, KOOP mit Einzelwertung)
**Regeln:** Gerhard stempelt einen Takt vor (2 Takte, 4/4, 100 BPM, Bossa mit Phonk-Drums), die Spieler stempeln nach (Call & Response). Jeder Spieler hat einen eigenen Stempel und eine eigene Stempeltaste (Leertaste oder Klick). **Zwei-Spieler-Mechanik:** Die Antwort-Takte sind aufgeteilt: Noten in Rosa gehören Schatzi, Noten in Grau dem Anderen, abwechselnd und mit Pausen dazwischen – keiner kann alleine spielen, man muss auf den anderen hören. Ab Runde 4: „Doppelstempel"-Noten, die beide gleichzeitig (±80 ms) drücken müssen. 8 Runden.
- Treffer: perfekt (±60 ms) 3, gut (±120 ms) 1, daneben 0 und Stempel landet auf dem Gesicht des Spielers (Spieler hat bis Kapitelende ein „ABGELEHNT" auf der Stirn – bei mehr als 5 Fehlern).
- Stempeltexte (je Treffer zufällig, groß aufs Formular): GENEHMIGT · ABGELEHNT · GESEHEN · NICHT GESEHEN · GURR · ZUR KENNTNIS GENOMMEN · VERSTORBEN (nur 1×, Kevin-Ordner zittert) · LILA · FÜR SCHATZI · EILT NICHT
- **Gewinner:** mehr Einzelpunkte. **Bot:** 70 % gut.
**Texte:**
- [mg_stempel_001] GERHARD (emotion=neutral): Gurr. Ich stemple vor. Sie stempeln nach. Abweichungen werden gestempelt.
- [mg_stempel_002] GERHARD (zufrieden, emotion=neutral): Gurr. Taktfest. Das ist selten bei Mietern.
- [mg_stempel_003] GERHARD (bei Fehler, emotion=angry): Gurr. Das war ein Synkopenverstoß.
- [mg_stempel_004] MIMI (tanzt mit, emotion=happy): Stempeln ist so sigma! Sigma heißt Takt, oder?
- [mg_stempel_005] GERHARD (Doppelstempel-Runde, emotion=neutral): Gurr. Nun gemeinsam. Eine Wohngemeinschaft stempelt gemeinsam. Oder gar nicht.
- [mg_stempel_006] GERHARD (Ende, emotion=neutral): Gurr. Vierhundert Stempel. Ich bin fast … bewegt. Ich bin nicht bewegt.

---

## 11. `wuerfel_obby` — Würfel-Parkour (Kap. 6, ≈ 2 min, KOOP)
**Regeln:** Parkour über schwebende Würfel im weißen Nichts, Boden „LAVA (stell es dir vor)". Wer auf den Boden fällt: Bildschirm färbt sich 1 s orange, Text „Du stellst dir vor, zu verbrennen.", Respawn am letzten Checkpoint (Fahnen-Würfel). 4 Abschnitte:
1. **Einfach:** normale Sprünge.
2. **Farben:** Rosa Würfel sind nur für Schatzi sichtbar/begehbar, graue nur für den Anderen. Der Weg wechselt die Farbe – wer seinen Würfel sieht, muss dem anderen sagen, wo seiner wäre. (Kollision nur für den „Besitzer" des Würfels.)
3. **DLC-Abschnitt:** Popup „SPRINGEN IST JETZT EIN DLC (499 Aura)" (siehe c6). Ohne DLC: Springen deaktiviert. Lücken lassen sich ohne Springen nur überwinden, wenn der Partner einen mit Klatsche (F) über die Lücke schubst (Klatsche hat in diesem Abschnitt 4× Kraft). Der Geschubste fliegt mit Ragdoll-Gezappel.
4. **Platzhalter:** Würfel mit der Aufschrift „TODO: Plattform" sind nicht begehbar. Würfel mit „Plattform (final)" sind begehbar. Einer heißt „Plattform (final) (2)" – fällt nach 1 s weg.
- **Ende:** beide am Schrank. Kein Gewinner im UI; für Schatzi-Wechsel: wer weniger oft „verbrannt" ist. **Bot:** springt jeden 3. Sprung zu kurz.
**Texte:**
- [mg_obby_001] JONAS (liest ab, emotion=neutral): „Ein Sprung ins Ungewisse." Ist eh nur ein Würfel. Spring halt.
- [mg_obby_002] JONAS (beim Fallen, gelangweilt, emotion=neutral): Uh. Lava. Stell's dir vor. Hast du's dir vorgestellt? Gut, Respawn.
- [mg_obby_003] JONAS (Farbabschnitt, emotion=neutral): „Nur wer dem Anderen vertraut, sieht den Weg." Boah, das hat ein Erwachsener geschrieben, oder?
- [mg_obby_004] JONAS (DLC, emotion=neutral): Wer nicht gekauft hat: Lasst euch schubsen. Is wie im echten Leben.
- [mg_obby_005] JONAS (Platzhalter-Abschnitt, emotion=neutral): „TODO: Plattform." Da war wer faul. Respekt eigentlich.
- [mg_obby_006] JONAS (oft gefallen, emotion=neutral): Du bist jetzt elf Mal in imaginäre Lava gefallen. Das ist schon fast Talent, Macker.
- [mg_obby_007] MIMI (aus dem Off, low-poly-Stimme, emotion=happy): Schatzi, pass auf! Ich stell mir vor, dass du dir wehtust!

---

## 12. `popup_hoelle` (Kap. 6, ≈ 1,5 min, GEGENEINANDER mit Zwang zur Kooperation)
**Regeln:** Popups spawnen auf dem Bildschirm JEDES Spielers (eigene Popups, rng gleich). **Jeder kann nur die Popups auf dem Bildschirm des ANDEREN schließen** – er sieht sie als halbtransparente Kopie in seiner Ecke (Minimap-artig, 25 % Größe) und klickt dort auf „X". Auf dem eigenen Bildschirm kann man nichts schließen. Wenn der eigene Bildschirm zu 100 % zugeklebt ist: „ÜBERLASTET" 3 s, dann wird alles auf 50 % zurückgesetzt und man verliert 5 Punkte.
- Punkte: +1 pro geschlossenem Popup beim Anderen. Klingt gemein (du hilfst dem Gegner) – und genau so ist es: Wer nur Punkte will, schließt viel, und hilft dadurch dem Anderen.
- **Fallen-Popups** (rot markiert in der Liste): Schließen erzeugt 3 neue.
- **Ende:** 75 s. **Gewinner:** mehr Punkte. **Bot:** schließt 1 Popup pro 1,2 s, klickt 30 % auf Fallen.
**Popup-Texte (≥ 30, Titel · Text · Knopf):**
1. „Gratulation!" · „Du bist der 1.000.000. Schatzi! Klicke hier, um deinen Preis (Mimi) abzuholen." · [Abholen]
2. „Systemwarnung" · „Dein PC hat zu wenig Aura. Aura jetzt aufladen?" · [Aufladen] [Weinen]
3. ⚠ „Ganz kleines Popup" · „hi" · [X]
4. „Update verfügbar" · „Mimi 1.0.1 ist verfügbar. Neu: mehr Eifersucht. Behobene Fehler: keine." · [Jetzt] [Jetzt]
5. „Gerhard Taubenfutter™" · „JETZT NEU: Körnermischung ‚Hausordnung'. Mit Paragrafen-Crunch!" · [Kaufen]
6. „Kevin möchte dein Freund sein" · „Kevin (tot) hat dir eine Freundschaftsanfrage gesendet." · [Annehmen] [Kevin ist tot]
7. „Achtung" · „Dieses Popup ist wichtig. Lies es. Hast du es gelesen? Lügner. −50 Aura." · [OK]
8. ⚠ „Cookies" · „Wir verwenden Cookies. Und Pfannkuchen. Der Pfannkuchen ist nicht einverstanden." · [Alle akzeptieren] [Pfannkuchen fragen]
9. „Hot Singles" · „Heiße Tauben in deiner Nähe wollen über die Miete reden." · [Ignorieren]
10. „Glotz.tv" · „Dein Stream hat 3 Zuschauer! Einer davon ist deine Mutter. Einer ist Kevins Mutter. Einer ist Gerhard." · [Danke]
11. „Treuepunkte" · „Sie haben 1 Treuepunkt. Noch 3.999 bis zur Pfanne." · [Brigitte grüßen]
12. „Fehler 0x5CH4TZ1" · „Zu viele Schatzis. Bitte entfernen Sie einen Schatzi und versuchen Sie es erneut." · [Den Anderen entfernen]
13. ⚠ „Virus gefunden!" · „Virus: Herr Flauschi.exe. Er ist sehr wütend." · [Löschen] [NICHT LÖSCHEN]
14. „Umfrage" · „Wie zufrieden sind Sie mit diesem Popup? ☆☆☆☆☆" · [Fünf Sterne]
15. „Speicher voll" · „Speicher voll mit: Kevins. Kevins jetzt löschen?" · [Ja] [Mama fragen]
16. „Mimi" · „hey :) bist du noch da? :) :) :)" · [Ja] [Ja :)]
17. „Steuerbescheid" · „Für das Schließen dieses Popups fällt Aura-Steuer an." · [Zahlen]
18. „Neue Nachricht von: Dir selbst (Zukunft)" · „Schließ das nächste Popup nicht." · [OK]
19. ⚠ „Nächstes Popup" · „Ich bin das nächste Popup." · [Schließen]
20. „Gratis Robux" · „Leider sind wir eine Taube und haben keine Robux. Nur Brösel." · [Brösel nehmen]
21. „Installationsassistent" · „Brainrot wird installiert … 67 %" · [Abbrechen (nicht möglich)]
22. „Wichtige Mitteilung" · „Springen ist jetzt ein DLC. Atmen bleibt kostenlos. Vorerst." · [Danke Gerhard]
23. „Erinnerung" · „Du hast deiner Mama heute noch nicht geschrieben." · [Später] [Mama von Kevin schreibt dir zurück]
24. „Werbung" · „Bist du einsam? Schatzi+ hat einen Slot frei. Einen." · [Slot sichern]
25. „Lizenz abgelaufen" · „Deine Lizenz für ‚Freude' ist abgelaufen. Verlängern für 4,99 Aura/Monat." · [Verlängern]
26. „Captcha" · „Klicke alle Bilder mit Kevins. (Alle Bilder sind Kevins.)" · [Ich bin kein Kevin]
27. „Datenschutz" · „Wir haben deine Daten an Gerhard weitergegeben. Er hat sie gegessen." · [Verstanden]
28. ⚠ „Popup-Blocker" · „Popup-Blocker wurde blockiert." · [Blockieren]
29. „Feedback" · „War die Popup-Hölle hilfreich?" · [Ja] [Auch ja]
30. „Liebesbrief" · „Liebe/r Spieler/in, du bist besonders. (Massen-E-Mail, 2 Empfänger)" · [♡]
31. „Gesundheitshinweis" · „Du schaust seit 54 Minuten auf einen Hamster. Mach eine Pause." · [Weiter auf Hamster schauen]
32. „Achtung Brainrot" · „Brainrot-Pegel kritisch. Bitte jetzt ‚Six Seven' sagen." · [6] [7]
**Texte:**
- [mg_popup_001] JONAS (genervt, emotion=neutral): Ihr könnt nur die vom Anderen zumachen. Steht so da. Wer denkt sich sowas aus. Ein Psychopath.
- [mg_popup_002] JONAS (emotion=neutral): Rote Popups nicht zumachen. Oder doch. Keine Ahnung, ich hab das Handbuch nicht gelesen. Schere.
- [mg_popup_003] JONAS (Ende, emotion=neutral): Okay, Stopp. Ich hab grad selber elf Popups. Eins sagt, ich hab gewonnen. Ich glaub dem nicht.
- [mg_popup_004] MIMI (als Popup-Stimme, verzerrt, emotion=happy): Hey! Bist du noch da? Smiley. Smiley. Smiley.

---

## 13. `aura_battle` (Kap. 7, ≈ 1,5 min, GEGENEINANDER, Rhythmus/Phonk)
**Regeln:** Klassisches Pfeil-Rhythmusspiel (4 Bahnen ← ↓ ↑ →, Pfeiltasten oder WASD), 130 BPM Phonk, 3 Strophen à 25 s. Beide spielen gleichzeitig dieselbe Chart, jeder sieht seine Bahnen; in der Mitte ein „Aura-Balken", der sich je nach Trefferquote zum Führenden verschiebt (wie Tauziehen).
- **Verfall beim Zurückliegenden** (je nach Balken-Rückstand): ab −20 % werden SEINE Pfeile zu Buchstaben (← „L", ↓ „U", ↑ „O", → „R" – die Zuordnung bleibt gleich, sieht nur falsch aus), ab −40 % zu Symbolen (☂ ♞ ⌘ 🥀, Zuordnung bleibt gleich), ab −60 % zu Wörtern („links-ish", „unten (vielleicht)", „hoch??", „rechts aber traurig"). Holt er auf, werden sie wieder Pfeile.
- **Aura-Moves:** Perfekte 8er-Kombo → Spieler macht in der Arena eine Sigma-Edit-Pose (Schwarz-Weiß-Zoom auf ihn für 1 s, +200 Aura).
- Mimi bewertet zwischen den Strophen (Zeilen). **Gewinner:** Balken am Ende. **Bot:** 75 % Treffer.
**Texte:**
- [mg_aura_001] MIMI (Schiedsrichterin, emotion=happy): Aura-Battle! Drei Strophen! Wer verliert, bleibt! Wer gewinnt, auch, aber woanders!
- [mg_aura_002] MIMI (zum Führenden, schwärmend, emotion=shy): Du farmst so viel Aura. Aura farmen heißt Kartoffeln anbauen, oder? Mit Stil?
- [mg_aura_003] MIMI (zum Zurückliegenden, mitleidig, emotion=sad): Deine Pfeile sind jetzt Buchstaben. Das passiert, wenn man keine Aura hat. Das ist Biologie.
- [mg_aura_004] MIMI (bei Symbolen, emotion=neutral): Jetzt sind es Symbole. Bald sind es Gefühle. Dann bist du fertig.
- [mg_aura_005] MIMI (Strophe 3, aufgedreht, emotion=happy): Letzte Strophe! Gebt alles! Gebt mir alles! Gebt mir eure Daten!
- [mg_aura_006] MIMI (Gleichstand, emotion=panic): Gleich viel Aura! Das geht nicht! Das System hat nur einen Slot!
- [mg_aura_007] ANSAGER (Phonk-Drop, brüllend, verzerrt, emotion=happy): AURAAAA!

---

## 14. `kevin_tribunal` (Kap. 8, ≈ 3 min, KOOP-Abstimmung)
**Regeln:** 7 Anklagepunkte (je ein Kevin-Tod aus Kap. 1–7; KevinGPT verzichtet, Zeile `mg_trib_kgpt`). Pro Punkt: Kevin #1 (Richter) verliest die Anklage (Zeile), der betroffene Kevin steht auf. Beide Spieler wählen GEMEINSAM eine von 4 Verteidigungen (beide stimmen ab, 12 s; bei Uneinigkeit wird zufällig eine der beiden gewählten genommen und der Chor ruft „Uneinig!"). Die Geschworenen-Kevins (alle außer dem Betroffenen) stimmen ab: Daumen hoch/runter. Jede Verteidigung hat feste Stimmen (unten: „+n" = so viele Kevins für die Spieler, Rest dagegen) + der betroffene Kevin reagiert mit einer Zeile.
- **Gesamtergebnis:** Summe der Daumen über alle Punkte. > 50 % → Freispruch, < 50 % → Schuldig, = 50 % → Unentschieden (siehe c8 Beat 6).
- **Schatzi-Wechsel:** keiner (Kap. 8 behält Status). **Bot:** wählt zufällig.
**Allgemeine Kevin-Reaktionen:**
- [mg_trib_001] SONST_KEVINCHOR (jubelnd, emotion=happy): Ja! Das ist eine gute Ausrede!
- [mg_trib_002] SONST_KEVINCHOR (buhend, emotion=angry): Buuuh! Das ist keine Ausrede, das ist ein Satz!
- [mg_trib_003] SONST_KEVINCHOR (verwirrt, emotion=neutral): Uneinig! Die Angeklagten sind uneinig! Wie geht das, zwei Meinungen?
- [mg_trib_kgpt] SONST_KEVINGPT (synthetisch, emotion=happy): Ich verzichte auf Anklage. Ich bin nur Software. Mich kann man neu installieren. Hoffe ich.
**Anklagepunkte und Verteidigungen:**
**1 – Tutorial-Kevin (erschossen, Kap. 1)**
- [mg_trib_p1] KEVIN (Richter, verliest, emotion=neutral): Anklagepunkt eins. Ich. Erschossen, beim Wort „Buddy". Ihr habt Pfannkuchen gegessen, während ich am Boden lag.
  A) „Wir hatten Hunger." (+4) · B) „Du hast ‚Buddy' gesagt." (+6) · C) „Wir dachten, das gehört zum Tutorial." (+3) · D) „Wer ist Kevin?" (+0)
- [mg_trib_p1r] KEVIN (Richter, nachdenklich, emotion=sad): Das stimmt. Ich hab „Buddy" gesagt. Ich war selber schuld. Ich nehme es zur Kenntnis. Unter Tränen.
**2 – Quiz-Kevin (Falltür, Kap. 2)**
- [mg_trib_p2] KEVIN (Richter, emotion=neutral): Anklagepunkt zwei. Kandidat Kevin. Fiel durch eine Falltür, weil er recht hatte. Ihr habt nicht mal geschaut, wie tief.
  A) „Recht haben ist gefährlich." (+5) · B) „Wir hätten geschaut, aber es war Werbung." (+3) · C) „Er hatte nicht mal Matura." (+1) · D) „Die Antwort war Lila." (+6)
- [mg_trib_p2r] KEVIN (Quiz-Kevin, nass, emotion=sad): Ich bin vier Sekunden gefallen. Das ist lang, wenn man es selber macht.
**3 – Kellner-Kevin (flambiert, Kap. 3)**
- [mg_trib_p3] KEVIN (Richter, emotion=neutral): Anklagepunkt drei. Kellner Kevin. Flambiert. Ihr habt das Dessert aufgegessen. Mit ihm drin.
  A) „Es war sehr gut." (+6) · B) „Wir haben kein Trinkgeld gegeben, also war er nicht offiziell im Dienst." (+3) · C) „Wir wollten ihn ehren." (+4) · D) „Er hat sich selbst serviert, das ist Selbstbedienung." (+5)
- [mg_trib_p3r] KEVIN (Kellner-Kevin, Schuhe rauchen, emotion=happy): Es war wirklich ein sehr gutes Dessert. Danke, dass ihr das sagt.
**4 – Azubi-Kevin (−50 %, Kap. 4)**
- [mg_trib_p4] KEVIN (Richter, emotion=neutral): Anklagepunkt vier. Azubi Kevin. Halbiert. Ihr habt ihn nicht gekauft. Nicht mal reduziert.
  A) „Wir hatten nur Pfand." (+5) · B) „Wir hatten schon drei Kevins auf der Liste." (+4) · C) „Halb ist auch was." (+2) · D) „Wir haben auf die nächste Aktion gewartet." (+6)
- [mg_trib_p4r] KEVIN (Azubi-Kevin, flach, emotion=sad): Nächste Woche bin ich minus siebzig Prozent. Dann holt ihr mich?
**5 – Praktikanten-Kevin (Stempel, Kap. 5)**
- [mg_trib_p5] KEVIN (Richter, emotion=neutral): Anklagepunkt fünf. Praktikant Kevin. Amtlich verstorben. Ihr habt keinen Widerspruch eingelegt.
  A) „Die Frist war abgelaufen." (+6) · B) „Wir hatten kein Formular." (+5) · C) „Er hat sich selbst gestempelt, das ist Eigenverantwortung." (+3) · D) „Wir dachten, das ist ein Formsa—" (+4, der Chor zuckt zusammen)
- [mg_trib_p5r] KEVIN (Akten-Kevin, als Ordner, emotion=neutral): Ich bin jetzt ein Ordner. Ich bin gut sortiert. Ich will nicht klagen.
**6 – Würfel-Kevin (gelöscht, Kap. 6)**
- [mg_trib_p6] KEVIN (Richter, emotion=neutral): Anklagepunkt sechs. Würfel Kevin. In den Papierkorb gezogen und geleert. Endgültig.
  A) „Wir haben ‚Nein' gedrückt!" (+5, wenn sie in Kap. 6 Nein gedrückt haben, sonst +1) · B) „Gerhard hat geleert." (+5) · C) „Er war nur ein Würfel." (+0) · D) „Wir sind alle nur Würfel." (+6)
- [mg_trib_p6r] KEVIN (Würfel-Kevin, blechern, emotion=happy): Ich bin ein Würfel mit Heiligenschein. Das ist ein Upgrade, ehrlich gesagt.
**7 – Schlüsseldienst-Kevin (erschossen, Kap. 7)**
- [mg_trib_p7] KEVIN (Richter, emotion=neutral): Anklagepunkt sieben. Schlüsseldienst Kevin. Erschossen, nachdem er sechsundvierzig Schlösser geknackt hatte. Für euch.
  A) „Das war Mimi!" (+6) · B) „Das siebenundvierzigste war nicht sein Job." (+3) · C) „Er hat ‚Schlüsseldienst' gesagt." (+5) · D) „Wir waren zu dem Zeitpunkt selber fast tot." (+4)
- [mg_trib_p7r] KEVIN (Schlüsseldienst-Kevin, emotion=sad): Ich hätte die Rechnung noch schreiben müssen. Die schreibt jetzt keiner mehr.

---

## 15. `gerhard_boss` (Kap. 9, ≈ 3,5 min, KOOP, Endboss)
**Regeln:** Bossleiste „Mag. Gerhard" 100 %. Arena: Flachdach, Toaster in der Mitte unter Gerhard (riesig, 12 m). Zwei Rollen pro Phase, nach jeder Phase getauscht:
- **Semmelwerfer:** Hat unendlich Semmeln (G = werfen). Gerhard dreht den Kopf zu jeder landenden Semmel und pickt 2 s daran (Aufmerksamkeit). Getroffene Semmeln auf Gerhards Kopf = −2 % Boss. Semmeln in der Pfütze = Gerhard ignoriert sie.
- **Stecker-Zieher:** muss über das Dach zum Toaster/Verlängerungskabel schleichen. Wenn Gerhard ihn ansieht (Blickkegel sichtbar als Lichtkegel aus der Lesebrille), bläst ein Flügelschlag ihn zurück zum Rand. Erreicht er das Kabel: E 3 s halten (Fortschrittskreis) → Phase endet (−30 % Boss). Gerhard steckt in Phase 1 und 2 den Stecker sofort mit dem Schnabel wieder ein („Gurr. Wieder angesteckt."), in Phase 3 nicht.
- **Phase 1 (100–70 %):** wie oben.
- **Phase 2 (70–40 %) „Paragrafen":** Gerhard verliest Paragrafen; jedes gesprochene Wort fällt als großes goldenes „§" vom Himmel (Schatten am Boden 1 s vorher). Treffer = Spieler steht 2 s betäubt, Untertitel „Sie wurden belehrt." Die Paragrafen bleiben 5 s als Hindernisse liegen.
- **Phase 3 (40–0 %) „Mieter":** Kevin-Armee fällt vom Himmel (siehe c9), stürmt Gerhard, wird weggefegt – Gerhard ist dadurch zu 50 % der Zeit abgelenkt. Finale: Stecker ziehen = Sieg.
- **Mimi hilft:** schießt alle 10 s mit der Armbrust eine Semmel auf Gerhards Kopf (−1 %) und ruft Hinweise. Herr Flauschi beleidigt Gerhard alle 25 s (Gerhard friert 1 s ein).
- **Niederlage:** keine (Spieler respawnen am Dachrand). Nach 6 min gibt Gerhard von selbst auf („Gurr. Ich habe Feierabend."). Gewinner: keiner (Koop); Statistik „Semmeln geworfen" für Awards.
**Texte – Gerhard im Kampf (zufällig, nicht doppelt):**
- [mg_boss_001] GERHARD (riesig, emotion=neutral): Gurr. Wieder angesteckt.
- [mg_boss_002] GERHARD (riesig, emotion=neutral): Gurr. Das Betreten der Dachfläche ist Mietern untersagt. Paragraf dreihundertvierzehn.
- [mg_boss_003] GERHARD (riesig, pickt Semmel, emotion=happy): Gurr. Eine Semmel. Ich bin … kurz abgelenkt. Das ist nicht persönlich.
- [mg_boss_004] GERHARD (riesig, emotion=angry): Gurr. Semmelwurf auf Amtsperson. Das wird teuer.
- [mg_boss_005] GERHARD (riesig, Paragrafenregen, emotion=neutral): Gurr. Paragraf eins. Die Hausordnung gilt. Paragraf zwei. Sie gilt immer noch.
- [mg_boss_006] GERHARD (riesig, emotion=neutral): Gurr. Ich ersuche Sie, das Kabel loszulassen. Das Kabel ist Eigentum der Holding. Das Kabel hat einen Namen. Er lautet Kabel.
- [mg_boss_007] GERHARD (riesig, emotion=angry): Gurr. Die Mieter der Liegenschaft Kevin-Himmel werden verwarnt. Alle. Gleichzeitig.
- [mg_boss_008] GERHARD (riesig, getroffen, emotion=sad): Gurr. Das war eine Laugensemmel. Das ist unter meiner Würde.
- [mg_boss_009] GERHARD (riesig, emotion=neutral): Gurr. Ihr Widerstand wird zur Kenntnis genommen und abgelegt. Unter W. Wie Widerstand. Oder Wurscht.
- [mg_boss_010] GERHARD (riesig, bei Flauschi-Beleidigung, emotion=angry): Gurr. Der Untermieter möge sich mäßigen.
**Texte – Mimi im Kampf:**
- [mg_boss_011] MIMI (kämpfend, emotion=angry): Semmeln auf den Kopf, Schatzi! Er kann nicht nein sagen zu Semmeln! Er ist eine Taube!
- [mg_boss_012] MIMI (zum Anderen, emotion=happy): Anderer! Du bist so mutig! Ich merk mir deinen Namen! Wie war der nochmal?
- [mg_boss_013] MIMI (Armbrust nachladend, emotion=smug): Ich hab sie mit Mohn geladen. Für den Geschmack.
- [mg_boss_014] MIMI (wenn ein Spieler weggeblasen wird, emotion=panic): Nein! Steh auf! Du hast noch eine Login-Streak!
- [mg_boss_015] MIMI (Phase 3, emotion=happy): Die Kevins sind da! Die Kevins sind auf unserer Seite! Das ist so wholesome! Und so blutig!

---

## Zusätzliche Minigame-Vorschläge (optional, Welle 2+)
- **`schloesser_47`** (Kap. 7, Beat 2): Statt freiem Herumsuchen ein Koop-Puzzle: Ein Spieler hält Mimi im Gespräch (Dialog-Optionen, Mimi muss „glücklich" bleiben), der andere knackt in der Zeit Schlösser (Zahlencodes, die überall in der Wohnung stehen). Wird Mimi misstrauisch, dreht sie sich um.
- **`kuschel_meter`** (Hub, Gooner-Parodie): Beide müssen synchron Emotes auf dem Sofa machen, damit das Kuschel-Meter steigt; bei 100 % kommt eine „Belohnung" aus einer zufälligen dummen Liste (Gerhard im Bademantel liest den Mietvertrag; Mimi zeigt Fotos ihrer Steuererklärung; ein Pfannkuchen sitzt plötzlich zwischen euch).
- **`klo_geheimlevel`** (Hub, Klo 10× spülen): Man wird ins Klo gespült, ein kurzer Kanal-Rutsch-Level mit Herrn Flauschi im Gummiboot, der Wiener Wasserrohre beschimpft.
