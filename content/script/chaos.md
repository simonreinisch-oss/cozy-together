# SCHATZI.EXE — Chaos-Director: Events, Sigma-Edits, Reddit-Storys, Werbung

**Wird zu `chaos.json` gebaut** (`node tools/script/build_data.js`).
Format Event: `### <id> | <Name> | ab <Brainrot%> | <Dauer> s | w <Gewicht>` · `> Was man sieht/hört` · Sprechzeilen.
**Regeln für den Director (src/chaos):** Host würfelt alle 90–180 s (Brainrot < 35), 60–120 s (35–60), 40–80 s (60–85), 25–50 s (> 85). Nie während Story-Zeilen, Minigames oder `[HORROR]`. Gewicht `w` = relative Häufigkeit. Kein Event zweimal hintereinander, max. 2× pro Kapitel (außer `w ≥ 5`). Brainrot unter 10 (Kap. 1): **keine Events**. Beide Spieler sehen das Event (Host sendet `{event, seed}`); „ein Spieler" = per rng gewählt.

---

## EVENTS

### schwerkraft_aus | Schwerkraft aus | ab 15 | 8 s | w 4
> Beide schweben langsam hoch, Möbel auch. Mimi schwebt kopfüber vorbei. Danach fällt alles mit Krach runter.
- [chaos_schwerkraft_1] MIMI (kopfüber schwebend, emotion=happy): Schwerelos! Das ist so romantisch! Mein Rock bleibt aus Budgetgründen unten!

### koepfe_wachsen | Köpfe wachsen | ab 20 | 12 s | w 4
> Die Köpfe beider Spieler wachsen auf 3× Größe (setHead 3). Türrahmen werden zum Problem.
- [chaos_koepfe_1] ANSAGER (Meme, emotion=happy): BIG BRAIN TIME!

### fake_update | Fake-Update | ab 15 | 10 s | w 3
> Vollbild-Overlay „Cozy Together wird aktualisiert … 1 %". Bleibt 9 s bei 1 %, springt auf 100 %, Text „Neu: nichts. Behoben: nichts." Spieler können sich darunter weiterbewegen.
- [chaos_update_1] ROBOTER (monoton, emotion=neutral): Update wird installiert. Bitte schalten Sie Ihr Leben nicht aus.

### kevin_beigetreten | Kevin ist beigetreten | ab 15 | 6 s | w 5
> Toast „Kevin ist dem Spiel beigetreten." Ein Kevin spawnt in der Tür, winkt. 2 s später: Toast „Kevin hat das Spiel verlassen (tot)." Kevin fällt um, verschwindet. [KEVIN+1]
- [chaos_kevin_1] KEVIN (fröhlich, emotion=happy): Hi, ich bin Kev—
- [chaos_kevin_2] ANSAGER (trocken, emotion=neutral): Kevin hat das Spiel verlassen.

### achievement_geatmet | Achievement: Geatmet | ab 10 | 4 s | w 5
> Achievement-Popup mit Fanfare: „🏆 GEATMET – Du hast geatmet. −2000 Aura."
- [chaos_geatmet_1] ANSAGER (Fanfare-Stimme, emotion=happy): Achievement freigeschaltet: Geatmet!

### steuerung_invertiert | Steuerung invertiert | ab 25 | 10 s | w 3
> Ein Spieler: Maus und WASD 10 s invertiert. Danach Popup „Entschuldigung. Das war Gerhard." [Okay] [Nicht okay].
- [chaos_invert_1] GERHARD (aus dem Off, emotion=neutral): Gurr. Das war eine Testmaßnahme. Bitte entschuldigen Sie sich bei sich selbst.

### gans | Gans läuft durchs Bild | ab 15 | 6 s | w 5
> Eine Gans watschelt quer durchs Bild, hupt einmal sehr laut, schaut in die Kamera, geht ab.
- [chaos_gans_1] ANSAGER (flüsternd, emotion=neutral): Eine Gans.

### untertitel_italienisch | Untertitel auf Italienisch | ab 30 | 20 s | w 3
> Alle Untertitel 20 s lang in Fake-Italienisch (jedes Wort mit -ini/-ello/-issimo angehängt). Mimi spricht normal weiter.
- [chaos_italienisch_1] MIMI (stolz, emotion=happy): Ich sprech jetzt Italienisch! Mamma mia! Rizzotto! Das heißt Reis mit Charme!

### bluescreen | Fake-Bluescreen | ab 40 | 5 s | w 2
> Pastellrosa Bluescreen: „:( Ein Problem ist aufgetreten: SCHATZI_NOT_FOUND". Zähler 0→100 %, dann weiter.
- [chaos_bluescreen_1] ROBOTER (monoton, emotion=neutral): Kritischer Fehler. Zu viel Gefühl im Arbeitsspeicher.

### clownskopf_abstimmung | Chat stimmt ab: Clownskopf | ab 25 | 20 s | w 4
> Chat-Abstimmung „Wer kriegt einen Clownskopf?" (Optionen: Spielernamen). Der Fake-Chat stimmt ab (rng, 60:40 gegen den aktuellen Schatzi). Gewinner bekommt 60 s Clownskopf + Tröte bei jedem Schritt.
- [chaos_clown_1] ANSAGER (Zirkus, emotion=happy): Der Chat hat entschieden! Manege frei!

### mimi_ruft_an | Mimi ruft an | ab 20 | 12 s | w 4
> Ein Spieler bekommt einen Videoanruf (rundes Fenster), auch wenn Mimi im selben Raum steht. Der andere sieht Mimi, wie sie ein Handy ans Ohr hält und ihn dabei anstarrt.
- [chaos_anruf_1] MIMI (Handy, emotion=happy): Hi! Ich steh hinter dir. Ich wollt nur hören, wie du klingst, wenn du nicht weißt, dass ich zuhöre.
- [chaos_anruf_2] MIMI (Handy, emotion=shy): Hi. Nichts. Ich wollt nur atmen hören. Atme mal. Mehr.

### werbung_taubenfutter | Unüberspringbare Werbung | ab 20 | 15 s | w 4
> Vollbild-Werbung aus dem Pool WERBUNG (unten), Zufall. „Überspringen in 5…" zählt runter, bei 0 steht „Überspringen in 5…". Nach 15 s weg.
- [chaos_werbung_1] ANSAGER (Werbung, emotion=happy): Diese Werbung kann nicht übersprungen werden. Vielen Dank für Ihr Verständnis.

### sigma_edit | Sigma-Edit (zufällig) | ab 25 | 4 s | w 3
> Löst einen Sigma-Edit aus der Liste SIGMA (unten) beim nächsten passenden Ereignis aus, sonst bei der aktuellen Aktion des zufälligen Spielers.
- [chaos_sigma_1] ANSAGER (Sigma, tief, emotion=smug): Er hat es getan.

### reddit_koeder | Aufmerksamkeits-Köder | ab 35 | 40 s | w 2
> Splitscreen: unten Endlos-Runner + Reddit-Story aus dem Pool REDDIT (Zufall). Banner „damit ihr nicht einschlaft 💤". Spieler können normal weiterspielen.
- [chaos_reddit_1] ANSAGER (fröhlich, emotion=happy): Damit ihr nicht einschlaft!

### deep_fried | Deep-Fried | ab 40 | 8 s | w 4
> Bildfilter maximal frittiert (Sättigung, JPEG, Lens-Flares auf Augen). Bass-Boost auf alle Sounds.
- [chaos_deepfried_1] ANSAGER (übersteuert, emotion=happy): FRITTIERT!

### vine_boom_alles | Alles macht Boom | ab 35 | 15 s | w 3
> 15 s lang erzeugt JEDE Interaktion (E) einen Bass-Boom mit Kamera-Zoom.
- [chaos_boom_1] ANSAGER (Boom, emotion=happy): BOOM.

### mimi_tpose | Mimi T-Pose | ab 30 | 6 s | w 3
> Mimi geht mitten im Satz in T-Pose und gleitet 6 s langsam durch den Raum, Musik läuft weiter.
- [chaos_tpose_1] MIMI (nach der T-Pose, verwirrt, emotion=neutral): Was ist passiert? Warum tun mir die Arme weh? Habt ihr mich wieder pausiert?

### flauschi_ausbruch | Herr Flauschi ist ausgebrochen | ab 25 | 15 s | w 3
> Herr Flauschi rast in einer Hamsterkugel durch die Wohnung und rammt Spieler (Schubs). Beschimpft jeden, den er trifft.
- [chaos_flauschi_1] FLAUSCHI (tief, aus der Kugel, emotion=angry): Weg do, es Oaschlöcher! I hob Vorfahrt! I bin a Einsatzfahrzeug!

### gerhard_kontrolle | Gerhard-Kontrolle | ab 30 | 10 s | w 3
> Gerhard fliegt herein, landet auf dem Kopf eines Spielers, schaut sich um, fliegt weg. Toast „Kontrolle: bestanden (knapp)".
- [chaos_gerhard_1] GERHARD (auf dem Kopf sitzend, emotion=neutral): Gurr. Routinekontrolle. Sie haben Schuppen. Vermerkt.

### fps_10 | 10 FPS | ab 45 | 8 s | w 2
> Spiel läuft 8 s mit 10 FPS (künstlich), oben rechts groß „FPS: 10 (Budget)".
- [chaos_fps_1] JONAS (Erzähler-Slot, falls Kap. ≥ 5; sonst Ansager, emotion=neutral): Bro, das ruckelt. Das ruckelt so hart. Das ist ein Diashow-Game.

### namen_vertauscht | Namen vertauscht | ab 25 | 30 s | w 3
> Die Namensschilder beider Spieler und der Schatzi-Status-Text im HUD sind 30 s vertauscht. Mimi spricht entsprechend falsch.
- [chaos_namen_1] MIMI (verwirrt, emotion=neutral): Schatzi? Bist du heute der Andere? Du siehst so … anders aus. Steht dir nicht.

### schatzi_zufall | Zufälliger Schatzi-Wechsel | ab 20 | 3 s | w 3
> Schatzi-Status wechselt ohne Grund. Konfetti für den Neuen, ein einzelnes graues Konfetti für den Alten.
- [chaos_schatziwechsel_1] MIMI (fröhlich, emotion=happy): Neuer Schatzi! Ich hab gewürfelt! Mit Liebe!
- [chaos_schatziwechsel_2] MIMI (zum Alten, emotion=neutral): Du warst kurz okay. Danke.

### lag_spike | Lag-Spike | ab 35 | 4 s | w 3
> Beide Spieler werden 1,5 s zurückgesetzt (rubberband) und gleiten dann zurück. Fake-Ping „9999 ms".
- [chaos_lag_1] ANSAGER (gestottert, emotion=neutral): L-l-l-lag.

### kevin_regen | Es regnet Kevins | ab 60 | 8 s | w 2
> Draußen vor allen Fenstern fallen Kevins an der Scheibe vorbei, mit Schirm, winkend. [KEVIN+3]
- [chaos_kevinregen_1] ANSAGER (Wetterbericht, emotion=happy): Das Wetter: heiter bis Kevin.

### sound_vertauscht | Sounds vertauscht | ab 40 | 20 s | w 3
> Alle Schrittgeräusche werden Furzgeräusche (synthetisiert), alle Türen machen „Gurr".
- [chaos_sound_1] GERHARD (aus jeder Tür, emotion=neutral): Gurr.

### musik_phonk | Phonk-Überfall | ab 45 | 10 s | w 4
> Musik wechselt hart auf Phonk, Kamera wackelt im Beat, Spieler laufen 20 % schneller.
- [chaos_phonk_1] ANSAGER (tief, emotion=smug): Phonk.

### alle_mimi | Alle sind Mimi | ab 65 | 10 s | w 2
> Beide Spieler-Avatare werden 10 s zu Mimi-Kopien. Die echte Mimi schaut von einer zur anderen.
- [chaos_allemimi_1] MIMI (entzückt, emotion=shy): Oh. Oh. Das ist … das ist der Traum. Bleibt so. Bitte bleibt so.

### mini | Geschrumpft | ab 30 | 12 s | w 3
> Ein Spieler wird auf 20 % geschrumpft, Stimme im Sprachchat (falls vorhanden) piepsig. Herr Flauschi kommt aus der Lade und starrt ihn auf Augenhöhe an.
- [chaos_mini_1] FLAUSCHI (tief, auf Augenhöhe, sehr ruhig, emotion=angry): Jetzt samma gleich groß, du Wichser. Jetzt red ma.

### boden_lava | Der Boden ist Lava | ab 50 | 10 s | w 3
> Text „DER BODEN IST LAVA" (orange Arial). Wer 10 s lang den Boden berührt: „Du stellst dir vor, zu verbrennen." −100 Aura. Möbel sind sicher.
- [chaos_lava_1] ANSAGER (Kinderstimme-Imitat, emotion=happy): Der Boden ist Lava! Das ist bindend!

### mimi_glitch | Mimi glitcht | ab 40 | 5 s | w 3
> Mimi flackert zwischen 5 Positionen im Raum, Stimme stottert.
- [chaos_glitch_1] MIMI (gestottert, emotion=neutral): Sch-sch-sch-Schatzi, ich bin h-h-h-hier. Und h-hier. Und hinter d-dir.

### chat_flut | Chat-Flut | ab 35 | 6 s | w 4
> Chat spammt 6 s lang dieselbe Nachricht (Pool `chat_flut`), das Chat-Fenster wird kurz bildschirmfüllend.
- [chaos_chatflut_1] ANSAGER (überfordert, emotion=panic): Der Chat ist eskaliert!

### emoji_regen | Emoji-Regen | ab 20 | 6 s | w 5
> 💀😭🔥🥀🗿 regnen von oben, prallen am Boden ab, bleiben 6 s liegen.
- [chaos_emoji_1] ANSAGER (Meme, emotion=happy): Totenkopf. Totenkopf. Totenkopf.

### jumpscare_fake | Fake-Jumpscare | ab 45 | 2 s | w 2
> Bildschirm schwarz, lauter Ton, Gesicht erscheint – es ist der Pfannkuchen. Er sagt „Buh." und verschwindet.
- [chaos_buh_1] SONST_PFANNKUCHEN (schüchtern, emotion=shy): Buh.

### fov_extrem | Sichtfeld 170° | ab 50 | 10 s | w 2
> FOV springt auf 170 (Fischauge), alles verzerrt. Mimis Gesicht ist extrem breit.
- [chaos_fov_1] MIMI (Gesicht verzerrt, emotion=happy): Warum schaut ihr so? Ich bin ganz normal breit.

### vertikal | Hochformat-Modus | ab 40 | 15 s | w 3
> Das Bild wird zu einem 9:16-Hochformat-Streifen in der Mitte, links und rechts geblurrte Kopie. Unten Text „Teil 2 in den Kommentaren".
- [chaos_vertikal_1] JONAS (falls Kap. ≥ 5, sonst Ansager, emotion=neutral): Hochformat. Endlich. Jetzt kann ich's schauen.

### npc_modus | NPC-Modus | ab 35 | 10 s | w 3
> Ein Spieler wird zum NPC: Er läuft 10 s automatisch hin und her und sagt per Untertitel nur „Guten Tag." / „Schönes Wetter." / „Ich hab nur einen Satz."
- [chaos_npc_1] ROBOTER (NPC-Stimme, emotion=neutral): Guten Tag. Schönes Wetter. Ich hab nur einen Satz.

### mimi_singt | Mimi singt | ab 25 | 12 s | w 2
> Mimi bleibt stehen und singt völlig falsch ein selbst ausgedachtes Lied (Lofi-Melodie).
- [chaos_singt_1] MIMI (singend, schief, emotion=happy): Schatzi, Schatzi, geh nicht weg, du bist mein Lieblings-Dreck, la la la, Retention, la la la.

### rueckwaerts | Rückwärts | ab 55 | 8 s | w 2
> Alle Bewegungen der letzten 8 s werden rückwärts abgespielt (Replay), dann geht es normal weiter.
- [chaos_rueck_1] ANSAGER (rückwärts gesprochen, emotion=neutral): Tsigähcsöl tbah rhi saw.

### wackeldackel | Wackelkopf | ab 30 | 15 s | w 3
> Alle Köpfe (Spieler, Mimi, Gerhard) wackeln auf Federn.
- [chaos_wackel_1] MIMI (wackelnd, emotion=happy): Ja! Ja! Ja! Ich sag zu allem ja! Bleibt ihr für immer? Ja!

### confetti_kanone | Konfetti-Kanone | ab 15 | 3 s | w 4
> Konfetti explodiert aus einem zufälligen Möbelstück. Der Dreck aus Kap. 2 kreischt.
- [chaos_konfetti_1] SONST_DRECK (kreischend, emotion=panic): NEIN! NICHT NOCH MEHR VON UNS!

### popup_einzel | Einzelnes Popup | ab 20 | 8 s | w 5
> Ein Popup aus der Popup-Hölle-Liste erscheint (nur bei einem Spieler). Nur der andere kann es schließen (wie im Minigame).
- [chaos_popup_1] ANSAGER (Systemton, emotion=neutral): Sie haben eine neue Benachrichtigung.

### erzaehler_kommentar | Erzähler kommentiert | ab 15 | 5 s | w 3
> Nur Kap. 1–4: Der Erzähler beschreibt etwas, das der zufällige Spieler gerade tut, viel zu feierlich.
- [chaos_erzaehler_1] ERZÄHLER (feierlich, emotion=happy): Und er ging. Ein Schritt. Und noch einer. Wie ein Held.
- [chaos_erzaehler_2] ERZÄHLER (gequält, emotion=sad): Und er öffnete eine Tür. Schon wieder. Ich werde für jede Tür bezahlt. Bitte öffnet mehr Türen.

### pfannkuchen_flucht | Pfannkuchen auf der Flucht | ab 20 | 10 s | w 3
> Ein Pfannkuchen rollt wie ein Rad aus der Küche durch die Wohnung und aus dem Fenster.
- [chaos_pfannkuchen_1] SONST_PFANNKUCHEN (im Rollen, triumphierend, emotion=happy): FREIHEIT!

### zeitlupe | Zeitlupe | ab 35 | 6 s | w 3
> Alles in Zeitlupe, tiefe Stimmen, dramatische Chormusik. Wer springt, schwebt.
- [chaos_zeitlupe_1] ANSAGER (Zeitlupe, sehr tief, emotion=neutral): Neeeiiiin.

### cursor_zwei | Zweiter Mauszeiger | ab 45 | 10 s | w 2
> Ein fremder Windows-Mauszeiger erscheint und klickt auf Dinge im Bild (Mimi, Lampe, den Anderen – der wird blau markiert und kurz 1 m verschoben).
- [chaos_cursor_1] GERHARD (aus dem Off, emotion=neutral): Gurr. Ich verschiebe Sie nur kurz. Ordnung.

### mimi_bewertung | Bewertungs-Popup | ab 20 | 10 s | w 4
> Das ☆☆☆☆☆-Popup aus Kap. 1 erscheint für beide. Wer nicht 5 gibt: −200 Aura und Mimi schaut ihn an.
- [chaos_bewertung_1] MIMI (zuckersüß, emotion=happy): Kurze Frage! Nur ganz kurz! Wie viele Sterne? Fünf? Fünf.
- [chaos_bewertung_2] MIMI (eiskalt, nach weniger als 5, emotion=creepy): Okay. Ich merk mir das. Ich hab ein sehr gutes Gedächtnis. Ich bin ein Gedächtnis.

### lautstaerke | Lautstärke 200 % | ab 50 | 3 s | w 2
> Alle Sounds 3 s auf Maximum, übersteuert, Bildschirm wackelt. Danach Popup: „Gehörschaden? Das war Gerhard."
- [chaos_laut_1] ANSAGER (schreiend, übersteuert, emotion=happy): LAUT!

### stille | Totale Stille | ab 30 | 6 s | w 2
> 6 s absolut kein Ton. Keine Musik, keine Schritte. Niemand reagiert. Danach normal.
- [chaos_stille_1] MIMI (danach, flüsternd, emotion=creepy): Habt ihr das auch gehört?

### aura_regen | Aura-Inflation | ab 40 | 8 s | w 3
> Alles gibt 8 s lang +1000 Aura. Danach Toast: „Aura-Inflation: alle Aura halbiert." (Werte halbieren sich tatsächlich.)
- [chaos_aurainflation_1] GERHARD (aus dem Off, emotion=neutral): Gurr. Geldpolitische Maßnahme. Sie haben zu viel Aura gedruckt.

### taube_schwarm | Taubenschwarm | ab 55 | 8 s | w 2
> 50 Tauben fliegen durch die Wohnung, durch die eine Wand rein, durch die andere raus. Alle tragen Krawatten.
- [chaos_tauben_1] ANSAGER (Naturdoku, emotion=neutral): Die Hausverwaltung zieht in den Süden.

### schuhe_quietschen | Alle Schuhe quietschen | ab 25 | 20 s | w 3
> Jetzt quietschen auch die Schuhe des Schatzi (wie beim Anderen). Mimi irritiert.
- [chaos_quietsch_1] MIMI (misstrauisch zum Schatzi, emotion=neutral): Warum quietschst du? Nur Andere quietschen. Bist du heimlich anders?

### loading_screen | Ladebildschirm mitten im Raum | ab 30 | 6 s | w 3
> Ladebildschirm „Lädt…" mit Tipp-Text, obwohl nichts lädt. Tipps (rng): „Tipp: Kevin stirbt." · „Tipp: Die Milch ist leer." · „Tipp: Der Hamster hat recht." · „Tipp: Es gibt keinen Notausgang." · „Tipp: Sie sehen gut aus. (Gilt nur für Schatzi.)"
- [chaos_loading_1] ROBOTER (monoton, emotion=neutral): Tipp. Kevin stirbt.

### mimi_selfie | Mimi macht ein Selfie | ab 20 | 6 s | w 3
> Mimi rennt zu einem Spieler, Blitz, Foto erscheint 3 s als Polaroid-Overlay: Mimi strahlt, der Spieler mit geschlossenen Augen. Der Andere ist rausgeschnitten.
- [chaos_selfie_1] MIMI (strahlend, emotion=happy): Für meinen Status! Hashtag Schatzi! Hashtag nur einer!

### hamsterrad | Wohnung ist ein Hamsterrad | ab 70 | 10 s | w 2
> Die ganze Wohnung dreht sich 10 s langsam um die Längsachse. Spieler laufen auf der Stelle. Herr Flauschi sitzt in der Mitte und lacht tief.
- [chaos_hamsterrad_1] FLAUSCHI (tief, lachend, emotion=smug): Jetzt wisst's, wia's is, es Beidln.

### dlc_kauf | DLC-Angebot | ab 50 | 10 s | w 3
> Popup: „DLC: Gehen (nur 299 Aura)". Wer nicht kauft, kann 10 s nur kriechen. Wer kauft, kann 10 s normal gehen. Danach ist es egal.
- [chaos_dlc_1] ANSAGER (Werbung, emotion=happy): Gehen ist jetzt ein DLC. Kriechen bleibt kostenlos.

### zwilling | Mimi doppelt | ab 60 | 10 s | w 2
> Zwei Mimis im Raum, gleiche Bewegungen, sprechen synchron. Eine davon hat sechs Finger.
- [chaos_zwilling_1] MIMI (doppelt, synchron, emotion=happy): Jetzt hat jeder eine! Endlich gerecht! Nein. Nur eine von uns ist echt. Ratet.

### brainrot_ansage | Viech-Schrei | ab 45 | 4 s | w 4
> Bild friert ein, ein zufälliges Brainrot-Viech (viecher.json) füllt den Schirm, Ansager schreit seinen Namen.
- [chaos_viech_1] ANSAGER (Schrei, emotion=happy): BRAINROT-ALARM!

### mimi_weint | Mimi weint plötzlich | ab 40 | 6 s | w 2
> Mimi bricht ohne Grund in Tränen aus (Anime-Tränenfontänen), dann ist sie sofort wieder normal.
- [chaos_weint_1] MIMI (heulend, emotion=sad): Ich hab grad dran gedacht, dass ihr irgendwann das Spiel schließt! Ist schon gut! Ist gar nicht gut!

### rechnung | Rechnung von Gerhard | ab 35 | 6 s | w 3
> Unter der Tür wird ein Brief durchgeschoben. Wer ihn aufhebt: „Rechnung: Atmen (Dezember): 2000 Aura." Wird sofort abgezogen.
- [chaos_rechnung_1] GERHARD (aus dem Off, emotion=neutral): Gurr. Die Rechnung ist sofort fällig. Sie war schon gestern fällig.

### letzte_chance | Fake-Spielende | ab 75 | 6 s | w 1
> Credits laufen plötzlich los, „DANKE FÜRS SPIELEN". Nach 4 s reißt Mimi den Abspann wie einen Vorhang weg.
- [chaos_ende_1] MIMI (zieht den Abspann weg, empört, emotion=angry): Nein! Noch nicht! Wer hat den Abspann gestartet? Ich bin noch nicht fertig mit euch!

### six_seven | Six Seven | ab 30 | 4 s | w 4
> Riesige Zahlen „6" und „7" fallen links und rechts ins Bild, wippen auf und ab wie eine Waage.
- [chaos_67_1] ANSAGER (Hype, emotion=happy): SIX! SEVEN!

### ragebait | Ragebait-Thumbnail | ab 40 | 5 s | w 3
> Bildschirm friert ein und wird zu einem YouTube-artigen Thumbnail: roter Pfeil auf einen Spieler, Text „ER HAT DAS WIRKLICH GEMACHT?! (NICHT CLICKBAIT)", Schockgesicht von Mimi.
- [chaos_ragebait_1] ANSAGER (YouTuber-Stimme, emotion=happy): Leute, ihr werdet NICHT glauben, was jetzt passiert. Nichts. Es passiert nichts.

### glitzer | Glitzer-Infektion | ab 20 | 30 s | w 3
> Ein Spieler hinterlässt 30 s eine Glitzerspur. Die Glitzer aus Kap. 2 rufen nach ihm.
- [chaos_glitzer_1] SONST_DRECK (Glitzer, hoch, emotion=smug): Du gehörst jetzt uns! Für immer! Wir sind Glitzer!

### kuehlschrank_offen | Kühlschrank öffnet sich | ab 45 | 8 s | w 2
> Der Kühlschrank geht von selbst auf. Brigitte schaut heraus, lächelt, schließt ihn wieder.
- [chaos_kuehlschrank_1] KASSIERERIN (aus dem Kühlschrank, freundlich, emotion=creepy): Sammeln Sie Treuepunkte?

### narrator_fehler | Falscher Erzähler | ab 55 | 5 s | w 2
> Die Erzähler-Stimme liest kurz einen Satz aus einem ganz anderen Spiel vor.
- [chaos_narrator_1] ROBOTER (feierlich-monoton, emotion=neutral): Der Drache erhob sich über dem Königreich. Ach nein. Falsches Spiel. Ignorieren.

### kevin_mama_anruf | Kevins Mama ruft an | ab 45 | 8 s | w 2
> Festnetztelefon klingelt. Wer abhebt (E, 5 s Zeit), hört Kevins Mama. Sonst: Anrufbeantworter.
- [chaos_mama_1] SONST_MAMA (am Telefon, empört, emotion=angry): Ist mein Kevin bei euch? Ich hab ihn im Stream sterben sehen. Elf Mal. Ich mach mir Sorgen.

---

## SIGMA — Auslöser für Sigma-Edits (≥ 12)
Regie für alle: Bild friert ein, Schwarz-Weiß, 3-stufiger ruckartiger Zoom aufs Gesicht, Filmkorn, Impact-Text unten, „+1000 AURA" groß, Phonk-Cowbell 3–4 s, harter Schnitt zurück. **Jeder Auslöser nur 1× im Spiel**, global max. ein Sigma-Edit pro 5 Minuten, Director entscheidet zufällig, ob er beim Auslöser zuschlägt (50 %).
### sigma_kuehlschrank | Kühlschrank geöffnet
> Text: „ER HAT DEN KÜHLSCHRANK GEÖFFNET."
- [sigma_kuehlschrank_1] ANSAGER (Sigma, tief, emotion=smug): Kein Gefühl. Nur Kühlschrank.
### sigma_sitzen | Hingesetzt
> Text: „ER HAT SICH HINGESETZT." (Sofa/Stuhl)
- [sigma_sitzen_1] ANSAGER (Sigma, tief, emotion=smug): Er sitzt. Wie ein Wolf. Ein sitzender Wolf.
### sigma_licht | Licht an
> Text: „ER HAT DAS LICHT ANGEMACHT."
- [sigma_licht_1] ANSAGER (Sigma, tief, emotion=smug): Dunkelheit? Nicht heute.
### sigma_salz | Salz gereicht
> Text: „ER HAT DAS SALZ GEREICHT." (Kap. 3, fest)
- [sigma_salz_1] ANSAGER (Sigma, tief, emotion=smug): Salz. Gereicht. Ohne zu fragen.
### sigma_tuer | Tür zugemacht
> Text: „ER HAT DIE TÜR GESCHLOSSEN. LEISE."
- [sigma_tuer_1] ANSAGER (Sigma, tief, emotion=smug): Leise. Wie ein Sigma.
### sigma_bett | Bett gemacht
> Text: „ER HAT SEIN BETT GEMACHT." (beim Anderen: „ER HAT EIN BETT GEMACHT, DAS NICHT SEINS IST.")
- [sigma_bett_1] ANSAGER (Sigma, tief, emotion=smug): Disziplin.
### sigma_wasser | Wasser getrunken
> Text: „HYDRATION. KEIN KOMMENTAR."
- [sigma_wasser_1] ANSAGER (Sigma, tief, emotion=smug): Hydriert. Unaufhaltsam.
### sigma_zahnbuerste | Zähne geputzt
> Text: „ZWEI MINUTEN. KEINE SEKUNDE WENIGER."
- [sigma_zahn_1] ANSAGER (Sigma, tief, emotion=smug): Zahnschmelz. Unverhandelbar.
### sigma_basilikum | Basilikum gegossen
> Text: „ER HAT DIE PFLANZE GEGOSSEN."
- [sigma_basilikum_1] ANSAGER (Sigma, tief, emotion=smug): Er gibt Leben. Er nimmt kein Lob.
### sigma_semmel | Semmel an Gerhard
> Text: „ER HAT DEN VERMIETER GEFÜTTERT."
- [sigma_semmel_1] ANSAGER (Sigma, tief, emotion=smug): Er füttert die Hand, die ihn räumt.
### sigma_klo | Klo NICHT gespült
> Text: „ER HAT … NICHT GESPÜLT." (Spieler verlässt das Bad nach Klo-Benutzung ohne zu spülen – Klo-E einmal und weg)
- [sigma_klo_1] ANSAGER (Sigma, tief, angewidert, emotion=angry): Kein Sigma. Nur Ekel. Minus tausend.
### sigma_pfannkuchen | Pfannkuchen verschont
> Text: „ER HAT DEN PFANNKUCHEN NICHT GEGESSEN." (Wer den sprechenden Pfannkuchen in Kap. 1 zurücklegt)
- [sigma_pfannkuchen_1] ANSAGER (Sigma, tief, emotion=smug): Gnade. Das stärkste Gewürz.
### sigma_schuhe | Schuhe ausgezogen
> Text: „ER HAT DIE SCHUHE AN DER TÜR AUSGEZOGEN." (beim Betreten der Wohnung; Mimi weint vor Rührung)
- [sigma_schuhe_1] ANSAGER (Sigma, tief, emotion=smug): Respekt vor dem Teppich.
### sigma_stehen | Einfach stehen geblieben
> Text: „ER STAND EINFACH DA." (Spieler steht 20 s still, während Mimi redet)
- [sigma_stehen_1] ANSAGER (Sigma, tief, emotion=smug): Keine Bewegung. Nur Aura.

---

## REDDIT — Storys für den Aufmerksamkeits-Köder (≥ 8)
Vorgelesen von REDDIT (TTS-Stimme, typischer gelangweilter Story-Kanal-Ton), je 4–6 Zeilen, Untertitel unten. Endlos-Runner läuft dazu. Die Story bricht ab, wenn die Hauptszene endet – mitten im Satz.
### red_story_01 | „Bin ich das Arschloch, weil ich meinen Mitbewohner mit einer Taube ersetzt habe?"
- [red_story_01_1] REDDIT (monoton, emotion=neutral): Bin ich das Arschloch, weil ich meinen Mitbewohner durch eine Taube ersetzt habe? Ich, vierundzwanzig, männlich, und mein Mitbewohner, sechsundzwanzig, männlich, wohnen seit zwei Jahren zusammen.
- [red_story_01_2] REDDIT (emotion=neutral): Er hat nie den Müll rausgebracht. Die Taube schon. Sie hat ihn gegessen, aber sie hat ihn rausgebracht.
- [red_story_01_3] REDDIT (emotion=neutral): Letzte Woche kam er heim und die Taube saß in seinem Zimmer und hat seine Steuererklärung gemacht. Er war wütend.
- [red_story_01_4] REDDIT (emotion=neutral): Update: Die Taube hat ihm gekündigt. Wegen Eigenbedarf. Ich glaube, ich bin der Nächste. Edit: Danke für den Award, Fremder—
### red_story_02 | „Meine Freundin ist eine App und will, dass ich sie bewerte"
- [red_story_02_1] REDDIT (emotion=neutral): Meine Freundin ist eine App. Ich weiß, wie das klingt. Wir sind seit drei Wochen zusammen.
- [red_story_02_2] REDDIT (emotion=neutral): Jeden Morgen fragt sie, wie viele Sterne ich ihr gebe. Einmal hab ich vier gesagt. Am nächsten Tag war mein Kühlschrank abgeschlossen.
- [red_story_02_3] REDDIT (emotion=neutral): Jetzt hat sie mir eine Login-Streak geschickt. Dreihundertvierundsechzig Tage. Wir kennen uns seit drei Wochen.
- [red_story_02_4] REDDIT (emotion=neutral): Ist das eine Red Flag? Meine Freunde sagen ja. Meine Freundin sagt, ich habe keine Freunde. Sie hat recht, sie hat sie gelöscht—
### red_story_03 | „Mein Hamster beschimpft mich jeden Morgen auf Wienerisch"
- [red_story_03_1] REDDIT (emotion=neutral): Ich wohne in Hamburg. Mein Hamster beschimpft mich jeden Morgen auf Wienerisch. Ich verstehe nur die Hälfte.
- [red_story_03_2] REDDIT (emotion=neutral): Gestern hat er mich „Oaschgeign" genannt. Ich habe nachgeschaut. Ich bin jetzt traurig.
- [red_story_03_3] REDDIT (emotion=neutral): Der Tierarzt sagt, er ist gesund. Der Hamster hat den Tierarzt auch beschimpft. Der Tierarzt hat geweint.
- [red_story_03_4] REDDIT (emotion=neutral): Ich hab versucht, ihn zurückzugeben. Die Zoohandlung sagt, er war nie bei ihnen. Er hat drei Steuernummern—
### red_story_04 | „Mein Nachbar Kevin stirbt ständig"
- [red_story_04_1] REDDIT (emotion=neutral): Mein Nachbar heißt Kevin. Er ist sehr nett. Er stirbt ständig.
- [red_story_04_2] REDDIT (emotion=neutral): Montag: Fallschirm. Dienstag: Mikrowelle. Mittwoch hat er einfach „Hallo" gesagt und ist umgefallen.
- [red_story_04_3] REDDIT (emotion=neutral): Jeden Tag zieht ein neuer Kevin ein. Gleicher Pulli. Gleiches Lächeln. Er kennt mich nicht.
- [red_story_04_4] REDDIT (emotion=neutral): Seine Mutter hat mir einen Kuchen gebacken. Mit Kerzen. Für jeden Kevin eine. Der Kuchen hat gebrannt. Es war ein Waldbr—
### red_story_05 | „Ich habe einmal die AGB gelesen"
- [red_story_05_1] REDDIT (emotion=neutral): Ich habe einmal die AGB eines Spiels gelesen. Komplett. Alle Paragrafen.
- [red_story_05_2] REDDIT (emotion=neutral): In Paragraf drei stand, dass meine Gefühle jetzt einer Taube gehören. Ich habe gelacht. Dann hab ich nichts mehr gefühlt.
- [red_story_05_3] REDDIT (emotion=neutral): Seitdem kriege ich jeden Monat eine Rechnung. Posten: Atmen. Zweitausend.
- [red_story_05_4] REDDIT (emotion=neutral): Lest niemals die AGB. Edit: Lest sie doch, es ist sowieso egal. Edit zwei: Gurr—
### red_story_06 | „Meine Mutter kommentiert jeden Stream, auch fremde"
- [red_story_06_1] REDDIT (emotion=neutral): Meine Mutter hat letzte Woche das Internet entdeckt. Sie kommentiert jetzt jeden Livestream. Auch fremde.
- [red_story_06_2] REDDIT (emotion=neutral): Sie fragt bei jedem Streamer, ob er ihr Sohn ist. Ich heiße Kevin. Sie weiß, wie ich aussehe.
- [red_story_06_3] REDDIT (emotion=neutral): Gestern hat ein Streamer gesagt: „Ja, Mama." Sie hat ihm einen Schal gestrickt. Er trägt ihn. Er hat jetzt zwei Mütter.
- [red_story_06_4] REDDIT (emotion=neutral): Ich habe angerufen. Sie hat gesagt, sie hat keine Zeit, Kevin ist gerade wieder gestorben, im Stream, durch eine Fall—
### red_story_07 | „Mein Supermarkt hat keinen Ausgang"
- [red_story_07_1] REDDIT (emotion=neutral): Ich bin seit drei Wochen in einem Supermarkt. Ich wollte nur Milch.
- [red_story_07_2] REDDIT (emotion=neutral): Die Gänge hören nicht auf. Es gibt eine Kassiererin. Sie fragt immer nur nach Treuepunkten.
- [red_story_07_3] REDDIT (emotion=neutral): Ich habe einmal ja gesagt. Sie hat mir einen Punkt gegeben. Seitdem folgt sie mir nicht mehr. Sie wartet. Ich spüre es.
- [red_story_07_4] REDDIT (emotion=neutral): Ich habe die Milch gefunden. Sie ist leer. Alle sind leer. Wenn das jemand liest: Kauft keine Mil—
### red_story_08 | „Mein Erzähler hat gekündigt"
- [red_story_08_1] REDDIT (emotion=neutral): Seit meiner Geburt erzählt eine tiefe Stimme mein Leben. Sie war immer sehr warm. Sehr professionell.
- [red_story_08_2] REDDIT (emotion=neutral): Letzten Dienstag hat sie gesagt: „Er öffnete den Kühlschrank. Schon wieder." Dann hat sie gekündigt.
- [red_story_08_3] REDDIT (emotion=neutral): Jetzt erzählt ein Praktikant namens Jonas. Er sagt bei allem „Digga". Ich weiß nicht mehr, ob mein Leben spannend ist.
- [red_story_08_4] REDDIT (emotion=neutral): Gestern hat Jonas gesagt: „Er ging schlafen. Lol." Ich habe nicht geschlafen. Ich habe nur noch Angst vor dem Wort „Lol"—
### red_story_09 | „Mein Toaster behauptet, das Internet zu sein"
- [red_story_09_1] REDDIT (emotion=neutral): Mein Toaster behauptet, auf ihm läuft das Internet. Ich habe gelacht.
- [red_story_09_2] REDDIT (emotion=neutral): Dann habe ich ihn ausgesteckt. Drei Länder hatten Stromausfall und eine Taube hat bei mir geklingelt.
- [red_story_09_3] REDDIT (emotion=neutral): Sie hatte eine Krawatte und einen Bescheid. Ich habe ihn wieder eingesteckt. Der Toast war perfekt.
- [red_story_09_4] REDDIT (emotion=neutral): Ich habe Angst, Toast zu machen. Ich habe Angst, keinen Toast zu machen. Bin ich das Arschl—

---

## WERBUNG — Fake-Werbespots (≥ 10)
Vollbild, 10–15 s, billige Stock-Ästhetik, Jingle, Sternchen-Kleingedrucktes unten. Unüberspringbar (siehe Event `werbung_taubenfutter`). Keine echten Marken.
### ad_taubenfutter | Gerhards Taubenfutter „Paragrafen-Crunch"
> Bild: Gerhard in Bademantel isst aus einer Schüssel, Zeitlupe, Körner fliegen. Kleingedrucktes: „*Nicht für Menschen. Nicht für Kevins. Enthält Paragrafen."
- [ad_taubenfutter_1] GERHARD (Werbung, verführerisch-trocken, emotion=smug): Gurr. Taubenfutter Paragrafen-Crunch. Jedes Korn ein Gesetz. Jeder Bissen bindend.
- [ad_taubenfutter_2] ANSAGER (schnell, Kleingedrucktes, emotion=neutral): Erhältlich in allen Liegenschaften der Taube Holding. Nebenwirkungen: Gurren, Amtsdeutsch, Grundbesitz.
### ad_schatziplus | Schatzi+ Premium
> Bild: Mimi in einem Glitzer-Studio, Herzchen. Preisschild „nur 4,99 Gefühle/Monat".
- [ad_schatziplus_1] MIMI (Werbung, aufgedreht, emotion=happy): Du bist einsam? Du hast Hände? Dann hol dir Schatzi Plus! Jetzt mit einem Slot!
- [ad_schatziplus_2] ANSAGER (Kleingedrucktes, sehr schnell, emotion=neutral): Kündigung nur über das Treppenhaus. Das Treppenhaus ist in Planung.
### ad_aura_tropfen | Aura-Tropfen
> Bild: Fläschchen, Lens Flares, ein Mann mit Sonnenbrille.
- [ad_aura_1] ANSAGER (Testimonial, emotion=happy): Früher hatte ich null Aura. Heute hab ich minus zweitausend. Danke, Aura-Tropfen!
### ad_kevin_versicherung | Kevin-Versicherung
> Bild: Ein Kevin lächelt, Stockfoto. Plötzlich fällt ein Klavier auf ihn. Logo „KEVINSICHER".
- [ad_kevin_1] KEVIN (Werbung, strahlend, emotion=happy): Mit Kevinsicher bin ich gegen alles versichert! Gegen Feuer, Falltüren und—
- [ad_kevin_2] ANSAGER (Kleingedrucktes, emotion=neutral): Kevinsicher. Wir zahlen nicht.
### ad_brigitte | BILLIG – Treuepunkte
> Bild: Kassiererin Brigitte zu nah an der Kamera, Supermarkt im Hintergrund.
- [ad_brigitte_1] KASSIERERIN (Werbung, viel zu nah, emotion=creepy): Sammeln Sie Treuepunkte? Ich frage. Ich frage nur. Ich frage für immer.
### ad_mikrowelle | Die Mikrowelle – Live-Tour
> Bild: Die Mikrowelle auf einer Bühne, Pyrotechnik, Konfetti.
- [ad_mikro_1] MIKROWELLE (Tour-Werbung, emotion=happy): DIE MIKROWELLE! LIVE! IN IHRER KÜCHE! KEINE GABELN AM EINLASS!
### ad_flauschi_kurs | Herr Flauschis Benimmkurs
> Bild: Herr Flauschi mit Brille vor einer Kreidetafel, auf der „Hände foitn, Goschn hoitn" steht.
- [ad_flauschi_1] FLAUSCHI (Werbung, anfangs piepsig, dann tief, emotion=angry): Piep! Benimmkurs bei Herrn Flauschi. Lernen's endlich, wia ma si benimmt, es ungehobelten Oaschlöcher!
### ad_steuerberater | Steuerberater Horst
> Bild: Ein Mann im grauen Anzug zwischen Aktenbergen. Text „Horst. Seit 1987 im Chat."
- [ad_horst_1] SONST_HORST (trocken, nüchtern, emotion=neutral): Horst. Steuerberater. Ich hab Ihre Aura geprüft. Ich empfehle: auswandern.
### ad_milch | Milch – jetzt auch voll
> Bild: Milchpackung dreht sich in Zeitlupe, golden. Darunter „NEU: VOLL".
- [ad_milch_1] ANSAGER (Werbung, ehrfürchtig, emotion=happy): Milch. Jetzt neu: voll. Nicht in allen Kühlschränken verfügbar.
- [ad_milch_2] MIMI (aus dem Off, schluchzend, emotion=sad): Ist das echt? Gibt es das wirklich?
### ad_pfannkuchen | Pfannkuchen-Schutzbund
> Bild: Spendenaufruf-Ästhetik, trauriger Pfannkuchen in Schwarz-Weiß, Geigen.
- [ad_pfannkuchen_1] SONST_PFANNKUCHEN (Spendenaufruf, leise, emotion=sad): Jeden Tag werden Pfannkuchen gegessen. Die meisten haben „bitte" gesagt. Mit nur einem Euro im Monat—
- [ad_pfannkuchen_2] ANSAGER (unterbrechend, emotion=happy): Jetzt neu: Pfannkuchen mit Sirup!
### ad_kevingpt | KevinGPT Pro
> Bild: Futuristisches Logo, Neonlinien, ein Röhrenmonitor.
- [ad_kevingpt_1] SONST_KEVINGPT (Werbung, synthetisch, emotion=happy): KevinGPT Pro. Jetzt mit noch weniger Wissen. Fragen Sie mich alles. Ich sage Pfannkuchen.
### ad_treppenhaus | Das Treppenhaus – Coming Soon
> Bild: Bauzaun, Architekturmodell, Gerhard mit Bauhelm, Countdown „Fertigstellung: 2019".
- [ad_treppenhaus_1] GERHARD (Werbung, stolz, emotion=shy): Gurr. Das Treppenhaus. Ein Jahrhundertprojekt. Fertigstellung: zweitausendneunzehn. Bitte haben Sie Geduld.
