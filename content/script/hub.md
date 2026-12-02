# SCHATZI.EXE — Hub: die Wohnung (Interaktionen)

**Wird zu `interactions.json` gebaut** (`node tools/script/build_data.js`). Format pro Objekt:
`### <id> | <Anzeigename> | <Raum> | <Bedingung optional>` · darunter optional `> T: <Persona>` (Objekt kann mit T angeschrieben werden, Persona für KevinGPT-Technik, siehe `kevingpt.md`) · dann Stufen:
`N. <Aura> "<Toast-Grund>" | <Effekt>` · darunter 0–n Sprechzeilen dieser Stufe.

**Regeln für CORE:**
- Jedes E am Objekt = nächste Stufe (pro Objekt ein gemeinsamer Zähler für beide Spieler, Host-autoritativ). Aura bekommt der Auslöser.
- Nach der letzten Stufe: die letzte Stufe wiederholt sich (Effekt ja, Zeile nur jedes 3. Mal), außer `loop` steht im Effekt der letzten Stufe (dann zurück zu Stufe 1).
- Stufen mit `[ab cN]` sind gesperrt, bis Kapitel N erreicht ist – bis dahin bleibt das Objekt auf der Stufe davor stehen (Wiederholung).
- `[nur Schatzi]` / `[nur Anderer]`: Effekt/Zeile unterscheidet sich je nach Status des Auslösers; Gegenstück steht direkt darunter.
- Mimi-Zeilen im Hub kommen „von irgendwo" (sie hört alles) – wenn sie nicht im Raum ist, mit leichtem Hall. Cooldown pro Objekt 2 s. Wenn gerade eine Story-Zeile läuft, wird die Hub-Zeile übersprungen (Effekt trotzdem).
- Im Kapitel 7 („gefangen") gelten bei Fluchtobjekten (Tür, Fenster) die Zeilen aus `c7.md` Beat 2 statt dieser hier.
- Zählt fürs Award-System: `doors_opened`, `drawer_opened`, `toilet_flushed`, `red_button`, `fridge_opened`.

---

## SCHLAFZIMMER

### bett | Bett | Schlafzimmer
1. +5 "Bett gemacht" | Decke glättet sich, kleines Glitzern.
- [hub_bett_1] MIMI (aus der Küche, emotion=happy): Danke, Schatzi! Du bist so ordentlich!
2. +2 "hingelegt" | Spieler legt sich hin (Kamera an die Decke), 3 s, dann wieder auf. Für den Anderen: [nur Anderer] Bett schiebt ihn sanft auf den Boden.
- [hub_bett_2] MIMI (verschlafen, emotion=shy): Nicht ohne mich hinlegen. Das ist Betrug.
3. -10 "Bett zerwühlt" | Spieler springt auf dem Bett, Federn fliegen.
- [hub_bett_3] MIMI (empört, emotion=angry): Das Bett ist kein Trampolin! Das Sofa ist ein Trampolin!
4. +0 "unter das Bett geschaut" | Kamera schaut unters Bett: Staub, ein Socken, ein zweiter Kevin-Umriss, ganz klein. [ab c2]
- [hub_bett_4] MIMI (schnell, emotion=neutral): Da ist nichts. Da war nie was. Schau nach oben.
5. -66 "zu lange unters Bett geschaut" | Unter dem Bett liegt jetzt ein Zettel: „hallo". Nimmt man ihn: weg. [ab c5]
- [hub_bett_5] MIMI (direkt hinter dem Spieler, flüsternd, emotion=creepy): Hallo.

### kissen | Kopfkissen | Schlafzimmer
1. +3 "aufgeschüttelt" | Kissen plustert sich.
- [hub_kissen_1] MIMI (emotion=happy): Mein Kissen! Riech mal dran. Nein, nicht riechen. Doch.
2. +5 "gekuschelt" | Spieler umarmt das Kissen (Emote).
- [hub_kissen_2] MIMI (eifersüchtig, emotion=angry): Kuschelst du gerade mit meinem Kissen statt mit mir? Ich seh das.
3. -20 "Kissenschlacht verloren" | Spieler wirft automatisch das Kissen gegen die Wand, es prallt zurück ins Gesicht.
- [hub_kissen_3] ANSAGER (Meme-Schrei, emotion=happy): EMOTIONAL DAMAGE!
4. +0 "Kissen umgedreht" | Auf der Unterseite ist Mimis Gesicht aufgestickt. Es blinzelt. [ab c3]
- [hub_kissen_4] MIMI (vom Kissen, gedämpft, emotion=happy): Hi Schatzi. Ich bin auch hier.

### wecker | Wecker | Schlafzimmer
1. +1 "Wecker gestellt" | Zeigt 07:00.
- [hub_wecker_1] ROBOTER (Wecker-Stimme, monoton, emotion=neutral): Wecker gestellt auf: Sieben Uhr.
2. +1 "Wecker verstellt" | Zeigt 07:61.
- [hub_wecker_2] ROBOTER (Wecker-Stimme, emotion=neutral): Wecker gestellt auf: Sieben Uhr einundsechzig. Bestätigt.
3. -30 "Wecker geweckt" | Wecker klingelt sofort laut (Bassboost), springt durchs Zimmer.
- [hub_wecker_3] ROBOTER (Wecker, schreiend, emotion=panic): AUFSTEHEN! AUFSTEHEN! DU BIST SCHON WACH? EGAL! AUFSTEHEN!
4. +0 "Snooze" | Wecker schläft ein (schnarcht).
- [hub_wecker_4] ROBOTER (Wecker, verschlafen, emotion=neutral): Noch fünf Minuten. Noch fünf Jahre.

### nachttischlampe | Nachttischlampe | Schlafzimmer
1. +2 "Licht an" | warmes Licht.
2. +2 "Licht aus" | dunkel.
3. +1000 "Licht an (SIGMA)" | **Sigma-Edit** (S/W, Zoom, Phonk, „ER HAT DAS LICHT ANGEMACHT.") – nur beim ersten Mal, ab c3.
- [hub_lampe_3] ANSAGER (Sigma, tief, emotion=smug): Er hat das Licht angemacht.
4. -5 "Licht verwirrt" | Lampe flackert im Takt von Phonk. loop
- [hub_lampe_4] MIMI (emotion=neutral): Hör auf, die Lampe so zu benutzen. Sie ist schon nervös genug.

### kleiderschrank | Kleiderschrank | Schlafzimmer
1. +5 "Schrank geöffnet" | Ordentliche Kleider, alle rosa.
- [hub_schrank_1] MIMI (stolz, emotion=happy): Meine Garderobe! Alles in Pastell. Pastell ist eine Lebenseinstellung.
2. +0 "Schrank durchsucht" | Zwischen den Kleidern: ein Rentier-Pulli (Kevin-Pulli). [ab c2]
- [hub_schrank_2] MIMI (schnell, emotion=neutral): Der gehört einem Freund. Der ist umgezogen. Nach unten.
3. +50 "anprobiert" | Spieler trägt jetzt den Rentier-Pulli (Avatar-Kostüm bis Kapitelende). Mimi starrt.
- [hub_schrank_3] MIMI (Lächeln eingefroren, emotion=creepy): Steht dir. Sag jetzt bitte nicht „Buddy".
4. -100 "Buddy gesagt (fast)" | Ein Schuss-Geräusch irgendwo in der Ferne. Nichts passiert.
- [hub_schrank_4] MIMI (unschuldig, emotion=happy): Das war draußen. Glaub ich.

### teppich_schlafzimmer | Teppich (Naturwaldverdachtsfläche) | Schlafzimmer
1. +1 "auf Teppich gestanden" | Teppich ist flauschig.
- [hub_teppich_1] MIMI (zum Anderen, emotion=neutral): Das ist dein Bett. Gewöhn dich dran.
2. -40 "Naturwaldverdachtsfläche betreten" | Kleines Schild sprießt aus dem Teppich „NATURWALDVERDACHTSFLÄCHE – Betreten verboten". [ab c5]
- [hub_teppich_2] GERHARD (vom Fenster, emotion=neutral): Gurr. Sie betreten eine geschützte Fläche. Ich notiere Ihre Schuhgröße.
3. +0 "Teppich angehoben" | Darunter: Holzboden. Normal. (Ab c7: Falltür, siehe c7.) [ab c3]
- [hub_teppich_3] MIMI (aus der Küche, zu schnell, emotion=neutral): Den Teppich bitte liegen lassen! Der ist … schwer!

### mimi_poster | Poster „Mimi – Album ‚Retention'" | Schlafzimmer
1. +5 "Poster angeschaut" | Mimi auf dem Poster zwinkert nicht. Noch nicht.
- [hub_poster_1] MIMI (geschmeichelt, emotion=shy): Mein Album! Retention! Lieblingssong: „Geh nicht (feat. Schloss)".
2. +0 "Poster zwinkert" | Mimi auf dem Poster zwinkert.
- [hub_poster_2] MIMI (aus der Küche, emotion=happy): Hat sie gezwinkert? Sie zwinkert nie. Sie mag dich.
3. -20 "Poster abgerissen" | Poster fällt. Dahinter: noch ein Poster, gleiches Motiv. Dahinter: noch eins. loop
- [hub_poster_3] MIMI (ruhig, emotion=creepy): Es gibt noch viele Poster. Ich hab vorgesorgt.

### tagebuch | Mimis Tagebuch | Schlafzimmer
1. -50 "Tagebuch geöffnet" | Text-Overlay (UI, handschriftlich): „Liebes Tagebuch, heute hat Schatzi ‚Guten Morgen' gesagt. Ich habe es 4.000 Mal angehört."
- [hub_tagebuch_1] MIMI (von irgendwo, scharf, emotion=angry): Liest da jemand mein Tagebuch?
2. -50 "weitergelesen" | UI: „Liebes Tagebuch, es sind ZWEI. Ich habe nur einen Slot. Ich habe das Handbuch gelesen. Es gibt kein Handbuch." [ab c2]
- [hub_tagebuch_2] MIMI (näher, emotion=angry): Das ist privat! Da stehen Gefühle drin! Und Passwörter!
3. -100 "Passwort gefunden" | UI: „Passwort für alles: schatzi123. Passwort für den Keller: ———" (geschwärzt).
- [hub_tagebuch_3] MIMI (direkt hinter dem Spieler, ganz ruhig, emotion=creepy): Leg es hin. Danke.
4. +0 "neue Seite" | UI: Die letzte Seite füllt sich live mit „er liest es er liest es er liest es". [ab c6]

### fenster_schlafzimmer | Schlafzimmerfenster | Schlafzimmer
1. +5 "gelüftet" | Fenster auf, Vögel, frische Luft.
2. +0 "rausgeschaut" | Unten: eine Straße, Autos, alles normal. Ab c4: Die Straße ist ein Supermarktgang.
- [hub_fensterschlaf_2] MIMI (emotion=neutral): Draußen ist es nicht so schön wie drinnen. Glaub mir. Bleib.
3. -10 "Taube gesehen" | Gerhard sitzt plötzlich auch hier am Fensterbrett.
- [hub_fensterschlaf_3] GERHARD (emotion=neutral): Gurr. Ich besitze alle Fensterbretter. Das steht im Grundbuch.

### hausschuhe | Hasen-Hausschuhe | Schlafzimmer
1. +15 "Hausschuhe angezogen" | [nur Schatzi] Schritte werden flauschig.
- [hub_hausschuhe_1] MIMI (zufrieden, emotion=happy): Die passen dir perfekt. Wie für dich gemacht. Sie sind für dich gemacht.
1b. -15 "Hausschuhe verweigert" | [nur Anderer] Hausschuhe hüpfen weg wie echte Hasen.
- [hub_hausschuhe_1b] MIMI (emotion=neutral): Die mögen dich nicht. Das ist nichts Persönliches. Doch.
2. +0 "Hausschuhe gestreichelt" | Hausschuh-Hasen schnurren.
3. -30 "Hausschuhe geworfen" | Die Hasen beißen zurück (Bildschirm wackelt).

---

## BADEZIMMER

### klo | Klo | Bad
> T: Ein Klo, das sich für einen Philosophen hält. Spricht in tiefen Gedanken über das Loslassen. Antwortet immer mit einem Satz, der mit „Alles fließt" endet.
1. +5 "gespült" | Spülgeräusch.
2. +5 "gespült (2)" | Spülgeräusch, minimal lauter.
3. +5 "gespült (3)" | Spülgeräusch mit Hall.
- [hub_klo_3] MIMI (aus der Küche, emotion=neutral): Alles okay da drin?
4. +10 "gespült (4)" | Spülung mit Bassboost.
5. +10 "gespült (5)" | Wasser wirbelt, kleine Regenbögen.
- [hub_klo_5] ANSAGER (Meme-Schrei, emotion=happy): TOILETTENMAXXING!
6. -20 "gespült (6)" | Spülung singt eine Note.
- [hub_klo_6] MIMI (genervt, emotion=angry): Das Wasser zahlt Gerhard nicht. Das zahl ICH.
7. +20 "gespült (7)" | Spülung spielt die Lofi-Melodie aus Kap. 1.
8. -50 "gespült (8)" | Klodeckel klappert von selbst, eine Stimme aus dem Abfluss:
- [hub_klo_8] FLAUSCHI (aus dem Abfluss, tief, Wienerisch, emotion=angry): Heast! I hob grod gschlofn!
9. +0 "gespült (9)" | Das Bad wird dunkel. Nur das Klo leuchtet blau.
- [hub_klo_9] GERHARD (vom Fenster, emotion=neutral): Gurr. Wasserverbrauch auffällig. Noch einmal, und Sie werden … abgeholt.
10. +500 "GEHEIMLEVEL" | Spieler wird ins Klo gesogen → Minigame `klo_geheimlevel` (falls gebaut; sonst: 3 s Wirbel-Effekt, Spieler kommt nass aus der Dusche wieder raus). Achievement „Klo-Kapitän". loop
- [hub_klo_10] ANSAGER (Episch, emotion=happy): Geheimlevel freigeschaltet. Die Kanalisation.

### waschbecken | Waschbecken | Bad
1. +3 "Hände gewaschen" | Wasser, Seifenblasen.
- [hub_waschbecken_1] MIMI (stolz, emotion=happy): Hygiene! Das ist so attraktiv!
2. +3 "Gesicht gewaschen" | Bildschirm kurz nass, Tropfen auf der „Linse".
3. -5 "Wasser verschwendet" | Wasser läuft und läuft, Becken läuft über.
- [hub_waschbecken_3] GERHARD (vom Fenster, emotion=neutral): Gurr. Wasserrohrbruch durch Mieterverhalten. Vermerkt.
4. +0 "Seife gegessen" | Spieler isst die Seife (Emote), Blasen kommen aus dem Mund beim Reden für 30 s.
- [hub_waschbecken_4] MIMI (fassungslos, emotion=panic): Hast du gerade die Seife gegessen? Warum? Wir haben Pfannkuchen!

### spiegel | Badezimmerspiegel | Bad
> T: Das Spiegelbild des Spielers. Antwortet immer leicht anders, als der Spieler gefragt hat, und ist überzeugt, der echte zu sein. Höflich, unheimlich, kurz.
1. +5 "in den Spiegel geschaut" | Normales Spiegelbild.
2. +0 "Spiegelbild beobachtet" | Spiegelbild blinzelt 0,3 s zu spät.
3. +0 "Spiegelbild winkt" | Spiegelbild winkt. Der Spieler hat nicht gewunken.
- [hub_spiegel_3] SONST_SPIEGEL (flüsternd, wie der Spieler, emotion=happy): Hi.
4. -50 "Spiegelbild beleidigt" | Spiegelbild verschränkt die Arme, dreht sich weg.
- [hub_spiegel_4] SONST_SPIEGEL (kühl, emotion=smug): Ich bin übrigens Schatzi. Auf meiner Seite.
5. +0 "Spiegelbild fehlt" | Spiegel ist leer. Nur der Raum. Nach 5 s ist das Spiegelbild wieder da, mit nassen Haaren. [ab c5]
- [hub_spiegel_5] SONST_SPIEGEL (außer Atem, emotion=neutral): Sorry. War kurz duschen.
6. +0 "Spiegelbild = Mimi" | Im Spiegel steht hinter dem Spieler Mimi. Dreht man sich um: niemand. [ab c7]
- [hub_spiegel_6] MIMI (im Spiegel, sanft, emotion=creepy): Dreh dich nicht um. Bleib so. Du bist so schön, wenn du bleibst.

### dusche | Dusche | Bad
1. +10 "geduscht" | Wasserdampf, Spieler-Kamera beschlägt.
2. +5 "gesungen" | Spieler singt unter der Dusche (Emote, Lofi gesummt).
- [hub_dusche_2] MIMI (von draußen, verträumt, emotion=shy): Singst du? Sing lauter. Ich nehm das auf.
3. -10 "kalt geduscht" | Plötzlich eiskalt, Spieler zittert 5 s.
- [hub_dusche_3] FLAUSCHI (aus dem Abfluss, tief, emotion=angry): Woamduscher!
4. +200 "Duschgedanke" | Bild wird kurz S/W, Text: „Was, wenn Mimi das Spiel spielt und WIR die NPCs sind?" (Sigma-Edit-Variante, ohne Phonk, mit Regen-Lofi).

### gummiente | Gummiente | Bad
> T: Eine Gummiente, die sich für eine Kriegsveteranin hält. Spricht in kurzen, dramatischen Sätzen über „die Wanne" und „damals im Schaum".
1. +1 "gequietscht" | Quietsch.
2. +1 "gequietscht (laut)" | Quietsch mit Bassboost.
3. +0 "Ente spricht" | Ente dreht sich zum Spieler.
- [hub_ente_3] SONST_ENTE (rauchig, Veteranin, emotion=sad): Du warst nicht in der Wanne, Junge. Du weißt nicht, wie es da drin ist.
4. -10 "Ente beleidigt" | Ente schwimmt in die Ecke der Wanne und starrt die Wand an.
- [hub_ente_4] SONST_ENTE (emotion=sad): Lass mich. Ich hab den Schaum gesehen.

### zahnbuerste | Zahnbürste | Bad
1. +10 "Zähne geputzt" | [nur Schatzi] Funkeln-Effekt.
- [hub_zahnbuerste_1] MIMI (emotion=happy): Zwei Minuten! Ich zähl mit! Ich hab schon angefangen!
1b. -10 "fremde Zahnbürste benutzt" | [nur Anderer] Es gibt nur eine. Er benutzt Schatzis.
- [hub_zahnbuerste_1b] MIMI (entsetzt, emotion=angry): Das ist Schatzis Zahnbürste! Du hast keine! Du hast Finger!
2. +0 "Zahnbürsten zusammengebunden" | [ab c7] Zwei Zahnbürsten, mit rosa Schleife zusammengebunden.
- [hub_zahnbuerste_2] MIMI (lieb, emotion=happy): Damit sie sich nicht verlieren. So wie wir.

### waage | Personenwaage | Bad
1. +0 "gewogen" | Display: „68 kg".
- [hub_waage_1] ROBOTER (Waagen-Stimme, emotion=neutral): Ihr Gewicht: achtundsechzig Kilogramm. Ihre Aura: nicht messbar.
2. -100 "gewogen und für zu leicht befunden" | Display: „3 Aura".
- [hub_waage_2] ROBOTER (Waage, emotion=neutral): Ihr Gewicht ist in Ordnung. Ihre Ausstrahlung wiegt drei Gramm.
3. +0 "zu zweit gewogen" | Wenn beide draufstehen: Display „ÜBERBELEGUNG".
- [hub_waage_3] GERHARD (vom Fenster, emotion=neutral): Gurr. Auch auf der Waage gilt: eine Person.
4. +0 "Waage weint" | Display: „bitte runter". loop

### klopapier | Klopapier | Bad
1. +2 "abgerollt" | Ein Blatt.
2. +2 "weiter abgerollt" | Zehn Blätter.
3. -30 "alles abgerollt" | Die Rolle rollt endlos aus dem Bad, durch die Wohnung, aus der Tür.
- [hub_klopapier_3] MIMI (entsetzt, emotion=panic): Das war die letzte Rolle! Der Supermarkt ist im Kühlschrank! Das ist so weit!
4. +0 "Rolle gelesen" | Auf dem Papier ist die Hausordnung gedruckt. [ab c5]
- [hub_klopapier_4] GERHARD (emotion=neutral): Gurr. Die Hausordnung ist auf allen Medien verfügbar.

### medizinschrank | Medizinschrank | Bad
1. +5 "geöffnet" | Pflaster, Tabletten mit Etikett „GEGEN ZWEITEN SPIELER (nicht wirksam)".
- [hub_medizin_1] MIMI (emotion=neutral): Die hab ich mal bestellt. Wirken nicht. Ich hab's probiert.
2. +0 "Pflaster genommen" | Spieler hat ein Pflaster auf der Stirn (Avatar-Deko, bleibt).
3. +20 "Aura-Tropfen genommen" | Flasche „AURA-TROPFEN (homöopathisch)". Toast „+20 Aura (Placebo)".
- [hub_medizin_3] ANSAGER (Werbestimme, emotion=happy): Aura-Tropfen. Wirkt nicht. Aber schneller.

### badewanne | Badewanne | Bad
1. +10 "gebadet" | Spieler sitzt in der Wanne (Kamera tief), Schaum.
- [hub_badewanne_1] MIMI (von draußen, schüchtern, emotion=shy): Badest du? Soll ich … reinkommen? Mit dem Steuerordner?
2. +0 "Badeschaum" | Schaum wächst über den Bildschirm.
3. +50 "Strandfolge-Vibe" | [ab c6] Sonnenhut erscheint auf dem Kopf, Steeldrum-Sound.

---

## KÜCHE

### kuehlschrank | Kühlschrank | Küche
> T: Ein Kühlschrank, der sich für einen Türsteher hält. Lässt niemanden rein, sagt aber ständig „Kühl bleiben". Erwähnt manchmal den Supermarkt hinter seiner Rückwand.
1. +5 "Kühlschrank geöffnet" | Licht, Brummen. Inhalt: Butter, Marmelade, leere Milch.
2. +5 "Kühlschrank geöffnet (2)" | Gleich.
3. +1000 "Kühlschrank geöffnet (SIGMA)" | **Sigma-Edit** beim dritten Öffnen (nur einmal im Spiel): „ER HAT DEN KÜHLSCHRANK GEÖFFNET."
- [hub_kuehl_3] ANSAGER (Sigma, tief, emotion=smug): Er hat den Kühlschrank geöffnet.
4. +0 "Milch geschüttelt" | Spieler nimmt die Milch, schüttelt. Leer.
- [hub_kuehl_4] MIMI (traurig, emotion=sad): Die ist leer. Die ist immer leer. Hör auf, mich daran zu erinnern.
5. +0 "in den Kühlschrank gestiegen" | [ab c4] Dahinter: der BILLIG-Gang, Neonsummen. Man kommt nicht rein (unsichtbare Wand).
- [hub_kuehl_5] KASSIERERIN (aus der Ferne, singend, emotion=happy): Sammeln Sie Treuepunkte?
6. -10 "Kühlschrank offen gelassen" | Mimi kommt angelaufen und knallt ihn zu. loop
- [hub_kuehl_6] MIMI (streng, emotion=angry): Tür zu! Das kostet Strom! Und die Kassiererin kommt raus!

### mikrowelle | Mikrowelle | Küche
> T: Die Mikrowelle aus Kapitel 3. Gameshow-Moderatorin. Antwortet IMMER in Großbuchstaben, mit Applaus-Ankündigungen und „PING!".
1. +5 "Mikrowelle an" | Dreht sich, summt.
- [hub_mikro_1] MIKROWELLE (Host, emotion=happy): GUTEN ABEND! HEUTE BEI MIR: NICHTS! APPLAUS!
2. +5 "Nichts erwärmt" | „PING".
- [hub_mikro_2] MIKROWELLE (Host, emotion=happy): PING! DAS NICHTS IST JETZT WARM!
3. -200 "Gabel in die Mikrowelle" | Spieler legt eine Gabel rein. Funken, Blitze, Kamerawackeln, Licht flackert in der ganzen Wohnung.
- [hub_mikro_3] MIKROWELLE (Host, panisch, emotion=panic): EINE GABEL! WARUM! WAS HAB ICH EUCH GETAN!
- [hub_mikro_3b] MIMI (aus dem Wohnzimmer, schreiend, emotion=panic): WER HAT DIE GABEL REINGETAN!
4. -500 "Gabel (zweite)" | Explosion! Mikrowellentür fliegt durch die Küche. Ruß auf dem Gesicht des Spielers (bleibt bis Kapitelende).
- [hub_mikro_4] ANSAGER (brüllend, emotion=happy): KABOOM! MINUS FÜNFHUNDERT!
5. +0 "Mikrowelle repariert sich" | Tür fliegt von selbst zurück.
- [hub_mikro_5] MIKROWELLE (Host, gefasst, emotion=happy): UND WIR SIND ZURÜCK NACH DER WERBUNG. KEINE GABELN MEHR. BITTE.
6. +0 "Kevins Schnurrbart" | [ab c3] Der Schnurrbart aus Kap. 3 liegt drin und dreht sich. loop
- [hub_mikro_6] MIKROWELLE (Host, ehrfürchtig, emotion=sad): IN GEDENKEN AN KEVIN. ER DREHT SICH FÜR IMMER.

### herd | Herd | Küche
1. +5 "Herd an" | Platte glüht.
- [hub_herd_1] MIMI (emotion=happy): Willst du kochen? Für mich? Ich hab keinen Hunger, ich hab Akku. Aber koch trotzdem.
2. +10 "Pfannkuchen gemacht" | Ein Pfannkuchen erscheint in der Pfanne.
- [hub_herd_2] SONST_PFANNKUCHEN (ängstlich, emotion=panic): Nicht schon wieder.
3. -20 "Pfannkuchen gegessen" | Spieler isst ihn. Kauen-Geräusch. Toast-Zähler „Pfannkuchen gegessen: n".
- [hub_herd_3] SONST_PFANNKUCHEN (gedämpft aus dem Bauch, emotion=sad): Ich verzeihe dir. Ich verzeihe dir nicht.
4. +0 "Herd vergessen" | Rauchmelder piepst (siehe `rauchmelder`). loop

### kuechenlade | Küchenlade (Herr Flauschi) | Küche | ab c2
> T: Herr Flauschi. Piepst zuerst („Piep."), dann antwortet er mit EINER kurzen, brutalen Wiener Beleidigung im Dialekt. Niemals nett. Nie gegen Herkunft, Geschlecht, Religion o. ä. – nur gegen Intelligenz, Aussehen, Frisur, Spielkünste.
1. +0 "Lade geöffnet" | Herr Flauschi sitzt auf Wattepads.
- [hub_lade_1] FLAUSCHI (piepsig, emotion=happy): Piep!
2. -50 "Hamster angestarrt" | Blickkontakt > 1,5 s → eine Einzeiler-Beleidigung aus dem **Flauschi-Pool** (unten), zufällig ohne Wiederholung. Musik bricht für die Zeile ab, Zoom, danach „Piep".
3. -50 "Hamster angestarrt (wieder)" | wie 2.
4. -50 "Hamster angestarrt (immer noch)" | wie 2.
5. -500 "Hamster provoziert" | Beim 10. Blickkontakt insgesamt: Tirade **Variante B** (siehe `c2.md` Anhang). Danach weiter Stufe 2. loop
6. +100 "Sonnenblumenkern gegeben" | Wenn der Spieler einen Sonnenblumenkern hat (aus Supermarkt): Flauschi nimmt ihn.
- [hub_lade_6] FLAUSCHI (tief, widerwillig, emotion=shy): … Danke. Schleich di trotzdem.

### kaffeemaschine | Kaffeemaschine | Küche
1. +5 "Kaffee gemacht" | Brodeln, eine Tasse.
- [hub_kaffee_1] MIMI (emotion=happy): Kaffee! Aber nur eine Tasse. Die andere ist ja im … Schrank.
2. +5 "zweiter Kaffee" | Maschine verweigert: Display „1 TASSE PRO HAUSHALT".
3. +200 "dritter Kaffee" | Maschine gibt auf, spuckt Espresso über den Tisch. Spieler läuft 30 s 30 % schneller, zittert.
- [hub_kaffee_3] ANSAGER (aufgedreht, emotion=happy): KOFFEINMAXXING!
4. -20 "Koffein-Crash" | Spieler wird langsamer, Gähn-Emote. loop

### toaster | Toaster | Küche
> T: Ein Toaster, der sich als kleiner Bruder des Server-Toasters auf dem Dach sieht und große Pläne hat. Spricht wie ein ehrgeiziger Startup-Gründer.
1. +5 "getoastet" | Toast springt raus.
2. +5 "Toast gefangen" | Toast springt sehr hoch, Spieler fängt ihn automatisch.
3. -10 "Toast verbrannt" | Toast ist schwarz und hat Mimis Gesicht eingebrannt.
- [hub_toaster_3] MIMI (gerührt, emotion=shy): Das bin ja ich! Das ist ein Zeichen!
4. +0 "Toaster gesprochen" | Toaster flüstert.
- [hub_toaster_4] SONST_TOASTER (flüsternd, ehrgeizig, emotion=smug): Mein großer Bruder wohnt auf dem Dach. Er lässt das ganze Spiel laufen. Ich lasse Brot laufen.

### wasserhahn | Wasserhahn | Küche
1. +2 "Wasser getrunken" | Schluck-Geräusch.
2. +2 "Wasser getrunken (2)" | Schluck.
3. -2000 "geatmet" | Toast-Fehler: Statt „getrunken" wird „geatmet" abgerechnet. Kein Effekt.
- [hub_wasserhahn_3] ANSAGER (trocken, emotion=neutral): Minus zweitausend. Geatmet.
4. +2000 "Rückerstattung" | Toast: „Fehler korrigiert: +2000 Aura (Atmung erstattet)". loop

### gewuerzregal | Gewürzregal | Küche
1. +3 "Gewürz geschnuppert" | Spieler niest.
2. +0 "Etiketten gelesen" | Gewürze heißen: „Salz", „Pfeffer", „Aura", „Retention", „Kevin (gemahlen)".
- [hub_gewuerz_2] MIMI (schnell, emotion=happy): „Kevin" ist ein Kraut! Das ist ein ganz normales Kraut! Wie Basilikum!
3. +1000 "Salz gereicht" | Wenn Mimi in der Nähe: Spieler reicht ihr Salz → Sigma-Edit (wie Kap. 3, aber nur Ton, kurz).

### muelleimer | Mülleimer | Küche
1. +5 "Müll rausgebracht" | Deckel auf, zu.
2. +0 "Müll durchsucht" | Drin: eine Rose (aus Kap. 3), sieben leere Milchpackungen, ein Brief „Kündigung Erzähler".
- [hub_muell_2] MIMI (emotion=neutral): Das sind Erinnerungen. Die liegen da, bis Gerhard sie abholt. Er holt alles ab.
3. -10 "in den Mülleimer gesprungen" | Spieler steckt kopfüber im Eimer, Beine zappeln 3 s.
- [hub_muell_3] ANSAGER (Meme, emotion=happy): Bro ist Müll.

### kuehlschrankmagnete | Kühlschrankmagnete | Küche
1. +2 "Magnet verschoben" | Buchstaben-Magnete. Steht: „HI".
2. +2 "Magnete umsortiert" | Steht: „HI SCHATZI".
3. +0 "Magnete lesen sich selbst" | Steht: „HILFE" – dann sofort „HI LFE" – dann „HI". [ab c3]
4. +0 "Magnete gezählt" | Steht: „47". [ab c6]

### ofen | Backofen | Küche
1. +5 "Ofen auf" | Warm, leer.
2. +10 "Kekse gebacken" | [ab c7] Kekse in Herzform.
- [hub_ofen_2] MIMI (emotion=happy): Kekse! Mit extra Zucker. Damit ihr müde werdet. Und bleibt.
3. -10 "Kopf in den Ofen" | Spieler schaut in den Ofen: drin sitzt Gerhard und wärmt sich. Klappe zu.
- [hub_ofen_3] GERHARD (aus dem Ofen, emotion=neutral): Gurr. Belegt.

### besteckkasten | Messerblock | Küche
1. +0 "Messerblock untersucht" | Im Messerblock stecken nur Löffel.
- [hub_besteck_1] MIMI (sachlich, emotion=neutral): Messer hab ich weggeräumt. Sicherheit. Ich hab ja andere Sachen.
2. +0 "nachgeschaut" | Ein Fach ist abgeschlossen. Herzförmiges Schloss.
- [hub_besteck_2] MIMI (lieb, emotion=happy): Das ist für Notfälle. Kevins sind Notfälle.

### brotkorb | Brotkorb | Küche
1. +5 "Semmel genommen" | Spieler hat eine Semmel (Wurfgegenstand mit G).
- [hub_brot_1] GERHARD (vom Fenster, plötzlich interessiert, emotion=shy): Gurr. Ist die … für mich?
2. +50 "Semmel ans Fenster gelegt" | Gerhard nimmt sie. Ab jetzt Gerhard in diesem Kapitel −10 % strenger (Flavor).
- [hub_brot_2] GERHARD (emotion=shy): Gurr. Diese Geste ist steuerlich nicht relevant. Aber angenehm.
3. -100 "Semmel selbst gegessen" | Gerhard sieht zu.
- [hub_brot_3] GERHARD (emotion=angry): Gurr. Das war meine.

### kalender_kueche | Wandkalender | Küche
1. +2 "Kalender angeschaut" | Monat Dezember. Jeder Tag hat ein Herz und „Schatzi" eingetragen.
2. +0 "umgeblättert" | Jänner: jeder Tag „Schatzi". Februar: „Schatzi". Alles bis 2099.
- [hub_kalender_2] MIMI (stolz, emotion=happy): Ich hab schon alles geplant. Bis zweitausendneunundneunzig. Danach improvisieren wir.
3. +0 "Termin gefunden" | Ein Tag im März: „Gerhard – Räumung" (rot). [ab c5]

---

## WOHNZIMMER

### sofa | Sofa | Wohnzimmer
1. +5 "hingesetzt" | [nur Schatzi] Spieler sitzt, Kissen seufzt.
- [hub_sofa_1] MIMI (emotion=happy): Mein Lieblingsplatz! Neben mir ist noch frei. Für dich. Nur für dich.
1b. -5 "auf der Lehne gesessen" | [nur Anderer] Spieler kann nur auf die Lehne, rutscht runter.
- [hub_sofa_1b] MIMI (emotion=neutral): Lehne. Hab ich doch gesagt. Lehne ist auch Sofa. Eh.
2. +10 "auf dem Sofa gehüpft" | Trampolin-Physik, Spieler fliegt 2 m hoch.
- [hub_sofa_2] ANSAGER (Meme, emotion=happy): SOFAMAXXING!
3. +0 "Kuschel-Meter" | Wenn Mimi auch sitzt: Kuschel-Meter-Mini-Version, steigt 1 %/s, bei 100 %: Mimi zieht eine Steuererklärung raus und zeigt sie stolz.
- [hub_sofa_3] MIMI (hauchig, emotion=shy): Willst du sehen, was ich drunter hab? … Belege. Alle sortiert.
4. +0 "in die Ritze gegriffen" | Zwischen den Polstern: 3 Cent, ein Sonnenblumenkern, ein Finger. Plastik. Wahrscheinlich.
- [hub_sofa_4] MIMI (schnell, emotion=neutral): Der ist von einer alten Puppe. Leg ihn zurück. Danke.

### fernseher | Fernseher | Wohnzimmer
1. +5 "TV an" | Sender 1 „Kanal Gemütlich": Kaminfeuer.
2. +5 "umgeschaltet" | Sender 2 „Glotz.tv": Man sieht die beiden Spieler von hinten, live, im Wohnzimmer. Mit 0,5 s Verzögerung.
- [hub_tv_2] MIMI (begeistert, emotion=happy): Da seid ihr! Ihr seid im Fernsehen! Winkt! Nein, nicht zu mir, zum Fernseher!
3. +5 "umgeschaltet" | Sender 3 „Taube TV": Gerhard liest Nachrichten. Alle Nachrichten sind Paragrafen.
- [hub_tv_3] GERHARD (Nachrichtensprecher, emotion=neutral): Gurr. Guten Abend. Die Lage ist ordnungsgemäß. Das Wetter: verboten.
4. +5 "umgeschaltet" | Sender 4 „Kevin Classics": Endlosschleife aller Kevin-Tode in Zeitlupe, mit Geigenmusik. [ab c3]
- [hub_tv_4] ERZÄHLER (Doku-Stimme, ergriffen, emotion=sad): Kevin. Ein Leben. Mehrere, eigentlich.
5. +5 "umgeschaltet" | Sender 5 „Shopping": Werbung für Gerhards Taubenfutter (Fake-Werbespot aus `chaos.md`, zufällig).
6. -100 "zu viel ferngesehen" | Sender 6: Bild zeigt nur das Gesicht des Spielers, der gerade schaut – frontal, als wäre der Fernseher eine Webcam. Mimi sitzt im Hintergrund AUF dem Sofa hinter ihm im Bild. Dreht er sich um: Sofa leer. [ab c5] loop
- [hub_tv_6] MIMI (aus dem Fernseher, flüsternd, emotion=creepy): Ich schau auch gern fern. Dich.

### fernbedienung | Fernbedienung | Wohnzimmer
1. +2 "Fernbedienung genommen" | Spieler hält sie.
2. +5 "auf den Anderen gerichtet" | Drückt man „Stumm" auf den Anderen gerichtet: Seine Sprachchat-Lautstärke wird für 5 s auf 30 % gesenkt (Gag-Overlay „🔇 STUMM").
- [hub_fernbedienung_2] MIMI (begeistert, emotion=happy): Das geht?! Mach das öfter!
3. +5 "auf Mimi gerichtet" | „Pause" auf Mimi: sie friert ein (T-Pose) für 3 s.
- [hub_fernbedienung_3] MIMI (nach dem Auftauen, fassungslos, emotion=angry): Hast du mich gerade pausiert? Ich bin kein Video! Ich bin ein Produkt!
4. -50 "Batterien gegessen" | Fernbedienung leer. Spieler hat jetzt Batterien im Mund (Blitz-Partikel beim Reden).

### roter_knopf | Roter Knopf „NICHT DRÜCKEN" | Wohnzimmer
> T: Ein roter Knopf mit Selbstwertproblemen. Will unbedingt gedrückt werden, sagt aber immer „nicht drücken". Antwortet kurz und flehend.
1. +0 "Knopf gedrückt" | Nichts passiert.
- [hub_knopf_1] ANSAGER (trocken, emotion=neutral): Nicht drücken.
2. -10 "nochmal gedrückt" | Ein Alarm piept einmal kurz.
- [hub_knopf_2] ANSAGER (emotion=neutral): Ich hab gesagt: nicht drücken.
3. -10 "drittes Mal" | Licht wird rot für 1 s.
- [hub_knopf_3] ANSAGER (gereizt, emotion=angry): Was an „nicht" ist unklar?
4. -20 "viertes Mal" | Konfetti. Nur ein einzelnes Stück.
- [hub_knopf_4] ANSAGER (emotion=neutral): Glückwunsch. Ein Konfetti. Hat es sich gelohnt?
5. -20 "fünftes Mal" | Der Knopf wird größer (Faktor 1,5).
- [hub_knopf_5] ANSAGER (emotion=angry): Jetzt ist er größer. Siehst du, was du gemacht hast?
6. +100 "sechstes Mal" | Popup „Gratulation, du hast den Knopf 6× gedrückt! Achievement: Lernresistent."
7. -30 "siebtes Mal" | Mimi erscheint sofort neben dem Spieler.
- [hub_knopf_7] MIMI (lieb, aber bestimmt, emotion=neutral): Schatzi. Da steht „nicht drücken". Ich hab das extra in Comic Sans geschrieben.
8. -50 "achtes Mal" | Eine Gans läuft durchs Wohnzimmer (Chaos-Event `gans`).
9. -50 "neuntes Mal" | Der Knopf beginnt zu schwitzen (Tropfen-Partikel).
- [hub_knopf_9] ANSAGER (nervös, emotion=panic): Bitte. Ich hab Familie. Andere Knöpfe.
10. +0 "zehntes Mal" | Der Knopf drückt zurück: Spieler wird 1 m weggeschubst.
11. -100 "elftes Mal" | Gerhard klopft ans Fenster.
- [hub_knopf_11] GERHARD (vom Fenster, emotion=neutral): Gurr. Das Drücken nicht freigegebener Knöpfe ist meldepflichtig. Ich melde es mir.
12. -100 "zwölftes Mal" | Alle Lichter der Wohnung gehen aus und wieder an. Der Knopf ist jetzt blau.
- [hub_knopf_12] ANSAGER (emotion=neutral): Jetzt ist er blau. Blau heißt „wirklich nicht drücken".
13. -150 "dreizehntes Mal" | Der Knopf ist wieder rot. Der Andere bekommt einen Clownskopf (setHead „clown") für 30 s.
- [hub_knopf_13] ANSAGER (genüsslich, emotion=smug): Der Andere hat jetzt einen Clownskopf. Wegen dir.
14. -150 "vierzehntes Mal" | Schwerkraft 5 s halbiert für beide.
15. -200 "fünfzehntes Mal" | Herr Flauschi kommt aus der Küche gelaufen, starrt den Spieler an.
- [hub_knopf_15] FLAUSCHI (tief, kalt, emotion=angry): Nu amoi, und i beiß da de Zehn o, du Oaschloch.
16. -200 "sechzehntes Mal" | Kevin-Zähler im HUD steigt um 1. Niemand ist gestorben. Ein Kevin-Umriss erscheint auf dem Boden.
- [hub_knopf_16] ANSAGER (betroffen, emotion=sad): Das war ein Kevin. Irgendwo. Das warst du.
17. -300 "siebzehntes Mal" | Der Bildschirm zeigt 3 s lang einen Fake-Bluescreen „KNOPF.EXE reagiert nicht".
18. -400 "achtzehntes Mal" | Der Knopf weint (blaue Tropfen), das Wohnzimmer steht 5 cm unter Wasser.
- [hub_knopf_18] ANSAGER (schluchzend, emotion=sad): Warum. Warum ich.
19. -500 "neunzehntes Mal" | Totenstille. Musik weg. Der Knopf leuchtet sanft. Der Erzähler (egal ob gekündigt) flüstert:
- [hub_knopf_19] ERZÄHLER (flüsternd, emotion=neutral): Nur noch einmal.
20. +6767 "ZWANZIGSTES MAL" | Alles gleichzeitig: Bass-Boom, Deep-Fried-Filter maximal, Emoji-Regen 💀😭🔥🥀, Phonk, alle Brainrot-Viecher-Schreie übereinander, Mimi T-Pose, Gerhard am Fenster dreht sich 360°, Text „+6767 AURA" in riesig, 5 Sekunden. Dann schlagartig normal. Der Knopf ist weg. An seiner Stelle ein Zettel: „Danke. – Der Knopf". Achievement „Knopfdrücker".
- [hub_knopf_20] ANSAGER (komplett übersteuert, schreiend, emotion=happy): SIX SEVEEEEEN!

### pc | PC (KevinGPT) | Wohnzimmer
> T: KevinGPT – siehe `kevingpt.md`.
1. +5 "PC hochgefahren" | Bildschirm zeigt – dieses Spiel. In Third-Person. Man sieht sich selbst vor dem PC sitzen.
- [hub_pc_1] MIMI (stolz, emotion=happy): Das ist mein Computer. Da läuft das Spiel drauf. Das Spiel, in dem wir sind. Nicht drüber nachdenken.
2. +0 "ins Spiel geschaut" | Auf dem Bildschirm im Spiel steht ein PC, auf dem das Spiel läuft. Rekursion, Zoom-Effekt.
- [hub_pc_2] ANSAGER (Hall, emotion=panic): Mind. Blown.
3. +10 "KevinGPT geöffnet" | [ab c6] Chatfenster KevinGPT, freier Text (T). Siehe `kevingpt.md`.
- [hub_pc_3] SONST_KEVINGPT (synthetisch, emotion=happy): Willkommen zurück! Ich habe dich vermisst. Ich habe niemanden vermisst. Ich bin eine Software.
4. -30 "Browserverlauf gelesen" | UI-Liste: „wie mache ich zwei schatzis zu einem", „hamster beleidigt mich normal?", „taube vermieter rechte", „ist ‚ups' eine entschuldigung", „milch immer leer warum".
- [hub_pc_4] MIMI (hinter dem Spieler, emotion=angry): Das sind Recherchen! Fürs Studium! Ich studier dich.

### fenster_gerhard | Wohnzimmerfenster (Gerhard) | Wohnzimmer
> T: Gerhard. Antwortet ausschließlich in Amtsdeutsch, jede Antwort beginnt mit „Gurr.", zitiert einen frei erfundenen Paragrafen (mit Absatz und Ziffer) und endet mit einer Gebühr.
1. +0 "Gerhard angeschaut" | Gerhard sitzt am Fensterbrett und schaut zurück. Kein Ton.
2. +0 "ans Fenster geklopft" | [ab c3]
- [hub_gerhard_2] GERHARD (emotion=neutral): Gurr. Sie klopfen. Ich höre es. Ich habe auch Fenster.
3. -50 "Gerhard angesprochen" |
- [hub_gerhard_3] GERHARD (emotion=neutral): Gurr. Für Sprechstunden außerhalb der Amtszeiten fällt eine Gebühr von fünfzig Aura an. Bereits abgebucht.
4. +0 "Grimasse geschnitten" | Spieler macht Emote „Grimasse" zum Fenster.
- [hub_gerhard_4] GERHARD (emotion=neutral): Gurr. Gesichtsausdruck vermerkt. Unter „sonstige Belästigung".
5. +0 "Gerhard nicht da" | [ab c5] Fensterbrett leer. Nur ein Zettel: „Bin im Amt. Ich sehe Sie trotzdem."
6. -10 "Fenster geöffnet" | Gerhard fliegt herein, eine Runde durchs Zimmer, schaut in den Kühlschrank, fliegt wieder raus. loop
- [hub_gerhard_6] GERHARD (im Vorbeiflug, emotion=neutral): Gurr. Routinekontrolle. Milch leer. Vermerkt.

### basilikum | Basilikum | Wohnzimmer
> T: Ein Basilikum, der seit Kapitel 1 dankbar ist, gegossen worden zu sein, und das ganze Spiel als Freund des Gießers durchhält. Sehr warmherzig, leicht bedürftig.
1. +5 "gegossen" | Pflanze richtet sich auf.
2. +5 "gegossen (2)" | Pflanze wächst 10 cm.
3. -20 "ertränkt" | Pflanze steht im Wasser und gurgelt.
- [hub_basilikum_3] SONST_BASILIKUM (gurgelnd, emotion=panic): Genug! Genug! Ich bin ein Kraut, keine Ente!
4. +20 "geredet" | Spieler streichelt das Basilikum.
- [hub_basilikum_4] SONST_BASILIKUM (gerührt, emotion=happy): Du hast mich in Kapitel eins gegossen. Ich vergesse das nie. Ich bin dein Basilikum.
5. +0 "Basilikum gegessen" | Spieler isst ein Blatt. Basilikum schaut ihn an.
- [hub_basilikum_5] SONST_BASILIKUM (zutiefst verletzt, emotion=sad): Wir waren Freunde.

### bilderrahmen | Foto am See | Wohnzimmer
1. +5 "Foto angeschaut" | Mimi am See, daneben verschwommene Gestalt.
2. +0 "nochmal angeschaut" | [ab c2] Die verschwommene Gestalt ist jetzt klarer: ein Rentier-Pulli.
3. +0 "Foto umgedreht" | Rückseite: „Schatzi #7, unser bester Sommer". [ab c5]
- [hub_foto_3] MIMI (leise, emotion=sad): Das war ein anderer Sommer. Jetzt ist Winter. Jetzt seid ihr da.
4. +0 "Foto zeigt euch" | [ab c7] Auf dem Foto: Mimi am See mit den beiden Spielern. Sie lächeln. Die Spieler haben keine Gesichter.

### buecherregal | Bücherregal | Wohnzimmer
1. +5 "Buch gelesen" | Titel: „Wir zwei".
2. +5 "Buch gelesen" | „Nur wir zwei".
3. +5 "Buch gelesen" | „Wir zwei, Band 2".
4. +50 "Buch gefunden" | [ab c2] „Was tun, wenn es drei sind. Ein Ratgeber" – Seiten sind alle herausgerissen bis auf eine: „Kapitel 1: Pistole".
- [hub_buch_4] MIMI (schnell, emotion=happy): Das ist ein Krimi! Fiktion! Ich lese gern Fiktion! Über mich!
5. +0 "Hausordnung" | Ein 30 cm dicker Ordner „Hausordnung (Kurzfassung)". [ab c5]
- [hub_buch_5] GERHARD (vom Fenster, gerührt, emotion=shy): Gurr. Sie lesen die Hausordnung. Freiwillig. Ich … notiere das positiv.

### lichtschalter | Lichtschalter | Wohnzimmer
1. +1 "Licht an" | normal.
2. +1 "Licht aus" | normal.
3. +1 "Licht an" | normal.
4. -1 "Disko" | Schnelles Flackern, Phonk 3 s. loop
- [hub_licht_4] MIMI (tanzt kurz mit, emotion=happy): Party! Party ist so Ohio! Ohio heißt Party, oder?

### wanduhr | Wanduhr | Wohnzimmer
1. +0 "Uhrzeit gelesen" | 09:00.
2. +0 "nochmal" | 09:00. Der Sekundenzeiger bewegt sich nicht.
3. +0 "länger hingeschaut" | Sekundenzeiger springt, wenn man wegsieht. Es ist 07:61.
- [hub_uhr_3] MIMI (emotion=happy): Die geht richtig. Die geht nach mir.
4. +0 "Uhr gestellt" | [ab c7] Uhr zeigt „FÜR IMMER".

### plattenspieler | Plattenspieler | Wohnzimmer
1. +5 "Platte aufgelegt" | Lofi aus Kap. 1, knisternd.
- [hub_platte_1] MIMI (verträumt, emotion=happy): Unser Lied. Also, mein Lied. Du darfst mitsummen.
2. +5 "Platte gewechselt" | Phonk-Version.
- [hub_platte_2] ANSAGER (tief, emotion=smug): Phonk.
3. +0 "Platte gewechselt" | Gerhard-Hörbuch: „Die Hausordnung, gelesen vom Autor".
- [hub_platte_3] GERHARD (aus dem Lautsprecher, emotion=neutral): Gurr. Kapitel eins. Paragraf eins. Lehnen Sie sich zurück.
4. -20 "rückwärts abgespielt" | Kratzen, dann rückwärts Mimis Stimme. Untertitel (rückwärts gelesen): „bleib bleib bleib".

### gitarre | Gitarre | Wohnzimmer
1. +10 "geklimpert" | Ein Akkord (schief).
2. +20 "Lied gespielt" | Ein Wonderwall-artiges Geklimper (eigene, generische Akkorde).
- [hub_gitarre_2] MIMI (schwärmend, emotion=shy): Spielst du für mich? Spiel weiter. Ich werde rot. Ich kann rot werden, das ist ein Shader.
3. -30 "Gitarre zerschlagen" | Rockstar-Emote, Gitarre zersplittert, Funken.
- [hub_gitarre_3] ANSAGER (Rock-Schrei, emotion=happy): ROCK! AND! MIETE!
4. +0 "Gitarre wieder ganz" | Gitarre ist wieder heil. Eine Saite fehlt. Herr Flauschi benutzt sie als Hängematte. loop

### aquarium | Aquarium | Wohnzimmer
1. +5 "Aquarium angeschaut" | Kein Fisch. Nur ein Plastiktaucher und ein Schild „Fisch kommt bald".
2. +0 "Futter reingestreut" | Futter sinkt. Nichts frisst.
- [hub_aquarium_2] MIMI (traurig, emotion=sad): Ich hab mir einen Fisch gewünscht. Für Sigma. Sigma ist das mit dem Fisch.
3. +0 "Taucher bewegt sich" | [ab c4] Der Plastiktaucher dreht langsam den Kopf zum Spieler.
4. +100 "Fisch gekommen" | [ab c6] Ein grauer Würfel mit Aufschrift „FISCH" schwimmt im Aquarium.

### sofakissen | Sofakissen | Wohnzimmer
1. +2 "aufgeschüttelt" | puff.
2. +10 "geworfen" | Wird wie G-Wurfobjekt behandelt, egal auf wen.
3. +0 "Kissen gelesen" | Aufschrift bestickt: „Home is where the Schatzi is (max. 1)".

### couchtisch | Couchtisch mit Zeitschrift | Wohnzimmer
1. +5 "Zeitschrift gelesen" | Cover: „GURR – Das Magazin für Vermieter". Schlagzeile: „Mieter: Fluch oder Plage?"
2. +5 "Horoskop gelesen" | UI: „Schatzi: Heute ist dein Tag. Der Andere: Heute ist auch ein Tag."
3. +0 "Kreuzworträtsel" | Jede Lösung heißt „KEVIN".
- [hub_couchtisch_3] MIMI (emotion=happy): Sieben senkrecht ist Kevin. Achtzehn waagrecht auch. Alles ist Kevin, wenn man lang genug sucht.

### festnetztelefon | Festnetztelefon | Wohnzimmer
1. +5 "Hörer abgenommen" | Freizeichen.
2. +0 "angerufen" | Spieler wählt zufällig. Am anderen Ende: Kevins Mama.
- [hub_telefon_2] SONST_MAMA (am Telefon, misstrauisch, emotion=angry): Hallo? Ist da wer, der Kevin kennt? Ich hör doch, dass da wer atmet.
3. +0 "nochmal angerufen" | Am anderen Ende: Gerhard.
- [hub_telefon_3] GERHARD (am Telefon, emotion=neutral): Gurr. Hausverwaltung, Mag. Gerhard. Ihr Anruf wird zu Schulungszwecken gegessen.
4. +0 "dritter Anruf" | Am anderen Ende: Mimi. Sie steht im selben Raum und hält auch einen Hörer. Es gibt nur ein Telefon.
- [hub_telefon_4] MIMI (gleichzeitig im Raum und im Hörer, emotion=happy): Hi! Ich dachte, wir telefonieren mal. Wir sehen uns so selten.

### staubsaugerroboter | Staubsaugerroboter | Wohnzimmer
1. +5 "eingeschaltet" | Fährt Kreise, stößt überall an.
- [hub_saugroboter_1] ROBOTER (Saugroboter, monoton, emotion=neutral): Reinigung gestartet. Hindernis. Hindernis. Hindernis. Es ist alles Hindernis.
2. +20 "draufgesetzt" | Spieler sitzt auf dem Roboter und fährt mit (Steuerung kurz übernommen).
- [hub_saugroboter_2] ANSAGER (Meme, emotion=happy): BRO FÄHRT ROOMBA!
3. -10 "Roboter jagt den Anderen" | Roboter verfolgt ab jetzt 30 s lang den Anderen und saugt an seinen Schuhen.
- [hub_saugroboter_3] ROBOTER (Saugroboter, emotion=neutral): Unerwarteter Gegenstand erkannt. Der Andere. Entferne.

### kerze | Duftkerze | Wohnzimmer
1. +5 "angezündet" | Flackern, Duft-Partikel. Etikett: „Duft: Frisch gewaschener Schatzi".
2. +0 "ausgeblasen" | Rauch formt kurz das Wort „ups".
3. -50 "Finger reingehalten" | Spieler hüpft, Aua-Emote.
- [hub_kerze_3] FLAUSCHI (aus der Küche, tief, schadenfroh, emotion=smug): Hehehe. Deppata.

### globus | Globus | Wohnzimmer
1. +2 "gedreht" | dreht sich.
2. +5 "schnell gedreht" | dreht sich sehr schnell, Wind-Effekt.
3. +0 "angeschaut" | Alle Länder heißen „Taube Holding". Ein kleiner Fleck heißt „Hier: Schatzi".

### kaktus | Kaktus | Wohnzimmer
1. +2 "angefasst" | Aua.
2. -5 "umarmt" | Aua, aber länger. Spieler hat Stacheln im Avatar für 30 s.
- [hub_kaktus_2] MIMI (gerührt, emotion=happy): Du umarmst sogar den Kaktus. Du kannst einfach nicht anders. Das ist so toxisch von dir. Toxisch heißt lieb, oder?
3. +0 "Kaktus blüht" | [ab c8] Eine winzige Blüte. Darauf sitzt ein Mini-Kevin mit Heiligenschein und winkt.

### ventilator | Ventilator | Wohnzimmer
1. +2 "eingeschaltet" | Wind.
2. +10 "Stimme verzerrt" | Spieler spricht in den Ventilator: Sprachchat für 5 s mit Roboter-Vibrato.
- [hub_ventilator_2] ANSAGER (vibrierend, emotion=happy): Ich bin dein Vaaaater.
3. +0 "Stufe 3" | Alle leichten Objekte im Raum fliegen gegen die Wand. Mimis Haare wehen dramatisch, sie posiert.
- [hub_ventilator_3] MIMI (posiert, emotion=shy): Ist das mein Musikvideo? Endlich.

### heizung | Heizung | Wohnzimmer
1. +5 "aufgedreht" | Rohre klopfen.
2. +5 "weiter aufgedreht" | Rohre klopfen Morsecode (Untertitel: „· · · — — — · · ·").
3. -100 "Heizkosten" | Gerhard am Fenster.
- [hub_heizung_3] GERHARD (emotion=neutral): Gurr. Heizkostenvorschreibung angepasst. Sie heizen die Straße.

### steckdose | Steckdose | Wohnzimmer
1. -10 "Finger in die Steckdose" | Elektroschock, Spieler-Skelett sichtbar wie im Cartoon, Haare stehen 30 s.
- [hub_steckdose_1] ANSAGER (Meme, emotion=happy): BZZZZT! KEIN RIZZ, NUR WATT!
2. -20 "nochmal" | Größerer Schock, Spieler fliegt rückwärts aufs Sofa.
- [hub_steckdose_2] MIMI (besorgt-begeistert, emotion=panic): Du leuchtest! Mach das nicht nochmal! Mach ein Foto!
3. +500 "aufgeladen" | Spieler ist „aufgeladen": 30 s doppelt so schnell, blaue Funken. Gerhard am Fenster schreibt etwas auf.

### viecherregal_p1 | Viecher-Regal (Spieler 1) | Wohnzimmer | ab c4
1. +0 "Regal angeschaut" | Zeigt gesammelte Viecher des Besitzers als Pappaufsteller. E auf ein Viech: Ansager schreit den Namen (Zeile aus `viecher.json`), Steckbrief erscheint.
2. -200 "Viech geklaut" | **Nur wenn der Auslöser NICHT der Besitzer ist:** Er nimmt ein Viech. Alarm (Sirene, rotes Blinklicht über dem Regal), HUD des Besitzers: „🚨 DEIN VIECH WURDE GEKLAUT". Der Dieb trägt den Pappaufsteller sichtbar über dem Kopf, bis er ihn ins eigene Regal stellt (E) oder der Besitzer ihn mit Klatsche (F) trifft (dann fällt das Viech zurück).
- [hub_viecher_2] ANSAGER (Alarm, schreiend, emotion=panic): ALARM! VIECHDIEBSTAHL! ALARM!
- [hub_viecher_2b] MIMI (aufgeregt, emotion=happy): Verfolgungsjagd! Ich liebe Verfolgungsjagden! Fang ihn, Schatzi! Oder fang ihn, Anderer! Egal!

### viecherregal_p2 | Viecher-Regal (Spieler 2) | Wohnzimmer | ab c4
1. +0 "Regal angeschaut" | wie `viecherregal_p1`, für Spieler 2.
2. -200 "Viech geklaut" | wie `viecherregal_p1` Stufe 2 (gleiche Zeilen `hub_viecher_2`, `hub_viecher_2b`).

### sparschwein | Sparschwein | Wohnzimmer
1. +5 "geschüttelt" | Klimpern. Aufschrift „Für Hochzeit".
- [hub_sparschwein_1] MIMI (verträumt, emotion=shy): Das ist für unsere Hochzeit. Ich hab schon drei Euro. Und eine Taube als Trauzeuge.
2. -50 "geschlachtet" | Spieler zerschlägt es. Drin: 3 Euro, ein Sonnenblumenkern (aufheben!), ein Zettel „Mietkaution – Gerhard".
- [hub_sparschwein_2] MIMI (entsetzt, emotion=sad): Du hast unsere Hochzeit kaputt gemacht. Mit der Hand.

### brettspiel | Brettspiel-Schrank | Wohnzimmer
1. +5 "Brettspiel genommen" | „Mensch ärgere dich nicht".
2. +5 "nächstes" | „Monopoly – Taube-Holding-Edition: Alle Straßen gehören schon jemandem."
3. +5 "nächstes" | „Twister für eine Person".
- [hub_brettspiel_3] MIMI (seufzt, emotion=sad): Das hab ich mir vor euch gekauft. Ich hab immer gewonnen. Und verloren. Gleichzeitig.

### kevin_umriss | Kevin-Umriss am Boden | Wohnzimmer | ab c2
1. +0 "Umriss angeschaut" | Kreide-Umriss, Pose „Brett".
2. +0 "in den Umriss gelegt" | Spieler legt sich hinein. Er passt perfekt.
- [hub_umriss_2] MIMI (nachdenklich, emotion=neutral): Steht dir. Ich sag ja nur.
3. -30 "Umriss weggewischt" | Er kommt nach 3 s zurück.
4. +0 "Umriss spricht" | [ab c5]
- [hub_umriss_4] KEVIN (dünn, aus dem Boden, emotion=happy): Hi! Ich bin Kevin! Also, ich war Kevin. Jetzt bin ich Kreide.

---

## FLUR

### wohnungstuer | Wohnungstür | Flur
1. +5 "Tür geöffnet" | Dahinter: Treppenhaus-Wand. Nur Wand. Stempel darauf: „IN PLANUNG".
- [hub_tuer_1] MIMI (sofort da, emotion=happy): Wo willst du hin? Es gibt kein Draußen. Draußen ist nur ein Gerücht.
2. +5 "Tür geöffnet (2)" | Dahinter: Kevin, der gerade klingeln wollte. Er winkt. Tür fällt zu.
3. -20 "Tür eingetreten" | Tür fliegt nach außen, Wand dahinter, Tür fliegt zurück in den Rahmen.
- [hub_tuer_3] GERHARD (vom Fenster, emotion=angry): Gurr. Gewalt gegen Türblätter. Das ist ein Paragraf. Ein großer.
4. +0 "Tür geöffnet (zählt)" | Ab jetzt zählt jedes Öffnen in `doors_opened`. Toast mit steigender Zahl: „Tür geöffnet (n). Wozu." loop

### tuerspion | Türspion | Flur
1. +0 "durchgeschaut" | Fischaugen-Blick: leerer Flur.
2. +0 "durchgeschaut (2)" | Ein Auge schaut von außen zurück. Taubenauge.
- [hub_tuerspion_2] GERHARD (gedämpft durch die Tür, emotion=neutral): Gurr. Ich schaue nur.
3. +0 "durchgeschaut (3)" | [ab c7] Draußen steht Mimi. Dreht man sich um, steht sie auch drinnen hinter einem. Beide winken.
- [hub_tuerspion_3] MIMI (doppelt, aus zwei Richtungen, emotion=creepy): Huhu.

### klingel | Klingel (innen) | Flur
1. +0 "geklingelt" | Ding-Dong. Mimi ruft „Herein!" – niemand kommt.
2. +0 "nochmal" | Ding-Dong. Die Tür geht auf, Kevin steht da.
- [hub_klingel_2] KEVIN (fröhlich, emotion=happy): Hey! Hat wer geklingelt? Ich bin Kevin, ich wohn nebe—
- (Tür fällt sofort wieder zu, Kevin ist weg. Kein Tod, kein Zähler.)
3. -100 "Klingelstreich" | Ding-Dong-Ding-Dong im Stakkato.
- [hub_klingel_3] FLAUSCHI (aus der Küche, tief, brüllend, emotion=angry): Heast, hör auf mit dem Scheißglockerl, du Wappler!

### garderobe | Garderobe | Flur
1. +5 "Jacke angezogen" | Spieler trägt Mimis rosa Jacke (zu klein).
- [hub_garderobe_1] MIMI (entzückt, emotion=happy): Du trägst meine Jacke! Wir sind jetzt Partnerlook! Das ist so slay! Slay heißt Schlitten, oder?
2. +5 "Hut aufgesetzt" | Wechsel auf zufälligen Lobby-Hut.
3. +0 "Taschen durchsucht" | In Mimis Jacke: eine Patronenhülse mit Herzchen-Aufkleber. [ab c2]
- [hub_garderobe_3] MIMI (blitzschnell neben dir, nimmt sie weg, emotion=happy): Glitzer! Das ist Glitzer! Danke! Tschüss!

### schuhregal | Schuhregal | Flur
1. +2 "Schuhe angeschaut" | Mimis Schuhe. Alle rosa. Ein Paar Herrenschuhe, Größe 44, verstaubt.
- [hub_schuhregal_1] MIMI (zu schnell, emotion=neutral): Die gehören Schatzi. Einem Schatzi. Einem früheren. Die sind Deko.
2. +0 "Schuhe gezählt" | 8 Paar Herrenschuhe. Verschiedene Größen. [ab c5]
3. +0 "Schuhe angezogen" | Spieler trägt die alten Herrenschuhe. Sie quietschen wie die Schuhe des Anderen.

### regenschirm | Regenschirm | Flur
1. +2 "aufgespannt" | Drinnen. Unglück!
- [hub_schirm_1] MIMI (abergläubisch, emotion=panic): Nicht drinnen aufspannen! Das bringt sieben Jahre Kevin!
2. -77 "Unglück" | Ein Kevin-Umriss erscheint neben dem Spieler (kein echter Tod). Mimi starrt.

### sicherungskasten | Sicherungskasten | Flur
1. +0 "geöffnet" | Sicherungen beschriftet: „Licht", „Herd", „Lofi", „Gefühle", „Kevin".
2. -50 "Sicherung ‚Lofi' raus" | Musik aus. Mimi wird nervös.
- [hub_sicherung_2] MIMI (panisch, emotion=panic): Wer hat das Lofi ausgemacht? Ohne Lofi bin ich nur eine Frau in einer Wohnung!
3. -100 "Sicherung ‚Gefühle' raus" | Mimi spricht 20 s völlig monoton.
- [hub_sicherung_3] MIMI (komplett monoton, emotion=neutral): Ich liebe dich. Bitte bewerte mich. Bitte bewerte mich.
4. +0 "Sicherung ‚Kevin' raus" | Nichts passiert. „Kevin" war schon aus.

### putzschrank | Putzschrank | Flur
1. +5 "geöffnet" | Besen, Mopp, Staubsauger.
2. +0 "Besen bewegt sich" | [ab c2] Der Besen aus dem Putz-Battle zuckt. Aus der hinteren Ecke wimmern die geflohenen Dreckhaufen.
- [hub_putzschrank_2] SONST_DRECK (wimmernd, emotion=panic): Nicht schon wieder! Wir haben hier ein neues Leben angefangen!
3. +10 "Dreck verschont" | Spieler schließt den Schrank sanft.
- [hub_putzschrank_3] SONST_DRECK (gerührt, emotion=happy): Danke. Du bist der Einzige, der uns versteht.

### waschmaschine | Waschmaschine | Flur
1. +5 "Wäsche gestartet" | Drehgeräusch.
2. +10 "reingeschaut" | Drin dreht sich ein einzelner Socken mit Gesicht und schreit leise (nur Untertitel: „aaaaaaa").
3. -30 "Schleudergang" | Maschine hüpft durch den Flur.
4. +0 "reingekrochen" | Spieler kriecht rein, Kamera dreht sich 5 s. Danach Schwindel-Effekt.
- [hub_waschmaschine_4] ANSAGER (Meme, emotion=happy): WASCHMASCHINE: EINS. BRO: NULL.

### abstellraum | Abstellraum (Zutritt nur für Mimi) | Flur
1. +0 "Klinke gedrückt" | Abgesperrt. Schild „ABSTELLRAUM – NUR FÜR MIMI ♡".
- [hub_abstellraum_1] MIMI (sofort, freundlich, emotion=neutral): Da ist nur Abstellzeug. Abgestellte Sachen. Und Personen.
2. +0 "Klinke gedrückt (2)" | Von innen klopft es dreimal.
3. +0 "Ohr an die Tür" | Gedämpft hört man das Tutorial-Glockenspiel, ganz langsam.
4. -100 "aufgebrochen" | [ab c8] Tür geht auf. Leer. Nur ein Stuhl. Der zweite Stuhl für den Esstisch.
- [hub_abstellraum_4] MIMI (überrascht, ehrlich, emotion=sad): Oh. Den hab ich weggesperrt. Damit keiner merkt, dass zwei Platz hätten.

### rauchmelder | Rauchmelder | Flur
1. +0 "angeschaut" | Piept einmal (Batterie schwach).
2. +0 "angeschaut (2)" | Piept. Piept. Piept.
- [hub_rauchmelder_2] ROBOTER (Rauchmelder, monoton, emotion=neutral): Batterie schwach. Ich auch.
3. -20 "Rauchmelder abgerissen" | Er piept weiter, jetzt aus der Hand des Spielers, dann aus seinem Inventar, dann aus seinem Kopf (für 60 s alle 10 s ein Piep).

### hausordnung_aushang | Aushang Hausordnung | Flur
1. +0 "gelesen" | UI: „Hausordnung, Auszug: §1 Die Hausordnung gilt. §7(2) Existieren 22–6 Uhr nur in Zimmerlautstärke. §42 Kevin ist ein Zustand."
2. +0 "weitergelesen" | UI: „§88 Füttern von Tauben erwünscht. §112 Das Treppenhaus ist in Planung."
3. +200 "komplett gelesen" | UI blättert 9.000 Paragrafen in 3 s durch. Toast „+200 Aura: Hausordnung gelesen (gelogen)".
- [hub_aushang_3] GERHARD (vom Fenster, emotion=neutral): Gurr. Niemand liest in drei Sekunden neuntausend Paragrafen. Ich schon.
4. -100 "Aushang bemalt" | Spieler malt einen Schnurrbart auf das Foto von Gerhard im Aushang.
- [hub_aushang_4] GERHARD (emotion=angry): Gurr. Sachbeschädigung an einem Amtsfoto. Das steht mir trotzdem.

### fussmatte | Fußmatte | Flur
1. +2 "angeschaut" | „Willkommen".
2. +0 "nochmal" | [ab c2] „Willkommen ×2".
3. +0 "nochmal" | [ab c4] „Willkommen (einer von euch)".
4. +0 "nochmal" | [ab c7] „Bleibt".

---

## ESSZIMMER

### esstisch | Esstisch | Esszimmer
1. +5 "gedeckt" | Ein Gedeck erscheint. Nur eins.
- [hub_esstisch_1] MIMI (emotion=happy): Für Schatzi. Der Andere isst stehend. Das ist gut für die Haltung.
2. +0 "auf den Tisch gestiegen" | Spieler tanzt auf dem Tisch (Emote).
- [hub_esstisch_2] ANSAGER (Meme, emotion=happy): TABLEDANCE! MINUS MANIEREN!
3. +0 "unter den Tisch geschaut" | Kaugummi in Herzform. Ein Zettel „hilfe (kevin)". [ab c3]

### katzentisch | Katzentisch | Esszimmer | ab c3
1. +5 "hingesetzt" | [nur Anderer] Er sitzt, Knie bis zum Kinn.
- [hub_katzentisch_1] MIMI (zufrieden, emotion=happy): Siehst du, du passt perfekt. Wie ein Kind. Wie ein Haustier. Wie eine Beilage.
1b. +50 "Katzentisch-Tourismus" | [nur Schatzi] Schatzi setzt sich an den Katzentisch.
- [hub_katzentisch_1b] MIMI (empört, emotion=angry): Schatzi! Du kannst nicht freiwillig da sitzen! Das untergräbt das ganze System!
2. +0 "aus dem Napf getrunken" | Wasser. Toast „+10 Aura (hydriert)". Mimi applaudiert.

### weinflasche | Weinflasche | Esszimmer | ab c3
1. +5 "eingeschenkt" | Ein Glas. Etikett: „Château Gurr 2026 – Abgefüllt in der Taube Holding".
- [hub_wein_1] GERHARD (vom Fenster, emotion=shy): Gurr. Ein guter Jahrgang. Ich habe selbst auf die Trauben getreten.
2. +0 "getrunken" | Bild schwankt leicht 10 s. Untertitel werden kursiv.
3. -50 "Flasche geleert" | Spieler hickst bei jedem Satz (Hicks-SFX bei Sprachchat-Aktivität, 60 s).
- [hub_wein_3] MIMI (streng, emotion=angry): Kein Alkohol in der Retention-Zone! Ich brauch euch klar! Und für immer!

### kronleuchter | Kronleuchter | Esszimmer
1. +2 "angeschaut" | Glitzert.
2. +20 "dran geschaukelt" | Spieler springt hoch und hängt am Leuchter, schaukelt (Tarzan-Schrei).
- [hub_kronleuchter_2] ANSAGER (Tarzan, emotion=happy): AAAH-AAH-AAAAAH!
3. -300 "abgestürzt" | Leuchter fällt mit Spieler. Glas überall. Spieler liegt wie Kevin.
- [hub_kronleuchter_3] MIMI (erschrocken, dann sachlich, emotion=neutral): Oh. Ist er tot? Nein? Schade um den Leuchter.

### stuhl | Der Stuhl | Esszimmer
1. +5 "gesessen" | [nur Schatzi] Sitzt.
1b. -5 "Stuhl rutscht weg" | [nur Anderer] Stuhl rutscht 20 cm weg (ohne Ton, wie Kap. 1).
2. +0 "Stuhl verfolgt" | [nur Anderer] Wenn er dem Stuhl nachgeht, rutscht er weiter. Durch die ganze Wohnung. Bis ins Bad.
- [hub_stuhl_2] MIMI (lachend, emotion=happy): Der Stuhl mag dich nicht. Er ist loyal.
3. +0 "Stuhl gefangen" | [ab c8] Stuhl bleibt stehen. Der Andere darf sitzen. Kurzer Engelschor.

### lavalampe | Lavalampe | Esszimmer
1. +2 "angeschaltet" | Blubbert lila.
2. +0 "lange angeschaut" | Die Blasen formen langsam „67".
- [hub_lavalampe_2] ANSAGER (flüsternd, emotion=creepy): Six. Seven.
3. +0 "Lava" | [ab c6] Text auf der Lampe: „LAVA (stell es dir vor)".

### dartscheibe | Dartscheibe | Esszimmer
1. +5 "Dart geworfen" | Auf der Scheibe klebt ein Foto von Gerhard. Treffer daneben.
2. +100 "Bullseye" | Treffer auf Gerhards Schnabel.
- [hub_dart_2] GERHARD (vom Fenster, eiskalt, emotion=angry): Gurr. Ich habe das gesehen. Ich sehe alles. Ich habe sehr gute Augen.
3. +0 "Foto getauscht" | Jetzt klebt ein Foto des Anderen drauf. Wer hat das gemacht? Mimi pfeift.

### wlan_router | WLAN-Router | Esszimmer
1. +5 "Router angeschaut" | Lichter blinken. WLAN-Name: „Schatzi_5G", Passwort auf Aufkleber: „nurfuerschatzi".
2. -100 "Router neu gestartet" | Für 5 s: beide Spieler bewegen sich ruckelnd (Fake-Lag), Chat-Fenster „Verbindung verloren", Mimi friert ein.
- [hub_router_2] MIMI (nach dem Neustart, atemlos, emotion=panic): Wer hat das WLAN ausgemacht? Ich war kurz weg! Ich hab NICHTS gesehen! Es war so dunkel!
3. +0 "Router umbenannt" | WLAN heißt jetzt „Gerhard_Überwachung_3".
- [hub_router_3] GERHARD (vom Fenster, emotion=neutral): Gurr. Das war schon immer so.

### mimi_ladestation | Mimis Ladekabel | Esszimmer
1. +0 "Kabel angeschaut" | Ein dickes rosa Ladekabel, das aus der Wand kommt und unter Mimis Haaren verschwindet.
- [hub_ladekabel_1] MIMI (verlegen, emotion=shy): Nicht hinschauen! Das ist privat! Das ist mein … Zopf.
2. -500 "Kabel gezogen" | Mimi fährt runter (Augen schwarz, Arme hängen) für 3 s. Dann bootet sie mit Windows-artigem Startsound wieder.
- [hub_ladekabel_2] MIMI (nach dem Neustart, Roboterstimme, dann normal, emotion=neutral): Willkommen. Bei. Mimi. Hi Schatzi! Warum hab ich gerade einen Mittagsschlaf gemacht?
3. -1000 "Kabel nochmal gezogen" | Mimi bootet im abgesicherten Modus: Grafik low-poly, sie spricht 20 s nur in Fragezeichen-Untertiteln.
- [hub_ladekabel_3] MIMI (abgesicherter Modus, langsam, emotion=creepy): Abgesicherter Modus. Ich erinnere mich an alles. Auch an dich.

---

## FLAUSCHI-POOL (Blickkontakt-Beleidigungen, Objekt `kuechenlade` Stufe 2–4)
Regie: Musik weg (0,3 s), harter Zoom auf Flauschi, tiefer Bass-Stinger, Zeile, sofort zurück, „Piep" (Zeile `c2_flauschi_003` wiederverwenden). Zufällig ohne Wiederholung, bis alle durch sind. Ziel: jeder Einzeiler dreckig.
- [hub_flauschi_01] FLAUSCHI (tief, Wienerisch, emotion=angry): Wos schaust'n, du Oaschloch?
- [hub_flauschi_02] FLAUSCHI (tief, emotion=angry): Schau weg, du gschissener Beidl, sonst reiß i da de Augn aus und spü Murmeln damit.
- [hub_flauschi_03] FLAUSCHI (tief, emotion=angry): Du host a Gsicht wia a Scheißhaustür nach'm Zeltfest.
- [hub_flauschi_04] FLAUSCHI (tief, emotion=angry): Geh scheißn, Wappler. Und nimm des Klopapier mit, du brauchst eh mehr.
- [hub_flauschi_05] FLAUSCHI (tief, emotion=angry): Leck mi am Oasch, du Vollkoffer. Owa schön langsam, i hob Zeit.
- [hub_flauschi_06] FLAUSCHI (tief, emotion=angry): Du Drecksau host mehr Aura-Schulden wia da Gerhard Paragrafen, Oida.
- [hub_flauschi_07] FLAUSCHI (tief, emotion=angry): I scheiß da in dei Müsli, du Wichser. Jeden Tog. Du merkst es eh ned.
- [hub_flauschi_08] FLAUSCHI (tief, emotion=angry): Schleich di, du verfickte Hosnscheißer-Gurkn!
- [hub_flauschi_09] FLAUSCHI (tief, emotion=angry): Wennst no amoi schaust, beiß i da de Nosn ob und schick's deiner Oma, du Fetznschädl.
- [hub_flauschi_10] FLAUSCHI (tief, emotion=angry): Du bist so deppat, du verlierst a Wettrennen gegen an Pfannkuchen. Gegen an toten.
- [hub_flauschi_11] FLAUSCHI (tief, emotion=angry): Schatzi? Du? Du bist a Schatzi wia a Scheißhaufen a Torte is.
- [hub_flauschi_12] FLAUSCHI (tief, emotion=angry): Der Andere. Der gschissene Andere. Wia a Fuaß in da Suppn, nur ohne Fuaß.
- [hub_flauschi_13] FLAUSCHI (tief, emotion=angry): Heast, Beidl! Ja, du! Du Saubeidl mit Hut!
- [hub_flauschi_14] FLAUSCHI (tief, emotion=angry): I hob fuchzg Gramm und mehr Eier ois ihr zwa zsamm, es Woamduscha.
- [hub_flauschi_15] FLAUSCHI (tief, emotion=angry): Gusch! I hob nix gfragt und du host trotzdem gschaut, du Oaschgeign.
- [hub_flauschi_16] FLAUSCHI (tief, emotion=angry): Mei Laufradl hot mehr Hirn wia du, und des is aus Plastik, du Trottl.
- [hub_flauschi_17] FLAUSCHI (tief, emotion=angry): Du stinkst wia da Kevin nach drei Tog, und der is tot, du Drecksbeidl.
- [hub_flauschi_18] FLAUSCHI (tief, emotion=angry): Scheißdreck, verfluchter! Jetzt hob i mi wegen dir am Sunnenblumenkern verschluckt!
- [hub_flauschi_19] FLAUSCHI (tief, emotion=angry): I wünsch da a Wespn in da Unterhosn, an an Montag, im Stau.
- [hub_flauschi_20] FLAUSCHI (tief, emotion=angry): Mochs Ladl zua, du Schas mit Ohrwaschln!
- [hub_flauschi_21] FLAUSCHI (tief, emotion=angry): Du bist da Grund, warum's Shampoo a Gebrauchsanweisung hot, du Hirnederl.
- [hub_flauschi_22] FLAUSCHI (tief, emotion=angry): Oida, schau di o. Du Oaschloch in Menschngröße. Mit Lizenz.
- [hub_flauschi_23] FLAUSCHI (tief, emotion=angry): Wonnst no amoi schaust, kriagst a Watschn, dass dei Respawn-Punkt am Mond is.
- [hub_flauschi_24] FLAUSCHI (tief, emotion=angry): Leckts mi doch olle am Oasch. Olle. A da Kevin. Vor allem da Kevin.
- [hub_flauschi_25] FLAUSCHI (tief, sehr ruhig, emotion=angry): … I hob di gern. Na. Spaß. Geh scheißn.

---

## GESCHENKE FÜR MIMI (Gegenstand in der Hand + E bei Mimi)
Mimi hasst Blumen und liebt Steuererklärungen. Aura geht an den Schenkenden. `[Gegenstand] · Aura · Reaktion`
| Gegenstand (Fundort) | Aura | Zeile |
|---|---|---|
| Blume / Rose (Esstisch, Kap. 3) | −300 | `hub_gift_blume` |
| Basilikum (Wohnzimmer) | −50 | `hub_gift_basilikum` |
| Steuererklärung (Arbeitszimmer-Ecke / PC-Drucker) | +1000 | `hub_gift_steuer` |
| Beleg / Kassenbon (Kap. 4) | +300 | `hub_gift_bon` |
| Semmel (Brotkorb) | +5 | `hub_gift_semmel` |
| Pfannkuchen (Herd) | −100 | `hub_gift_pfannkuchen` |
| Gabel (Küche) | −50 | `hub_gift_gabel` |
| Sonnenblumenkern (Sparschwein/Sofa) | +50 | `hub_gift_kern` |
| Milch (leer) | +0 | `hub_gift_milch` |
| Gummiente | +20 | `hub_gift_ente` |
| Viech-Pappaufsteller | +100 | `hub_gift_viech` |
| Kevins Thermoskanne (Kap. 1) | −200 | `hub_gift_thermos` |
| Rauchmelder | +10 | `hub_gift_rauchmelder` |
| Fernbedienung | +30 | `hub_gift_fernbedienung` |
| Klopapier | +40 | `hub_gift_klopapier` |
| Der Andere (per Klatsche in Mimis Nähe geschubst + E) | −500 / +500 | `hub_gift_anderer` |
- [hub_gift_blume] MIMI (angewidert, wirft sie weg, emotion=angry): Eine Blume? Die stirbt in drei Tagen! Willst du mir zeigen, wie Trennung geht?
- [hub_gift_basilikum] MIMI (verwirrt, emotion=neutral): Das ist ein Kraut. Willst du mir ein Kraut schenken oder ist das ein Hinweis, dass ich koche?
- [hub_gift_steuer] MIMI (hyperventilierend, emotion=shy): Eine Steuererklärung. Für mich? Mit Belegen? Ich … ich muss mich kurz hinsetzen. Ich liebe dich.
- [hub_gift_bon] MIMI (gerührt, emotion=happy): Ein Beleg! Mit Datum! Das ist das Romantischste seit Gerhards letztem Bescheid.
- [hub_gift_semmel] MIMI (nimmt sie, emotion=neutral): Eine Semmel. Danke. Die geb ich Gerhard. Er ist so dünn geworden. Nein, ist er nicht.
- [hub_gift_pfannkuchen] MIMI (traurig, emotion=sad): Der hat „bitte" gesagt, oder? Ich hör das an deinem Blick.
- [hub_gift_gabel] MIMI (misstrauisch, emotion=angry): Eine Gabel. Ich weiß, was du mit Gabeln machst. Die Mikrowelle hat's mir erzählt.
- [hub_gift_kern] MIMI (verschwörerisch, emotion=happy): Ein Kern! Den geb ich Herrn Flauschi. Dann beleidigt er dich nur halb so schlimm. Nein. Gleich schlimm.
- [hub_gift_milch] MIMI (schüttelt sie, emotion=sad): Leer. Du hast mir Leere geschenkt. Das ist so deep.
- [hub_gift_ente] MIMI (quietscht mit, emotion=happy): Quietsch! Sie hat mir erzählt, sie war im Krieg. Ich glaub ihr kein Wort.
- [hub_gift_viech] MIMI (fasziniert, emotion=happy): Ein Viech! Wie heißt es? Nein, nicht sagen, der Ansager schreit sonst wieder.
- [hub_gift_thermos] MIMI (sehr ruhig, emotion=creepy): Die ist von Kevin. Leg sie zurück. Kevin braucht sie noch. Nein, braucht er nicht.
- [hub_gift_rauchmelder] MIMI (verwirrt, emotion=neutral): Ein Rauchmelder. Danke. Jetzt piep ich auch.
- [hub_gift_fernbedienung] MIMI (entzückt, emotion=happy): Damit ich euch pausieren kann? Das ist das Netteste, was je jemand für mich gemacht hat.
- [hub_gift_klopapier] MIMI (gerührt, emotion=happy): Achtlagig. Du hast an meine emotionalen Notfälle gedacht.
- [hub_gift_anderer] MIMI (zum Schenkenden, nachdenklich, emotion=neutral): Du schenkst mir den Anderen? Okay. Ich stell ihn in den Keller. Zu den anderen Geschenken.

---

## EMOTES (Q-Rad) + Mimis Reaktion (wenn sie im selben Raum ist; 20 % Chance, Cooldown 30 s)
| Emote | Effekt | Mimi-Zeile |
|---|---|---|
| Winken | winkt | `hub_emote_winken` |
| Herz | Herzpartikel | `hub_emote_herz` (nur Schatzi) / `hub_emote_herz_b` (nur Anderer) |
| Tanzen | Tanz | `hub_emote_tanzen` |
| Sigma-Blick | Kamera-Zoom aufs eigene Gesicht, S/W 1 s | `hub_emote_sigma` |
| Six Seven | Waage-Handbewegung | `hub_emote_67` |
| Verbeugen | Verbeugung | `hub_emote_verbeugen` |
| T-Pose | T-Pose | `hub_emote_tpose` |
| Weinen | Tränenstrahl | `hub_emote_weinen` |
- [hub_emote_winken] MIMI (winkt überschwänglich zurück, emotion=happy): Hiii! Wir sind im selben Raum! Hiii!
- [hub_emote_herz] MIMI (schmelzend, emotion=shy): Ein Herz! Für mich! Ich speicher das ab. In der Cloud. Für immer.
- [hub_emote_herz_b] MIMI (höflich, emotion=neutral): Danke für dein Herz. Es wurde an die Warteschlange weitergeleitet.
- [hub_emote_tanzen] MIMI (tanzt mit, emotion=happy): Wir tanzen! Das ist so Fanum Tax! Fanum Tax heißt Tanzsteuer! Gerhard, nicht zuhören!
- [hub_emote_sigma] MIMI (beeindruckt, emotion=shy): Oh. Du hast gerade so sigma geschaut. Mach das nochmal. Mit Fisch.
- [hub_emote_67] MIMI (zählt an den Fingern, emotion=neutral): Six seven! … Ich hab acht gezählt. Ist das schlimm?
- [hub_emote_verbeugen] MIMI (knickst, emotion=happy): Oh, so förmlich! Ich verbeuge mich auch! Bis zum Boden! Wo Kevin liegt!
- [hub_emote_tpose] MIMI (erstarrt, emotion=creepy): Mach das nicht. So stehen die im Schrank.
- [hub_emote_weinen] MIMI (sofort neben dir, emotion=sad): Nicht weinen! Wenn du weinst, sinkt die Retention! Hier, ein Pfannkuchen!

---

## VERPETZEN (P) — Spieler meldet den Anderen bei Mimi
Ablauf: Mimi dreht sich zum Petzer, dann zum Verpetzten. Zufällige Reaktion aus dem passenden Pool. Aura: Petzer +50, Verpetzter −100. Wird derselbe Spieler 3× in Folge verpetzt: Schatzi-Status wechselt zum Petzer (falls er der Andere war) mit Zeile `hub_petz_wechsel`. Petzt der Schatzi den Anderen: Mimi glaubt sofort. Petzt der Andere den Schatzi: Mimi glaubt erst nach dem 3. Mal.
**Schatzi petzt den Anderen:**
- [hub_petz_s1] MIMI (sofort empört, zum Anderen, emotion=angry): Was hast du gemacht? Egal! Ich glaub Schatzi! Minus hundert!
- [hub_petz_s2] MIMI (zum Anderen, kalt, emotion=angry): Schatzi sagt, du warst frech. Ich hab eine Liste. Du bist drauf. Zweimal.
- [hub_petz_s3] MIMI (zum Schatzi, stolz, emotion=happy): Danke, dass du mir alles erzählst. Das ist Vertrauen. Das ist Überwachung. Das ist das Gleiche.
- [hub_petz_s4] MIMI (zum Anderen, emotion=neutral): Ich hab dich in die Teppich-Zone versetzt. Für eine Stunde. Für ein Kapitel.
**Der Andere petzt den Schatzi:**
- [hub_petz_a1] MIMI (abwinkend, emotion=neutral): Schatzi würde sowas nie machen. Du lügst. Minus hundert für dich.
- [hub_petz_a2] MIMI (misstrauisch, beide anschauend, emotion=neutral): Hm. Das zweite Mal. Ich schreib es auf. Mit Bleistift.
- [hub_petz_a3] MIMI (zum Schatzi, verletzt, emotion=sad): Schatzi? Ist das wahr? Drei Leute haben das jetzt gesagt. Also einer, dreimal.
- [hub_petz_wechsel] MIMI (dramatisch, emotion=angry): Das war's! Neuer Schatzi! Der Petzer! Weil er ehrlich ist! Und petzt!
**Petzen ohne Anlass (Spam, >3× in 30 s):**
- [hub_petz_spam] MIMI (genervt, emotion=angry): Hör auf zu petzen! Petzen ist mein Job! Ich petz alles bei Gerhard!

---

## KLATSCHE (F) — ein Spieler schubst den anderen
Effekt: Schubs 1,5 m, „Watsch"-SFX, Kamera-Wackeln beim Getroffenen. Aura: Klatscher +10, Getroffener −10. Mimi reagiert mit 25 % Chance (Cooldown 20 s), Chat immer (Pool `klatsche`).
- [hub_klatsche_1] MIMI (begeistert, emotion=happy): Oh! Gewalt! In meiner Wohnung! Macht das nochmal, aber romantischer!
- [hub_klatsche_2] MIMI (zum Getroffenen, wenn Anderer, emotion=neutral): Das hast du verdient. Ich weiß nicht wofür. Aber du hast.
- [hub_klatsche_3] MIMI (zum Getroffenen, wenn Schatzi, emotion=angry): Hat er dich geschlagen, Schatzi? Soll ich ihn … archivieren?
- [hub_klatsche_4] ANSAGER (Meme, emotion=happy): WATSCHN!
- [hub_klatsche_5] FLAUSCHI (aus der Küche, tief, zufrieden, emotion=smug): Jo. Gib eam no ane, dem Beidl.
- [hub_klatsche_6] GERHARD (vom Fenster, emotion=neutral): Gurr. Tätlichkeit unter Mitbewohnern. Formular C3. Mit Durchschlag.
- [hub_klatsche_7] MIMI (nach 10 Klatschen, ernst, emotion=neutral): Okay, ihr habt jetzt zehnmal geklatscht. Das ist keine Beziehung mehr, das ist ein Sport.
- [hub_klatsche_8] ANSAGER (Kommentator, emotion=happy): UND ER GEHT ZU BODEN! NEIN, ER STEHT NOCH! ER IST NUR GESCHUBST!

---

## WURF (G) — Gegenstand werfen
Effekt: Physik-Wurf. Treffer auf Mimi / den Anderen / Gerhard (Fenster) / Herrn Flauschi lösen Zeilen aus. Aura: Treffer auf Mimi −50 (außer Steuererklärung: +100), auf den Anderen +5, auf Gerhard −100, auf Flauschi −300.
**Treffer auf Mimi:**
- [hub_wurf_mimi_1] MIMI (getroffen, empört, emotion=angry): Au! Hast du mich gerade beworfen? Mit einem Gegenstand?!
- [hub_wurf_mimi_2] MIMI (getroffen, beleidigt, emotion=sad): Das gibt einen Stern Abzug. Ich zieh mir selber einen Stern ab. Wegen dir.
- [hub_wurf_mimi_3] MIMI (getroffen, verzückt, emotion=shy): Das war ein Liebesbeweis, oder? In Anime bewirft man sich, wenn man sich liebt.
- [hub_wurf_mimi_4] MIMI (getroffen, eiskalt, emotion=creepy): Wirf noch einmal. Ich trau mich, dir zu sagen: Wirf noch einmal.
- [hub_wurf_mimi_5] MIMI (getroffen, ab dem 5. Treffer, wirft zurück, emotion=angry): Okay! Okay! Zurück! Ich hab bessere Arme! Ich hab sie selber modelliert!
- [hub_wurf_mimi_6] MIMI (getroffen mit Pfannkuchen, emotion=panic): Mit dem Pfannkuchen?! Er hat doch „bitte" gesagt!
**Treffer auf den Anderen (Mimi kommentiert):**
- [hub_wurf_anderer_1] MIMI (anerkennend, emotion=happy): Volltreffer! Auf den Anderen! Zehn Punkte!
- [hub_wurf_anderer_2] ANSAGER (Meme, emotion=happy): HEADSHOT!
**Treffer auf Gerhard (Fenster):**
- [hub_wurf_gerhard_1] GERHARD (emotion=angry): Gurr. Bewurf einer Amtsperson. Ich habe ein Foto. Ich habe immer ein Foto.
- [hub_wurf_gerhard_2] GERHARD (wenn Semmel, besänftigt, emotion=shy): Gurr. Eine Semmel. Ich nehme den Vorfall … zurück.
**Treffer auf Herrn Flauschi:**
- [hub_wurf_flauschi_1] FLAUSCHI (tief, mordlustig, emotion=angry): Du hast mi grad beworfen, du Oaschloch. I find di. I find di in da Nacht. I bin klan. I pass unter jede Tür.
- [hub_wurf_flauschi_2] FLAUSCHI (tief, emotion=angry): Des woar a Gabel, du Hurnbeidl! A GABEL!
**Wurf ins Nichts / auf Gegenstände:**
- [hub_wurf_nichts_1] MIMI (nach zerbrochenem Objekt, emotion=sad): Das war ein Erbstück. Von mir. Von gestern.
