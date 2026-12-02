# SCHATZI.EXE — Drehbuch-Übersicht

**Build:** `node tools/script/build_lines.js --stats && node tools/script/build_data.js` (lines.json, interactions.json, chaos.json, mimi_freitext.json) · `python3 tools/script/chat_src.py` (chat.json) · `python3 tools/script/viecher_src.py` (viecher.json + viecher.md).
**Dateien:** `chapters/c1.md` (inkl. Lobby c0) … `c9.md` (inkl. Enden + Credits/Awards) · `minigames.md` · `hub.md` · `chaos.md` · `chat.json` · `viecher.json` · `mimi_freitext.md` · `kevingpt.md` · `research.md`.

## 1. Zeitplan (≈ 90 min)
| Abschnitt | Min | Brainrot | Minigames | Kevin-Tod |
|---|---|---|---|---|
| c0 Lobby | 1 | 0 | – | – |
| c1 Ein ganz normaler Morgen | 10 | 0→10 | fruehstueck | #1 erschossen („Buddy") |
| Hub 1 | 2 | 10 | – | – |
| c2 Wer ist Schatzi? | 10 | 10→20 | quiz_schatzi_oder_schrott, putzbattle | #2 Falltür (richtige Antwort) |
| Hub 2 | 2 | 20 | – | – |
| c3 Date Night | 9 | 20→30 | zeichnen, mikrowellen_roulette | #3 flambiert |
| c4 BILLIG-Backrooms | 10 | 30→45 | einkaufswagen, pfandautomat, sb_kasse | #4 „−50 %"-Schild |
| Hub 3 | 2 | 45 | – | – |
| c5 Das Amt | 10 | 45→55 | formular_a38, stempeln | #5 „VERSTORBEN"-Stempel |
| Hub 4 | 1 | 55 | – | – |
| c6 Kein Budget mehr | 9 | 55→70 | wuerfel_obby, popup_hoelle | #6 Papierkorb, #6b KevinGPT-Absturz |
| c7 Mimi dreht durch | 9 | 70→85 | aura_battle | #7 Schlüsseldienst (Mimi) |
| c8 Kevin-Himmel | 7 | 85→90 | kevin_tribunal | #8 Blitz im Himmel, #9 Kevin #1 zum 2. Mal |
| c9 Gerhard + Ende | 9 | 90→100 | gerhard_boss | Kevin-Armee (~20) |
| Credits/Awards | 2 | – | – | Ende B: Spieler werden Kevins |
| **Summe** | **≈ 92** (Kapitel 82 + Hub 7 + Lobby 1 + Credits 2; Kapitelzeiten inkl. Minigames. Die Zeitangaben in den Kapiteldateien sind etwas großzügiger – Minigames bei Zeitnot kürzen: Quiz 6 statt 8 Fragen, Mikrowelle 3 statt 5 Runden.) | | | |

## 2. Running Gags (mit Stellen)
- **Kevin stirbt**: c1 Buddy-Schuss · c2 Falltür · c3 Flambé · c4 −50 % · c5 Stempel · c6 Papierkorb + KevinGPT · c7 Mimi schießt · c8 Blitz + Kevin #1 erneut („Buddy") · c9 Armee vom Dach gefegt · Ende B Spieler = Kevins · Chaos `kevin_beigetreten`, `kevin_regen` · Hub `klingel`, `roter_knopf` 16, `kevin_umriss`. Jeder Tod: Mimi-Zeile + Erzähler/Jonas/Roboter + mama_von_kevin (Übersicht am Ende jeder Kapiteldatei).
- **„Er hat ‚X' gesagt."** (Mimis Mord-Logik): c1 Buddy → c7 Schlüsseldienst → c8 „Ich hab das gehört" → Ende B.
- **Mimi war der Schütze**: Rauch aus der Tasse c1 → Patronenhülse in Garderobe (Hub) → Quiz q29 „Wer ist Kevin?" → Auflösung c7.
- **Herr Flauschi flucht**: c2 Tirade D (+ Varianten A/B/C) → Hub-Blickkontakt-Pool (25) + Tirade B beim 10. Blick → c5 Warteraum → c7 Fluchtplan → c9 Tirade gegen Gerhard → Ende A (Mimi wählt ihn).
- **Mimi-Falschslang**: Sigma=Fisch (c2) · Rizz=Reis/Risotto (c3) · Delulu=hungrig (c3) · Glazen=grüßen (c5) · Aura farmen=Kartoffeln (c7) · Ohio, Slay, Fanum Tax, Toxisch (Hub) · Six Seven=acht (Hub/Freitext).
- **Schatzi-Status/Titel**: der Andere → Schrott → Beilage → Ersatz-Schatzi → Pfand → Unerwarteter Gegenstand → Antragsteller b → Popup → bleibt hier → (Ende A) beide „der Andere".
- **Nur EINE**: ein Stuhl, eine Tasse, eine Zahnbürste, ein Paar Hausschuhe, ein Besucherstuhl (c5), Mietvertrag für eine Person → Räumung (c5) → zweiter Stuhl im Abstellraum (Hub c8).
- **Die Milch ist leer**: c3 → Supermarkt-Liste c4 → Gang 47 → c4 Ende → Gerhard-Kontrolle (Hub) → Werbung „Milch – jetzt voll" → Ende D „Die Milch ist voll."
- **Lila ist eine Zahl**: c2 Q1 → Quiz q12 → A38 Feld 5 → KevinGPT.
- **Bewertet mich (5 Sterne)**: c1 Popup → c3 Toast-Rache → c7 „BEWERTET MICH" + Popup über den Leichen → c8 Auflage 6 → Credits-Schuss.
- **Der Pfannkuchen**: c1 „bitte iss mich nicht" → c3 „mörder" → Mikrowelle → c8 Zeuge → Chaos/Werbung.
- **Treppenhaus in Planung**: AGB §5 → Hausordnung §112 → c7 → Werbung → Ende D (fertig).
- **Erzähler pro Wort bezahlt**: c4 „Pro. Wort." → c4 „Scheiße … kostet extra" → c5 Kündigung → Credits Honorar 14.812 €.
- **Gerhard = Gurr + Paragraf + Gebühr**: c1 Taube am Fenster → c3 Steuererklärung → c5 Amt → überall Chat → c9.
- **Bernd** (Mimis Ersatzstimme): c6 (jede 5. Mimi-Zeile) → Chat `bernd_synchron` → Chat-Abstimmung „Mimis Outfit: Bernd".
- **Sigma-Edits**: c3 Salz (fest) + 14 Auslöser in chaos.md, max. einer pro 5 min.
- **Brigitte / Treuepunkte**: c4 → Kühlschrank (Hub) → Chaos → Werbung → Award.

## 3. Horror-Momente (ernst inszeniert)
1. **c2 Beat 7 – Der Flur, 03:12**: Mimi steht reglos, „Schlaf weiter, Schatzi." Keine Auflösung.
2. **c3 Beat 6 – Stromausfall**: Lächeln hält 8 s, Schatten am Fenster → Gerhard bei der Steuererklärung (dumme Auflösung).
3. **c4 Beat 5 – Gang 47**: Neonröhren gehen aus, verlangsamte Durchsage „Nur Schatzi" / „Der Andere bitte … nirgendwohin." Keine Auflösung.
4. **c6 Beat 5 – Der Schrank**: neun alte Mimi-Versionen in T-Pose, v0.7 dreht den Kopf: „Hat er dich auch gewählt?" Leerer Bügel „v1.0".
5. **c7 Beat 4 – Der Keller**: frühere Schatzis als Schaufensterpuppen mit Etiketten, zwei neue in Folie mit euren Namen.
6. **c7 Beat 5 – Die Treppe**: Mimi im Gegenlicht: „Die sind nicht tot. Die sind archiviert." → „Kekse sind fertig!"
7. **c8 Beat 5 – Der Chor**: Alle Kevins summen das Tutorial-Glockenspiel, drehen synchron die Köpfe: „Ihr wärt so gute Kevins." (→ Ende B)
Klein (Hub): Spiegelbild (spiegel 2–6), Tagebuch 3–4, Fernseher Sender 6, Abstellraum, Ladekabel 3.

## 4. Gooner-Bait (immer groß angeteasert, dumm aufgelöst, nie explizit)
1. c2 „🔞 BONUS-FRAGE" → Steuernummer von Herrn Flauschi.
2. c3 „Ara ara" → „Arrr-ra, wie ein Pirat?" · Kuschel-Meter → „🔞 BONUS-SZENE" = Mensch ärgere dich nicht.
3. c3 Zeichnen „Mimi, aber sexy" → alles zensiert „durch Taube Holding", auch Strichmännchen.
4. c5 „🔞 BONUS-SZENE FREIGESCHALTET" → Gerhard im Handtuch liest die Hausordnung (mit Aufmerksamkeits-Köder).
5. c6 „☀️ DIE STRANDFOLGE (Budget-Version)" → Badezimmer, ein Sandhaufen, Senf als Sonnencreme.
6. c7 „Ich zieh mir was Bequemeres an" → Ritterrüstung „SCHATZI 4 EVER".
7. Hub: Sofa-Kuschel-Meter → Belege · Badewanne → „mit dem Steuerordner" · Freitext `anmache_explizit` → Warnweste/Gerhard/Mülltrennung.

## 5. Zeilen je Sprecher (lines.json, Stand dieses Commits: 1351)
mimi 632 · ansager 159 · gerhard 118 · flauschi 87 · kevin 71 · erzaehler 57 · jonas 38 · reddit 36 · roboter 35 · mikrowelle 20 · sonst_kasse 15 · kassiererin 13 · sonst_pfannkuchen 12 · sonst_mama 11 · sonst_dreck 10 · sonst_pfandautomat 8 · sonst_kevingpt 7 · sonst_kevinchor 6 · sonst_bernd 5 · sonst_spiegel 3 · sonst_basilikum 3 · sonst_ente 2 · sonst_horst 1 · sonst_skelett 1 · sonst_toaster 1.
Nach Bereich: c0 2 · c1 63 · c2 73 · c3 63 · c4 64 · c5 62 · c6 46 · c7 51 · c8 45 · c9 55 · cr 26 · mg 236 · hub 277 · chaos 71 · sigma 14 · red 36 · ad 17 · vi 32 · frei 118. Mit den jeweiligen Minigame-Zeilen liegt jedes Kapitel bei 70–120 Zeilen.
**Stimmen-Hinweise für AUDIO:** `sonst_mama` (resolute Mutter, 50+), `sonst_bernd` (tiefer, gelangweilter Mann, spricht Mimis Text), `sonst_kevinchor` (Kevin-Stimme 7× überlagert, leicht verstimmt), `sonst_kevingpt` (synthetisch-fröhlich), `sonst_kasse`/`sonst_pfandautomat` (Automatenstimmen), `sonst_spiegel` (= Stimme des Spielers, neutral jung), `sonst_pfannkuchen`/`sonst_dreck` (piepsig), `sonst_ente` (rauchige Veteranin), `sonst_basilikum` (warm, bedürftig), `sonst_toaster` (Startup-Bro), `sonst_horst` (Steuerberater, nüchtern), `sonst_skelett` (hohl). Flauschi braucht ZWEI Stimmen: „Piep"-Zeilen piepsig (emotion=happy/shy), alles andere tiefer Wiener Grantler (emotion=angry/smug).

## 6. SFX- und Musik-Namen aus dem Drehbuch → vorhandene Assets (für AUDIO/CORE)
**SFX** (Name im Drehbuch → Datei in `assets/sfx`): applaus_dose ✓ · bass_boom ✓ · deckenknarzen ✓ · dreck_schrei ✓ · falltuer_klack ✓ · falsch_buzzer ✓ · flamm_boom ✓ · glocke_kellner ✓ · handy_klingelton ✓ · kette_reisst ✓ · mikro_klopfen ✓ · mikro_rumpeln ✓ · neon_summen ✓ · platsch_fern ✓ · portal_wind ✓ · riesen_crash ✓ · schuss ✓ (**Kap. 1/7/8/9 dieselbe Datei**) · stempel_knall ✓ · strom_aus ✓ · tuer_knall ✓ · tuer_zu ✓ · tuerklingel ✓ · voegel_morgen ✓ · vorhang_auf ✓ · kaffeemaschine ✓
**SFX fehlen noch** (Vorschlag Ersatz): blitz_donner (→ explosion + boom) · dachluke_knall (→ tuer_knall) · papier_knuellen (neu) · steeldrum_jingle (neu, 2 s) · stecker_zieh (neu, kleines „plopp") · tauben_gurr_riesig (→ taube_gurr, Pitch −12, Hall) · toaster_pling (→ mikrowelle_ping) · umfall_dumpf (→ bonk) · windows_fehler (→ fehler) · sirene (Viech-Alarm ✓ vorhanden) · watsch (→ klatsche ✓).
**Musik** (Name im Drehbuch → `assets/music`): lofi ✓ · amt ✓ · amt_remix ✓ · jazz_kitsch ✓ · phonk ✓ · saxophon_schmalz ✓ · gameshow → quizshow ✓ · supermarkt_radio → supermarkt ✓ · boss_gerhard → boss ✓ · harfe_kitsch → himmel ✓ · phonk_cowbell → phonk_stinger ✓ · Spieluhr (Flauschi) → spieluhr ✓ · credits → credits ✓ · Verfolgung (Viech-Klau) → chase ✓ · horror ✓ (Drehbuch nutzt meist `none` = Stille; horror nur als leiser Drone).
**Musik fehlt noch**: lofi_8bit (Lofi als MIDI, Kap. 6) · lofi_verstimmt (Lofi −1 Halbton, Kap. 7 – per Pitch machbar) · boss_kasse (8-Bit + Bass, Kap. 4) · gericht_drums (Kap. 8) · phonk_hart (Aura-Battle 130 BPM, Kap. 7 – evtl. phonk) · fahrstuhl (Bossa-Lofi 10 s, Ende C – evtl. amt) · wind (Ambience Dach, Kap. 9).
