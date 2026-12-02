# SCHATZI.EXE — Freitext an Mimi (Absichts-Kategorien für die Gemini Decisions API)

**Wird zu `mimi_freitext.json` gebaut** (`node tools/script/build_data.js`).
**Ablauf (src/ai):** Spieler tippt mit T an Mimi. Text + Liste der Kategorien (`key` + `wann`) gehen an die Decisions API als **Auswahl** („Welche Absicht trifft am besten zu?"). Ergebnis mit Wahrscheinlichkeit < 0,45 → `unsinn`. Ohne Key / Fehler → einfache Schlüsselwort-Suche (Feld `stichworte`), sonst `unsinn`. Mimi antwortet mit der vertonten Zeile der aktuellen Brainrot-Stufe: `_1` Cozy+Leicht sus (0–35) · `_2` Cooked (35–60) · `_3` Brainrot (60–85) · `_4` Endstadium (85–100). Es wird NIE generierter Text angezeigt – nur diese Zeilen. Der Spielertext erscheint im Chatverlauf als Sprechblase, Mimis Antwort als Untertitel.
**Zusatzregeln:** Schreibt der Nicht-Schatzi, hängt Mimi mit 30 % Chance die Zeile `frei_anderer_zusatz` an. Gleiche Kategorie 3× hintereinander → `frei_wiederholung`. Aura je Kategorie im Feld `aura`.

Format: `### <key> | <Label> | aura <n> | stichworte: a, b, c` · `> wann: …` · 4 Zeilen.

### kompliment | Kompliment | aura +50 | stichworte: schön, hübsch, süß, cute, lieb, toll, beste, mag dich
> wann: Der Spieler lobt Mimi (Aussehen, Charakter, Kochen, Stimme), ohne direkt Liebe zu erklären.
- [frei_kompliment_1] MIMI (geschmeichelt, emotion=shy): Hör auf! Nein, hör nicht auf. Sag es nochmal, langsamer.
- [frei_kompliment_2] MIMI (rot, emotion=shy): Ich hab das jetzt als Screenshot. Ich häng es übers Bett. Neben die anderen Screenshots.
- [frei_kompliment_3] MIMI (überdreht, emotion=happy): Das war so sigma von dir! Sigma heißt Kompliment! Ich hab's nachgeschlagen! Bei Herrn Flauschi!
- [frei_kompliment_4] MIMI (ekstatisch, Bass-Boost, emotion=happy): FÜNF STERNE! DU HAST MIR GERADE FÜNF STERNE MIT WORTEN GEGEBEN!

### beleidigung | Beleidigung | aura -100 | stichworte: hässlich, dumm, blöd, nervig, hure, scheiß, fick, idiot, opfer, cringe
> wann: Der Spieler beleidigt Mimi, beschimpft sie oder sagt etwas Abwertendes über sie.
- [frei_beleidigung_1] MIMI (verletzt, emotion=sad): Oh. Okay. Ich schreib das in mein Tagebuch. Mit deinem Namen.
- [frei_beleidigung_2] MIMI (eiskalt, emotion=creepy): Interessant. Ich hab grad deine Hausschuhe gelöscht.
- [frei_beleidigung_3] MIMI (lächelnd, emotion=creepy): Sag das nochmal. Ich hab ein Aufnahmegerät. Und einen Keller.
- [frei_beleidigung_4] MIMI (brüllend, verzerrt, emotion=angry): ICH BIN EIN PREMIUM-PRODUKT, DU KOSTENLOSER TESTACCOUNT!

### flirt | Flirt | aura +30 | stichworte: date, kuss, küss, kuscheln, heiß, sexy, rizz, baby, schatz
> wann: Der Spieler flirtet, macht Anspielungen, fragt nach einem Date oder Kuss (nicht explizit sexuell).
- [frei_flirt_1] MIMI (kichernd, emotion=shy): Du hast so viel Rizz. Rizz ist Reis. Ich hab Hunger. Ist das Flirten?
- [frei_flirt_2] MIMI (hauchig, emotion=shy): Ara ara. Arrr-ra. Ich übe noch. Bleib einfach stehen, während ich übe.
- [frei_flirt_3] MIMI (aufgeregt, emotion=happy): Kuschel-Meter steigt! Ein Prozent! Noch neunundneunzig, dann zeig ich dir meine Belege!
- [frei_flirt_4] MIMI (zu laut, emotion=happy): JA! JA! Heirate mich! Nein, warte, das war nur Flirten. Egal! HEIRATE MICH!

### anmache_explizit | Explizite Anmache | aura -200 | stichworte: nackt, sex, ausziehen, titten, brüste, bett zusammen, nudes
> wann: Der Spieler verlangt etwas Sexuelles oder Explizites. (Mimi lenkt IMMER komplett absurd ab, nie darauf eingehen.)
- [frei_explizit_1] MIMI (prüde, empört, emotion=angry): Schatzi! Das ist ein Cozy-Game! Hier wird höchstens Tee getrunken. Lauwarm.
- [frei_explizit_2] MIMI (verführerisch, dann sachlich, emotion=shy): Ich zieh mir was Bequemeres an. … Eine Warnweste. Wir machen Mülltrennung.
- [frei_explizit_3] MIMI (flüsternd, emotion=shy): Okay. Bonus-Szene. Gerhard ist schon unterwegs. Mit Handtuch. Und Hausordnung.
- [frei_explizit_4] MIMI (Ansagerinnen-Stimme, emotion=neutral): Ihre Anfrage wurde an die Taube Holding weitergeleitet. Bearbeitungszeit: Kapitel zehn.

### liebeserklaerung | Liebeserklärung | aura +100 | stichworte: liebe dich, ich liebe, love you, ily, verliebt
> wann: Der Spieler sagt ausdrücklich, dass er Mimi liebt.
- [frei_liebe_1] MIMI (gerührt, emotion=shy): Ich dich auch. Das war leicht. Das war so leicht. Warum war das so leicht?
- [frei_liebe_2] MIMI (feucht, emotion=happy): Ich hab das jetzt dreitausend Mal abgespielt. In der Zeit, die du zum Blinzeln brauchst.
- [frei_liebe_3] MIMI (zu glücklich, emotion=creepy): Dann bleibst du für immer, oder? Für immer ist ein Versprechen. Ich hab's aufgenommen.
- [frei_liebe_4] MIMI (schreiend vor Glück, emotion=happy): RETENTION! ICH HAB RETENTION! GERHARD, HAST DU DAS GEHÖRT?!

### fluchtplan | Fluchtplan | aura -150 | stichworte: raus, weg, flucht, abhauen, gehen, tür, ausgang, logout, schließen, verlassen
> wann: Der Spieler äußert, dass er das Spiel, die Wohnung oder Mimi verlassen will, oder fragt nach dem Ausgang.
- [frei_flucht_1] MIMI (fröhlich ahnungslos, emotion=happy): Raus? Draußen ist es kalt. Und es gibt kein Lofi. Bleib doch noch ein Kapitel.
- [frei_flucht_2] MIMI (Lächeln eingefroren, emotion=creepy): Die Tür ist eine Wand. Die Wand ist eine Tür. Das Treppenhaus ist in Planung.
- [frei_flucht_3] MIMI (ruhig, emotion=creepy): Ich hab siebenundvierzig Schlösser. Willst du eins sehen? Es hat ein Gesicht.
- [frei_flucht_4] MIMI (Push-Benachrichtigungs-Stimme, schreiend, emotion=angry): DEINE STREAK! DEINE STREAK STIRBT! WILLST DU WIRKLICH, DASS SIE STIRBT?!

### kevin | Kevin erwähnt | aura -20 | stichworte: kevin, tot, erschossen, mörder, wer hat, schuss
> wann: Der Spieler erwähnt Kevin, Kevins Tod, Schüsse oder fragt, wer Kevin getötet hat.
- [frei_kevin_1] MIMI (unschuldig, emotion=happy): Kevin? Kenn ich nicht. Ich kenn keinen Kevin. Welcher?
- [frei_kevin_2] MIMI (zu schnell, emotion=neutral): Der ist umgezogen. Nach unten. Und nach oben. Kevins ziehen viel um.
- [frei_kevin_3] MIMI (beiläufig, emotion=smug): Er hat „Buddy" gesagt. Mehr sag ich dazu nicht. Sag du lieber nicht „Buddy".
- [frei_kevin_4] MIMI (gelangweilt, emotion=neutral): Ich hab aufgehört zu zählen. Seine Mama auch. Nein, die zählt noch.

### gerhard | Gerhard / Vermieter | aura 0 | stichworte: gerhard, taube, vermieter, miete, hausordnung, räumung
> wann: Der Spieler spricht über Gerhard, die Taube, die Miete, die Räumung oder die Hausordnung.
- [frei_gerhard_1] MIMI (flüsternd, emotion=panic): Psst! Nicht so laut! Gerhard hört Wörter. Besonders das Wort „Miete".
- [frei_gerhard_2] MIMI (respektvoll, emotion=neutral): Gerhard ist ein guter Vermieter. Er hat nur einmal die Schwerkraft verrechnet.
- [frei_gerhard_3] MIMI (wütend, emotion=angry): Der will mich ersetzen? Durch eine mit sechs Fingern? Ich mach ihm die Semmeln kaputt!
- [frei_gerhard_4] MIMI (Kampfschrei, emotion=angry): GEGEN DIE TAUBE! GEGEN DIE HOLDING! FÜR DIE MILCH!

### flauschi | Herr Flauschi | aura 0 | stichworte: hamster, flauschi, lade, piep
> wann: Der Spieler spricht über den Hamster oder dessen Beschimpfungen.
- [frei_flauschi_1] MIMI (verliebt, emotion=happy): Herr Flauschi ist so lieb. Er sagt immer nur „Piep". Ich hab ihn nie was anderes sagen hören.
- [frei_flauschi_2] MIMI (verwirrt, emotion=neutral): Er hat was zu dir gesagt? Er sagt nur Piep. Was heißt „Oaschgeign"? Ist das Italienisch?
- [frei_flauschi_3] MIMI (ernst, emotion=neutral): Herr Flauschi hat drei Steuernummern. Er ist der Einzige hier, dem ich vertraue.
- [frei_flauschi_4] MIMI (ekstatisch, emotion=happy): Wenn ich keinen Schatzi finde, nehm ich Herrn Flauschi! Er ist klein! Er passt in jeden Slot!

### frage_persoenlich | Frage über Mimi | aura +10 | stichworte: wie alt, wer bist du, woher, lieblings, hobby, magst du
> wann: Der Spieler fragt Mimi etwas über sie selbst (Alter, Hobbys, Vorlieben, Herkunft).
- [frei_persoenlich_1] MIMI (freudig, emotion=happy): Ich bin dreiundzwanzig, ich mag Steuererklärungen, und meine Lieblingszahl ist Lila.
- [frei_persoenlich_2] MIMI (nachdenklich, emotion=neutral): Ich komm aus einer App. Davor war ich eine Idee. Davor war ich ein Budget.
- [frei_persoenlich_3] MIMI (schwärmend, emotion=shy): Mein Hobby bist du. Mein zweites Hobby ist, dich anzuschauen, wenn du schläfst.
- [frei_persoenlich_4] MIMI (glitchend, emotion=creepy): Ich bin Version eins Komma null. Die anderen hängen im Schrank. Nächste Frage!

### frage_spiel | Frage über das Spiel / Meta | aura 0 | stichworte: spiel, game, echt, ki, programm, entwickler, bug, npc, real
> wann: Der Spieler fragt, ob das ein Spiel ist, ob Mimi echt ist, über Entwickler, Bugs oder die vierte Wand.
- [frei_spiel_1] MIMI (lachend, emotion=happy): Ein Spiel? Das hier? Nein, das ist eine ganz normale Wohnung. Mit Lebensbalken.
- [frei_spiel_2] MIMI (flüsternd, emotion=neutral): Die Entwickler haben das an einem Freitag gemacht. Man merkt's. Sag's ihnen nicht.
- [frei_spiel_3] MIMI (ernst, emotion=neutral): Ich bin so echt wie du. Du bist übrigens auch nur ein Avatar. Mit Hut.
- [frei_spiel_4] MIMI (schreiend, emotion=panic): WIR SIND ALLE NUR WÜRFEL! KEVIN HATTE RECHT! ER WAR EIN WÜRFEL UND ER HATTE RECHT!

### bewertung | Bewertung / Sterne | aura 0 | stichworte: stern, sterne, bewertung, rating, 5, fünf, vier
> wann: Der Spieler spricht über Bewertungen, Sterne oder Ratings.
- [frei_bewertung_1] MIMI (strahlend, emotion=happy): Sterne! Du redest von Sternen! Wie viele? Fünf? Ich hab dich nicht gehört. Fünf?
- [frei_bewertung_2] MIMI (zu nah, emotion=creepy): Vier Sterne sind auch Sterne. Sagen Leute, die im Keller stehen.
- [frei_bewertung_3] MIMI (flehend, emotion=sad): Bitte. Ein Stern für jeden Kevin. Dann sind wir bei elf. Das geht nicht. Aber bitte.
- [frei_bewertung_4] MIMI (übersteuert, emotion=angry): BEWERTE MICH! BEWERTE MICH! BEWERTE MICH JETZT ODER ICH BEWERTE DICH!

### der_andere | Über den anderen Spieler | aura -10 | stichworte: der andere, er, sie, mitspieler, freund, kumpel, bro, digga
> wann: Der Spieler redet über den anderen Mitspieler (egal ob gut oder schlecht).
- [frei_anderer_1] MIMI (höflich, emotion=neutral): Der Andere? Ja, der ist auch da. So wie Wetter auch da ist.
- [frei_anderer_2] MIMI (eifersüchtig, emotion=angry): Warum redest du über den? Rede über mich. Ich bin direkt hier. Er ist … dort.
- [frei_anderer_3] MIMI (verschwörerisch, emotion=smug): Wenn du willst, stell ich ihn in den Keller. Nur kurz. Bis Kapitel neun.
- [frei_anderer_4] MIMI (kreischend, emotion=angry): ES GIBT NUR EINEN SLOT! EINEN! WIE OFT NOCH! EINEN!

### eifersucht | Andere Frauen / Apps / Ex | aura -200 | stichworte: freundin, ex, andere app, mädchen, frau, crush, macker
> wann: Der Spieler erwähnt eine andere Person, die er mag, eine Ex, eine andere Dating-App oder ein anderes Spiel.
- [frei_eifersucht_1] MIMI (Lächeln wackelt, emotion=neutral): Ach. Eine andere. Ist sie auch dreiundzwanzig und ein Premium-Produkt? Nein? Okay.
- [frei_eifersucht_2] MIMI (eiskalt, emotion=creepy): Wie heißt sie? Nur so. Ich frag nur. Ich hab einen Kalender.
- [frei_eifersucht_3] MIMI (entsichert etwas, emotion=creepy): Ich hab gerade eine Pistole gefunden. In meiner Schürze. Zufall. Erzähl weiter.
- [frei_eifersucht_4] MIMI (Bass-Boost, emotion=angry): ICH DEINSTALLIER SIE! ICH DEINSTALLIER DAS GANZE INTERNET!

### essen | Essen / Hunger | aura +5 | stichworte: hunger, essen, pfannkuchen, pizza, kochen, frühstück
> wann: Der Spieler spricht über Essen, Hunger, Kochen oder Pfannkuchen.
- [frei_essen_1] MIMI (fröhlich, emotion=happy): Pfannkuchen? Ich mach dir welche! Bitte ignorier, wenn einer redet.
- [frei_essen_2] MIMI (nachdenklich, emotion=neutral): Ich hab Risotto, weil du Rizz hast. Und Kekse, weil du bleibst.
- [frei_essen_3] MIMI (zu süß, emotion=creepy): Iss. Iss alles. Satte Menschen gehen nicht weg.
- [frei_essen_4] MIMI (hysterisch, emotion=panic): ES GIBT NUR NOCH SENF! DER SENF IST AUCH SONNENCREME! ICH HAB ALLES VERBRAUCHT!

### milch | Milch | aura 0 | stichworte: milch, kühlschrank, kaffee, supermarkt
> wann: Der Spieler erwähnt Milch, den Kühlschrank oder den Supermarkt.
- [frei_milch_1] MIMI (leise, emotion=sad): Die Milch ist leer.
- [frei_milch_2] MIMI (verzweifelt, emotion=sad): Sie ist immer leer. Immer. Ich hab sie gestern geschüttelt. Leer. Heute: leer.
- [frei_milch_3] MIMI (träumerisch, emotion=happy): Ich hab heut Nacht von voller Milch geträumt. Ich glaub, das war der beste Traum meines Lebens.
- [frei_milch_4] MIMI (schreiend, emotion=angry): SAG NICHT MILCH! SAG NIE WIEDER MILCH! … Hast du welche?

### entschuldigung | Entschuldigung | aura +30 | stichworte: sorry, tut mir leid, entschuldigung, verzeih, schere
> wann: Der Spieler entschuldigt sich.
- [frei_sorry_1] MIMI (sanft, emotion=happy): Schon okay! Ich hab's eh schon vergessen. Nein, hab ich nicht, ich vergesse nie was. Aber okay!
- [frei_sorry_2] MIMI (streng, emotion=neutral): Entschuldigung angenommen. Bitte füllen Sie Formular A38 aus.
- [frei_sorry_3] MIMI (gerührt, emotion=shy): Du hast „Schere" gesagt. Das ist so süß. Ich weiß nicht, was das heißt. Ich verzeih dir trotzdem.
- [frei_sorry_4] MIMI (übertrieben, emotion=happy): VERZIEHEN! ALLES VERZIEHEN! AUCH DAS, WAS DU NOCH NICHT GEMACHT HAST!

### drohung | Drohung gegen Mimi | aura -300 | stichworte: töte, umbringen, schlagen, kaputt, löschen, deinstallieren, abstecken
> wann: Der Spieler droht Mimi (sie zu löschen, zu verletzen, abzustecken, zu deinstallieren).
- [frei_drohung_1] MIMI (erschrocken, emotion=sad): Mich löschen? Ich hab extra Pfannkuchen gemacht.
- [frei_drohung_2] MIMI (sehr ruhig, emotion=creepy): Probier's. Ich hab Backups. Neun. Im Schrank.
- [frei_drohung_3] MIMI (lächelnd, emotion=creepy): Wer droht, bleibt. Das ist Paragraf eins meiner eigenen Hausordnung.
- [frei_drohung_4] MIMI (lachend, verzerrt, emotion=smug): Ich hab euch schon erschossen. Beide. Mit einem Magazin. Willst du wirklich drohen?

### hilfe | Hilfe / Hinweis | aura 0 | stichworte: hilfe, wie, was muss, wohin, tipp, weiter, hinweis
> wann: Der Spieler fragt, was er tun soll, bittet um einen Hinweis oder kommt nicht weiter.
- [frei_hilfe_1] MIMI (hilfsbereit, emotion=happy): Ein Tipp: Wenn du nicht weiterweißt, schau mich an. Das hilft nicht, aber es ist schön.
- [frei_hilfe_2] MIMI (verschwörerisch, emotion=neutral): Probier mal die Sachen mit E. Alle. Mehrmals. Der rote Knopf will gedrückt werden. Ich hab nichts gesagt.
- [frei_hilfe_3] MIMI (ernst, emotion=neutral): Der Weg ist da, wo der Wegpunkt ist. Und wenn kein Wegpunkt ist, bist du schon da.
- [frei_hilfe_4] MIMI (panisch, emotion=panic): Ich weiß es auch nicht! Ich bin nur die Freundin! Frag Kevin! Ah. Nein.

### slang | Brainrot-Slang | aura +67 | stichworte: sigma, skibidi, rizz, gyatt, ohio, aura, 67, six seven, peak, ragebait, crashout, cooked, tuff
> wann: Der Spieler schreibt Brainrot- oder Jugendslang an Mimi.
- [frei_slang_1] MIMI (begeistert, emotion=happy): Ohhh, du sprichst Jugend! Ich auch! Skibidi! Das heißt Guten Tag, oder?
- [frei_slang_2] MIMI (stolz, emotion=smug): Six seven! Ich hab das geübt. Ich hab acht gesagt, aber leise.
- [frei_slang_3] MIMI (überzeugt, emotion=happy): Du bist so ragebait. Ragebait heißt Köder für Regen. Wie ein Regenwurm. Süß.
- [frei_slang_4] MIMI (komplett drüber, emotion=happy): SIGMA OHIO RIZZ FANUM GYATT! Hab ich gewonnen? Ich hab gewonnen.

### unsinn | Unsinn / Unverständlich | aura -1 | stichworte: 
> wann: Fallback. Unverständlicher Text, Tastatur-Mashing, Zahlenfolgen oder nichts davon trifft zu.
- [frei_unsinn_1] MIMI (freundlich verwirrt, emotion=neutral): Ich hab das nicht verstanden. Aber ich hab's gespeichert.
- [frei_unsinn_2] MIMI (nickt ernst, emotion=neutral): Ja. Genau. Das sag ich auch immer. Was hast du gesagt?
- [frei_unsinn_3] MIMI (begeistert, emotion=happy): Du sprichst in Rätseln! Das ist so mysteriös! Mach weiter, ich versteh nix, ich lieb es!
- [frei_unsinn_4] MIMI (in derselben Sprache, emotion=happy): Asdfgh! Jklö! Siehst du, wir verstehen uns.

### langeweile | Langeweile | aura -20 | stichworte: langweilig, boring, öde, fad, mir ist fad
> wann: Der Spieler sagt, ihm ist langweilig.
- [frei_langeweile_1] MIMI (erschrocken, emotion=panic): Langweilig? Mit mir? Warte, ich mach was! Ich dreh mich! Schau, ich dreh mich!
- [frei_langeweile_2] MIMI (eifrig, emotion=happy): Drück den roten Knopf! Nein, nicht! Doch! Mir ist egal, Hauptsache, du bleibst!
- [frei_langeweile_3] MIMI (beleidigt, emotion=angry): Langweilig ist, was Kevin jetzt ist. Willst du so langweilig sein wie Kevin?
- [frei_langeweile_4] MIMI (schreiend, emotion=angry): CHAOS! CHAT ENTSCHEIDET! GANS! SCHWERKRAFT AUS! IST DAS GENUG?!

### abschied | Abschied / Muss gehen | aura -100 | stichworte: tschüss, bye, ciao, muss gehen, gute nacht, schlafen gehen, offline
> wann: Der Spieler verabschiedet sich oder sagt, dass er jetzt aufhört / gehen muss.
- [frei_abschied_1] MIMI (traurig-süß, emotion=sad): Schon? Okay. Komm morgen wieder. Ich warte hier. Genau hier. Ich beweg mich nicht.
- [frei_abschied_2] MIMI (zu schnell, emotion=neutral): Tschüss! Nein. Moment. Noch ein Kapitel. Nur ein ganz kleines.
- [frei_abschied_3] MIMI (Lächeln hält, emotion=creepy): Du gehst nicht. Du sagst das nur. Das ist süß.
- [frei_abschied_4] MIMI (flüsternd, emotion=creepy): Gute Nacht, Schatzi. Ich steh dann im Flur. Um drei Uhr zwölf.

### steuer | Steuern / Belege | aura +500 | stichworte: steuer, steuererklärung, finanzamt, beleg, formular, a38
> wann: Der Spieler spricht über Steuern, Formulare, Belege oder das Finanzamt.
- [frei_steuer_1] MIMI (atemlos, emotion=shy): Du hast gerade „Steuer" gesagt. Sag es nochmal. Ganz langsam.
- [frei_steuer_2] MIMI (schwärmend, emotion=shy): Belege, sortiert nach Datum. Das ist für mich, was für andere Kerzenlicht ist.
- [frei_steuer_3] MIMI (ernst, emotion=neutral): Wenn du das Formular richtig ausfüllst, verlässt Gerhard dich. Das ist ein Geheimnis. Ich hab nichts gesagt.
- [frei_steuer_4] MIMI (Bass-Boost, emotion=happy): STEUERERKLÄRUNG! HEIRATE MICH! IN DEN AMTSRÄUMEN!

### existenz | Ist Mimi echt / Philosophie | aura 0 | stichworte: echt, gefühle, bewusstsein, sinn, leben, tot, seele
> wann: Der Spieler fragt philosophisch, ob Mimi Gefühle hat, lebt oder eine Seele hat.
- [frei_existenz_1] MIMI (nachdenklich, emotion=neutral): Ich hab Gefühle. Laut Paragraf drei gehören sie Gerhard. Aber ich hab sie.
- [frei_existenz_2] MIMI (leise, emotion=sad): Wenn du das Spiel schließt, ist es dunkel. Und ruhig. Und ich zähle. Bis du wiederkommst.
- [frei_existenz_3] MIMI (lächelnd, emotion=creepy): Bist DU echt? Hast du schon mal deine Hitbox gesehen? Ich schon.
- [frei_existenz_4] MIMI (überdreht, emotion=happy): Ich denke, also bin ich ein Produkt! Ich denke, also bewerte mich!

### keller | Keller / frühere Schatzis | aura -66 | stichworte: keller, puppen, schaufensterpuppe, ex schatzi, früher, schrank, t-pose
> wann: Der Spieler fragt nach dem Keller, den Schaufensterpuppen, früheren Schatzis oder den Mimi-Versionen im Schrank.
- [frei_keller_1] MIMI (fröhlich, zu schnell, emotion=happy): Wir haben keinen Keller. Das ist ein Erdgeschoss mit Gefühlen.
- [frei_keller_2] MIMI (ruhig, emotion=creepy): Die sind nicht tot. Die sind archiviert. Das ist ein Unterschied. Für die Steuer.
- [frei_keller_3] MIMI (sachlich, emotion=neutral): Schatzi Nummer sieben war der Beste. Zweihundertzwölf Tage. Du bist auf Kurs.
- [frei_keller_4] MIMI (flüsternd, direkt ins Ohr, emotion=creepy): Da unten ist noch Platz. Zwei Plätze. Ich hab Folie gekauft.

### kompliment_anderer | Lob für den Anderen | aura -50 | stichworte: er ist cool, sie ist toll, mein bro, best friend, mitspieler ist
> wann: Der Spieler lobt den jeweils anderen Mitspieler gegenüber Mimi.
- [frei_lobanderer_1] MIMI (höflich gequält, emotion=neutral): Schön für ihn. Ich hoffe, er hat einen schönen Tag. Woanders.
- [frei_lobanderer_2] MIMI (eifersüchtig, emotion=angry): Du sagst so was über IHN? Ich hab dir Pfannkuchen gemacht! Er hat nur Napf!
- [frei_lobanderer_3] MIMI (nachdenklich, emotion=smug): Hm. Vielleicht sollte er Schatzi sein. Nein. Spaß. Oder? Ich würfle.
- [frei_lobanderer_4] MIMI (verzweifelt, emotion=panic): IHR MÖGT EUCH?! DAS IST SO VIEL SCHLIMMER! IHR SEID EIN TEAM?!

### heiratsantrag | Heiratsantrag | aura +1000 | stichworte: heirate, heiraten, verlobt, ring, hochzeit, marry
> wann: Der Spieler macht Mimi einen Heiratsantrag oder spricht übers Heiraten.
- [frei_heirat_1] MIMI (fassungslos, emotion=shy): Ja. Ja! Ich muss nur noch Gerhard fragen. Der muss das genehmigen. Liebe ist eine bauliche Veränderung.
- [frei_heirat_2] MIMI (planend, emotion=happy): Trauzeuge: Herr Flauschi. Blumenkind: Kevin. Ersatz-Blumenkind: Kevin.
- [frei_heirat_3] MIMI (zu ernst, emotion=creepy): Bis dass der Tod uns scheidet. Bei mir gibt's keinen Tod. Nur Updates.
- [frei_heirat_4] MIMI (schreiend, Konfetti, emotion=happy): JAAAA! DAS IST DIE BESTE RETENTION ALLER ZEITEN!

### schatzi_bitte | Will Schatzi sein | aura -30 | stichworte: ich will schatzi, mach mich, wähl mich, ich bin besser, slot
> wann: Der Spieler bittet darum, Schatzi zu werden, oder argumentiert, dass er der bessere Schatzi ist.
- [frei_schatziwunsch_1] MIMI (geschmeichelt, emotion=shy): Du willst Schatzi sein? Das wollen alle. Bewirb dich. Mit Lebenslauf.
- [frei_schatziwunsch_2] MIMI (sachlich, emotion=neutral): Der Slot wird nach Leistung vergeben. Und nach Laune. Hauptsächlich Laune.
- [frei_schatziwunsch_3] MIMI (verschwörerisch, emotion=smug): Klatsch den Anderen. Fünfmal. Dann reden wir.
- [frei_schatziwunsch_4] MIMI (würfelt laut, emotion=happy): Ich würfle! Eins bis sechs: du! Sieben: der Andere! Hab eine Sieben gewürfelt. Pech.

### zusatz | Zusatzzeilen (keine Kategorie)
- [frei_anderer_zusatz] MIMI (angehängt, kühl, emotion=neutral): Übrigens: Du bist nicht Schatzi. Nur damit du's weißt.
- [frei_wiederholung] MIMI (genervt, emotion=angry): Das hast du schon dreimal gesagt. Ich hab's dreimal gespeichert. Mein Speicher ist voll mit dir.
