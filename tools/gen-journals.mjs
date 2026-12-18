// Generate Queen Euphoria GM journals into packs-src/qe-journals.
// Content is ORIGINAL GM-facing summary/prep authored for this module — no
// verbatim book text; page numbers point back to the adventure. Mirrors DE.
import { writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const DIR = "packs-src/qe-journals";
const idFor = (s) => createHash("sha1").update("qe-journal:" + s).digest("hex").slice(0, 16);
const STATS = { coreVersion: "13.351", systemId: "sr2e", systemVersion: "0.1.0", createdTime: 1784000000000, modifiedTime: 1784000000000, lastModifiedBy: null, compendiumSource: null, duplicateSource: null, exportSource: null };
const safeName = (s) => s.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");

function page(journalName, name, html, level = 1) {
  return {
    _id: idFor(journalName + "::" + name), name, type: "text",
    title: { show: true, level },
    text: { format: 1, content: html.replace(/\n\s+/g, " ").trim() },
    image: {}, video: { controls: true, volume: 0.5 }, src: null,
    system: {}, sort: 0, ownership: { default: -1 }, flags: {}, _stats: STATS
  };
}
/**
 * An IMAGE page. Foundry shows these full-bleed and the GM can right-click a
 * page and "Show Players" to throw it on everyone's screen — which is the whole
 * point of these. `src` is a module-relative path; convert-handouts.mjs writes
 * the file and validate-packs.mjs asserts it is actually there, so a handout
 * cannot silently become a broken-image icon mid-session.
 */
function imagePage(journalName, name, src, caption, sort) {
  return {
    _id: idFor(journalName + "::" + name), name, type: "image",
    title: { show: true, level: 1 },
    src: `modules/sr2e-queen-euphoria/assets/handouts/${src}`,
    image: { caption: caption ?? "" },
    text: { format: 1, content: "" }, video: { controls: true, volume: 0.5 },
    system: {}, sort, ownership: { default: -1 }, flags: {}, _stats: STATS
  };
}

function journal(name, pages) {
  const _id = idFor(name);
  return { _id, name, pages, folder: null, sort: 0, flags: {}, ownership: { default: 0 }, _stats: STATS, _key: `!journal!${_id}` };
}

const JOURNALS = [
  journal("GM Overview — Queen Euphoria", [
    page("GM Overview — Queen Euphoria", "The Premise",
      `<p><em>Queen Euphoria</em> (FASA 7304) is a Shadowrun adventure set in the Tacoma, Puyallup, and Redmond districts of 2050s Seattle, here <strong>modernized to Shadowrun 2nd Edition</strong>. The megasimsense star <strong>Euphoria</strong> has been kidnapped — twice — and the runners are hired to find and recover her. Behind the abductions is something far worse than a media stunt: an <strong>insect-spirit Hive</strong> in the making.</p>
       <p>The adventure uses a <strong>decision-tree</strong> structure: the team can reach the same encounters by different routes depending on their choices, and can miss planned scenes entirely. Read the whole thing first — key groundwork is laid early.</p>`),
    page("GM Overview — Queen Euphoria", "Plot Synopsis (GM Eyes Only)",
      `<p><strong>Thomas Dorin</strong>, streetname <strong>Craft</strong>, is an Ant-totem shaman quietly building a <strong>Hive</strong> in preparation for a Queen Spirit he has not yet summoned. He discovers that the secretion of his Hive's Worker ants, mixed with food thickeners, makes a cheap, mildly addictive stuffer. To fund the Hive he offers the substance to <strong>Vincent Burroughs</strong> of <strong>Strice Foods</strong>, who — desperate for a corporate win and not knowing the true source — turns it into the wildly successful junk food <strong>Amber Gel</strong>.</p>
       <p>To promote Amber Gel, Strice hires reclusive megasimstar <strong>Euphoria</strong> for a series of public appearances. Rival <strong>Ludivenko</strong> wants to spoil the launch and arranges (through a Fixer and a team of shadowrunners) to make Euphoria <em>disappear</em> before the first appearance. She is recovered — but Ludivenko then cuts a copycat deal for its own product, <strong>Blue Bacosoy</strong>.</p>
       <p>Fearing the fiasco plus Ludivenko's competition, Burroughs tells Craft to "take care of Euphoria." The near-mad shaman — psychotically fixated on the star — instead seizes his chance to make her his <strong>Queen</strong>. Craft's Soldiers raid Euphoria's penthouse during a home-studio simsense recording session, slaughter her bodyguards, and take her to the Hive to begin the Queen-summoning and place her in a cocoon for metamorphosis. Unknown to Craft, her sim-rig kept recording throughout.</p>
       <p>With Euphoria gone again, <strong>MegaMedia</strong> puts her former manager, now VP, <strong>Robert Carrone</strong>, in charge of getting her back. Carrone hires the runners. The clock is the cocoon: the players must find and free Euphoria before her metamorphosis completes.</p>`),
    page("GM Overview — Queen Euphoria", "How the Adventure Runs (Two Acts)",
      `<p>The adventure runs in <strong>two acts</strong> with a twist between them:</p>
       <p><strong>Act 1 — The Job (p.8–24).</strong> A Fixer puts the team in front of a Johnson working for <strong>Ludivenko</strong>. The job: make simstar <strong>Euphoria</strong> <em>disappear</em> before her first Amber Gel appearance — a kidnapping, not a hit. The runners case her, grab her (<em>To Catch A Star</em>), hold her (<em>Holding Euphoria</em>), and get paid (<em>Payday</em>). As far as they know, that's the run.</p>
       <p><strong>Act 2 — The Hunt (p.25+).</strong> Later, Craft's Soldiers take Euphoria from her penthouse for real. MegaMedia — tipped by Ludivenko about who pulled the first job — has <strong>Robert Carrone</strong> hire the <em>same team</em> to find her, half-suspecting they're involved again. The twist: the runners are hired to rescue someone they themselves kidnapped weeks ago, for a client who doesn't fully trust them. From the penthouse the trail runs through Strice Foods (physical and Matrix), Craft's <strong>Magic Crafts</strong> shop, MegaMedia, and finally the <strong>Hive</strong>.</p>
       <p>Each scene follows the standard SR2 format: <strong>Tell It To Them Straight</strong> (read-aloud), <strong>Behind The Scenes</strong>, and GM notes. Cast stats (and the Strice host + IC) are in the <em>Queen Euphoria — Cast</em> compendium; placeholder maps are in <em>Queen Euphoria — Scenes</em>.</p>`)
  ]),

  journal("The Adventure — Scene Prep", [
    page("The Adventure — Scene Prep", "ACT 1 — The Job: Wake Up Call / Off and Running (p.8–10)",
      `<p><strong>The hook.</strong> A Fixer (e.g. Diablo) puts the team in front of a Johnson working — deniably — for <strong>Ludivenko</strong>. The job pays well and sounds simple: make simstar <strong>Euphoria</strong> <em>vanish</em> for a while, before her first public appearance promoting Strice Foods' <em>Amber Gel</em>. It's a snatch-and-hold, not a hit; the client wants her embarrassed and off the schedule, not hurt.</p>
       <p><strong>GM notes.</strong> Don't reveal Ludivenko or the Amber Gel angle yet. Let the team do the legwork to case Euphoria — reclusive, guarded, and at Pacific Towers / her studio. This is a straightforward run whose whole point is the later twist: everything the team learns about Euphoria here pays off when they're hired to <em>find</em> her in Act 2.</p>`),
    page("The Adventure — Scene Prep", "ACT 1 — To Catch A Star / Holding Euphoria / Payday (p.13–24)",
      `<p><strong>The grab.</strong> Pacific Towers and the surrounding scenes let the team scout and then take Euphoria (<em>To Catch A Star</em>). She is arrogant and uncooperative but not a fighter (see her stat block). The team holds her (<em>Holding Euphoria</em>) until the client's window passes, then hands her back and collects (<em>Payday</em>). Ludivenko gets its sabotaged launch; the runners get paid and move on.</p>
       <p><strong>GM notes.</strong> Keep it clean — the tone here is a caper, in deliberate contrast to the horror of Act 2. Note who the team is and how they operate; Ludivenko later sells that description to MegaMedia. Map: <em>Pacific Towers</em>.</p>`),
    page("The Adventure — Scene Prep", "ACT 2 — Deja Vu (p.27)",
      `<p><strong>The wake-up.</strong> Run it like the opening call, to the same player. The team celebrated their Act 1 money at a bar run by <strong>Clockwork</strong> (orange spiked hair, a medallion with a tiny vidscreen looping an old ultraviolent film, a Beethoven fan) on something called <em>Rippers</em>. They wake with brutal hangovers in his storage room to a wristphone chirping in the dark.</p>
       <p><strong>The call.</strong> <strong>Ellery Whitecastle</strong> (smoking jacket, fidgeting with a pipe) is nervous: MegaMedia has learned, through street contacts, that he and the team pulled Euphoria's first disappearance. So far they are being civil. They want the team to meet <strong>Robert Carrone</strong>, her manager, <strong>at the Pacific Towers lobby at eleven this morning</strong>, and they might forgive the whole thing if the team brings information about their former employers. He'll be in touch. Then Clockwork switches on the lights and shows them out the back door of the storeroom.</p>
       <p><strong>Behind the scenes.</strong> Euphoria has vanished again, and MegaMedia is leaning on Whitecastle hard: it thinks the runners may know who took her this time. Carrone has the job of getting her back and has chosen, for now, to deal with the runners on reasonable terms; he spoke with Euphoria after the first kidnapping and knows they treated her well. <strong>The press does not yet know she is missing.</strong></p>
       <p><strong>If they don't show.</strong> Whitecastle calls again, urgently. If they still refuse, Carrone sends MegaMedia's Knight Errant guards to collect them, by force if needed. When it's time, go to <strong>Meeting Carrone</strong>.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Deja Vu</em>.</p>`),
    page("The Adventure — Scene Prep", "ACT 2 — The Twist: Meeting Carrone (p.28–29)",
      `<p><strong>The meet.</strong> The Pacific Towers guard waves them through and points to the bar, where a tall, lanky redhead in a grey suit (sunglasses pushed up on a hawkish nose) broods over a drink. He offers drinks, then leads them into a small side meeting room, locks the door and switches on a <strong>white noise generator</strong>.</p>
       <p><strong>What Carrone says</strong> (MegaMedia VP, her manager for years before that, so it's personal): last weekend's kidnapping cost Euphoria a lucrative Strice Foods deal; another big corporation (he won't say which) has now signed her for a new campaign, and she has vanished again, taken from her condo. If she isn't back by the weekend, that contract is void too. He makes it plain MegaMedia knows the team did the first job; their corporate employer has settled up, and so has Whitecastle — he checks his watch and corrects himself: <em>as did your late friend</em>. Find her and the slate is clean.</p>
       <p><strong>The deal.</strong> <strong>20,000¥ each</strong>, or <strong>half</strong> if she comes back later than <strong>6 A.M. Saturday</strong> (the recording deadline for the new ads). Negotiate as normal: each net success moves it by 1,000¥. He insists on total secrecy (no press, or the sponsor walks) and on <strong>full progress reports every eight hours</strong>, no exceptions. MegaMedia will explain away the dead Knight Errant guards. His thumbprint opens the lobby elevator to her floor; he takes them up. Go to <strong>Missing Again</strong>.</p>
       <p><strong>Behind the scenes.</strong> The new client is <strong>Ludivenko</strong> (Blue Bacosoy promotions). MegaMedia found out Ludivenko was behind the first job but traded revenge for this contract; Ludivenko handed over Whitecastle's and the runners' names. Carrone had Whitecastle interrogated and killed when it was clear he knew nothing. The runners know nothing about the second abduction either, but while Carrone thinks they might, he wants them working. When they're back on the street, they hear Whitecastle died in a <strong>firebomb</strong> at his home, identified by dental records.</p>
       <p><strong>If they refuse or attack Carrone</strong>, they face corporate vengeance; the book suggests ways back into the plot (Euphoria escapes with too much knowledge, someone they know is taken as a host, they witness a snatch or become the target).</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Meeting Carrone</em>.</p>`),
    page("The Adventure — Scene Prep", "Missing Again — Euphoria's Condo (p.30–33)",
      `<p><strong>Arrival.</strong> The elevator opens on the 21st-floor hallway. The condo door is ajar; a chair and a cup of cold soykaf sit abandoned at the guard post. Everything is very quiet. In the living room, what's left of several Knight Errant guards — shredded, not shot. Map: <em>Euphoria's Condo</em> (area numbers as in To Catch A Star, p.17).</p>
       <p><strong>What happened.</strong> After her Monday release, Euphoria and Carrone tried to squeeze Burroughs for money anyway and failed (her contract let him withhold pay). On Tuesday a corporate spy told <strong>Burroughs</strong> about the Ludivenko deal; he told <strong>Craft</strong> to get rid of her before she could do it. Craft, dreaming of a Queen, agreed. Tuesday after dark, Soldiers carried Craft and a Worker up the outside of the tower, tore through the greenhouse balcony and made short work of the guards. Euphoria fainted; they carried her and Craft out.</p>
       <p><strong>Scene of the crime</strong> (p.31):</p>
       <ul>
         <li><strong>Entrance Hall (1).</strong> The abandoned guard post; the main door is open.</li>
         <li><strong>Living Room (3).</strong> All doors open. A large dark stain by the foyer, with shreds of a Knight Errant uniform and an <strong>HK227 with a full clip</strong> (the front guard never fired). Two more guards' remains. A knowledgeable look: every wound is shredding or tearing, no bullets or blades, and whatever did it was enormously strong. Balcony doors shattered, wind whistling in. <strong>Perception (8):</strong> large holes in the ceiling running from the balcony to right above the bloodstain. <strong>Perception (5):</strong> a lump of brown slime near the couch (the Worker drooled raw hive food); anyone who has tasted <strong>Amber Gel</strong> may link it — <strong>Perception (6)</strong> by smell, <strong>(4)</strong> by taste.</li>
         <li><strong>Recording Studio (4).</strong> The gear is <strong>still switched on</strong>. Replaying needs <strong>Electronics (3)</strong> or <strong>Intelligence (9)</strong>. Headsets hang on the wall, or a datajack can plug straight in. Go to <strong>Private Screening</strong>.</li>
         <li><strong>Greenhouse Balcony (5).</strong> Freezing, through a big hole in the plastic shell. The front guard's body is hidden among the tropical plants.</li>
       </ul>
       <p><strong>Private Screening</strong> (p.32–33). Euphoria was rehearsing <em>Jungle Huntress</em> lines on her wireless Sense Link when they came, so the rig recorded everything. Her deck runs <strong>with the inhibitors and filters cut</strong> (like a BTL player), at full sensitivity, one generation from the original: whoever plays it lives her raw terror, amplified. Tell the player they can stop at any time (switch off, jack out, rip the headset off). Onlookers see the viewer physically re-enact it, walking out of the studio into the living room.</p>
       <p><strong>The two clues in it:</strong> the blond, unkempt man who seizes her says <strong>Burroughs</strong> told him to take care of her, and that he'll make her his <strong>Queen</strong>; the silent man behind him wears a <strong>"Garrety's Bar and Grill"</strong> shirt and has something wrong with his eyes. Also: the sickly sweet smell, the clicking not-human laughter, and the one-armed guard who gets a shot off before something drops on him from above.</p>
       <p><strong>Handling the chip.</strong> Reinstalling the inhibitors: <strong>Electronics B/R (4)</strong>, base time <strong>four hours</strong>, with tools; after that it's safe. It plays only on her machine unless copied to a simsense or master chip: <strong>Electronics (5)</strong>, base <strong>30 minutes</strong> (she has spare chips).</p>
       <p><strong>Carrone</strong> answers questions without hurting MegaMedia. He knows <strong>Burroughs</strong> as a Strice Foods executive (they arranged her Amber Gel appearances) and can point them to his office, <strong>tenth floor of Soykyo Office Plaza</strong>. He does <strong>not</strong> recognize Craft from the recording.</p>
       <p><strong>Next.</strong> Magic can't find her (the Queen shrouds her astral form). Legwork p.56; a decker into Strice Foods: Hacking Strice p.34; <strong>Garrety's Bar and Grill</strong>: Missing Persons p.35; Burroughs: Hey, Vince! p.36. If they miss the recording, Carrone finds it later and tells them they should experience it.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Missing Again</em> (the full <strong>Private Screening</strong> playback is one clip).</p>`),
    page("The Adventure — Scene Prep", "Royal What? — Royal Meadows (p.12)",
      `<p><strong>Where Euphoria is actually being held</strong> in the early adventure — a cheap rented flat at Royal Meadows, supplied by <strong>Ludivenko</strong>. This location has a printed floorplan and, until this revision, had no scene in the module at all.</p>
       <p><strong>Play it cramped.</strong> The flat is <strong>8 × 3 metres</strong> — 24 m² for a living room/kitchenette, a bedroom with two double beds squeezed side by side, a closet and a bathroom. That is not a mistake in the map: the book says these units are packed with people and that the owners have accommodated the overcrowding by adding more beds. There is nowhere to take cover and nowhere to flank.</p>
       <p><strong>What a search turns up.</strong> The cupboards hold sealed dehydrated food, courtesy of Ludivenko. The dresser drawers and the closet hold women's clothing in average size, <em>still in plastic wrap</em> — bought for Euphoria, not by her. That detail alone tells the runners someone is keeping her here rather than hiding with her.</p>
       <p><strong>Texture for the squalor:</strong> one of the two chairs will break if anyone sits on it, the refrigerator's freezer does not work, the sink's water filters are disgusting, the living-room ceiling air filter badly needs changing, and the bathroom's hot water faucet does not work.</p>
       <p><strong>If the runners annoy the building manager</strong>, about <strong>100¥</strong> calms him down.</p>
       <p>Map: <em>Royal Meadows — Flat</em>.</p>`),
    page("The Adventure — Scene Prep", "Legwork — Dossiers (p.56–61)",
      `<p>Legwork around Strice Foods, Ludivenko, and MegaMedia fills in the corporate triangle behind both abductions. Key names:</p>
       <ul>
         <li><strong>Vincent Burroughs</strong> — the Strice Foods exec who secretly buys Craft's substance to make Amber Gel, and who tells Craft to "take care of" Euphoria (a social contact / journal dossier, not a combatant).</li>
         <li><strong>Solomon Daniels</strong> — Craft's Fixer, who offered him the run that restarted his shadow career.</li>
         <li><strong>Osprey</strong> and <strong>Stone</strong> — Euphoria's own protection, not Craft's: Osprey is her MegaMedia bodyguard and commands the Knight Errant detail at her condo, and Stone is the street mage he brought in for magical protection (p.17, p.20–21). They are Act 1 opposition; their stat blocks are in the Cast compendium.</li>
         <li><strong>Ludivenko / Strice / MegaMedia</strong> — the corps; Ludivenko is the hidden hand behind Act 1.</li>
       </ul>
       <p><strong>Rewards funnel.</strong> The paydata trail (see Hacking Strice) links Amber Gel to a mysterious supplier and to Craft's talismonger shop, <strong>Magic Crafts</strong> — the door to the Hive.</p>`),
    page("The Adventure — Scene Prep", "Hacking Strice (p.34)",
      `<p>If the team decks Strice Foods, run it against the <strong>Strice Foods Host</strong> actor (see the Cast compendium) and its IC. The system holds no vital clue, but it is profitable and it ties Amber Gel to Craft: purchase-order records (DS-1) show the plant receives only jars, blue coloring, and low-grade nutrisoy — no way to make a stuffer from that alone — plus the MegaMedia payment (1,280,000¥ for Euphoria's three appearances) and Knight Errant security expenditures. A rent memo or payment can point at <strong>Magic Crafts</strong> and Craft.</p>
       <p><strong>Paydata:</strong> DS-1 4×70 Mp (~28,000¥), DS-2 3×80 Mp (~60,000¥), DS-3 2×40 Mp (~4,000¥). <strong>Trap:</strong> an external alert shuts the whole system down within two minutes; a Trace prints at Burroughs' terminal and he calls Lone Star. Per-node Security Codes and TNs are documented on the host actor's notes.</p>`),
    page("The Adventure — Scene Prep", "Missing Persons — Garrety's Bar and Grill (p.35)",
      `<p><strong>Why it's here.</strong> The silent man in the recording wears a <strong>Garrety's Bar and Grill</strong> T-shirt. The address is in any directory. This scene gives one clue: a shop called <strong>"Magic Crafts"</strong>.</p>
       <p><strong>The place.</strong> A downtown bar and grill where corp types go to feel "street"; it is actually safe. A bar, a dance floor, tables and booths, credstick sim and arcade machines in a corner. Every server wears the T-shirt from the sim. A big, beefy man works behind the bar.</p>
       <p><strong>Who's there.</strong> <strong>Bill Garrety</strong>, owner and head bartender (a Bartender contact); three waitresses and one waiter (Pedestrian contacts); at night, a troll bouncer.</p>
       <p><strong>The truth.</strong> The silent man was <strong>Van Willis</strong>, a waiter here. About a month ago he was dumping trash out back when he was dragged down a manhole into the sewers. Garrety saw it. He is not brave, he has heard rumors of a cult taking people, and he will not say a word.</p>
       <ul>
         <li><strong>Garrety plays dumb.</strong> Pushed, he admits only that Van Willis worked here, vanished about a month ago, and fits their description.</li>
         <li><strong>Two waitresses knew Willis.</strong> One only confirms he vanished. The other, <strong>Wendy Phillips</strong>, talks only away from Garrety. If they don't get her alone, she catches them as they leave.</li>
         <li><strong>Wendy's story.</strong> Same shift as Van; a nice kid, a bit slow. About two weeks ago, late and drunk, she got off at the wrong train stop in a strange part of town, streetlights out, and saw Van. He had what looked like scars all over his face. He ran; so did she. She doesn't know where it was, only that he stood in front of a shop called <strong>"Magic Crafts"</strong> (Dorin's old shop; she doesn't know that). She thinks the scars came from a cult initiation. They are patches of chitin.</li>
       </ul>
       <p><strong>Bar fight?</strong> The book says let the bar beat them senseless.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Missing Persons (Garrety's)</em>. No map in the book or the module; any bar map works.</p>`),
    page("The Adventure — Scene Prep", "Hey, Vince! — Burroughs (p.36–38)",
      `<p><strong>Where.</strong> Burroughs, the Strice Foods exec in charge of Amber Gel, has his office on the <strong>10th floor of Soykyo Office Plaza</strong>, downtown; Strice has floors 10 and 11. Come in shooting and a large Lone Star force hauls the team off.</p>
       <p><strong>Getting in</strong> is a chain of <strong>Etiquette (Corporate)</strong> tests. Business suits −1 TN; street clothes and assault rifles +4 and a call to security; +2 TN for each extra character who helps; adjust for roleplaying.</p>
       <ul>
         <li><strong>Receptionist</strong> (11th floor), <strong>TN 5</strong>: 0 = he's in meetings all day, call ahead; 1–2 = see his secretary to book a time; 3+ = go on back, "if you're expected".</li>
         <li><strong>Private secretary</strong>, <strong>TN 6</strong>: the wait is <strong>8 hours ÷ successes</strong>, possibly into the next business day; <strong>4+</strong> = in at once.</li>
       </ul>
       <p><strong>Burroughs.</strong> Obese, 51, pinstripes and jewelry, close to a breakdown. A corner office with two views, a bar, and a desk terminal on the Strice system (<em>Hacking Strice</em>). He plays along with whatever business they invented, pretends he hasn't heard she's missing, and steers talk from Amber Gel to sports. If they drop the act: <strong>Etiquette (Corporate), Interrogation or Negotiation (6)</strong>, −2 if they threaten him with a copy of the recording.</p>
       <ul>
         <li><strong>0:</strong> "You've got nothing on me" — out, or he calls security.</li>
         <li><strong>1:</strong> an outside partner, <strong>Craft</strong>, handles all Amber Gel production; Burroughs is just a front.</li>
         <li><strong>2+:</strong> everything. Craft brought the product; Burroughs saw how it was made ("like honey") and went ahead anyway. Ludivenko paid for the first kidnapping and now wants Euphoria for Blue Bacosoy. Burroughs told Craft that couldn't happen, so Craft took her "to make her into his…"</li>
       </ul>
       <p><strong>The ambush.</strong> As they break him down, a <strong>True Form Soldier (Force 3)</strong> shimmers into being, sent by Craft to kill him. <strong>Perception (9)</strong> at the last moment: 0 = surprised; 1–3 = the spirit attacks, then they act normally; 4 = one action as it attacks, theirs first; 5+ = initiative against the spirit alone for one turn (a 4 may also act on its first action). It only wants Burroughs, ignores everyone else, and leaves once he's dead. See the Insect Spirits primer for the table's immunity ruling.</p>
       <p><strong>What Burroughs knows</strong> (if he lives). Craft came to him a few months ago; his Modern Masterpieces division was failing, so he took the deal and kept the source secret. Nobody upstairs asked where Amber Gel came from. A few days ago Craft said production had stopped (the Queen has the Hive working on her cocoon). This morning he sent Security Director <strong>Henry Killian</strong> and guards into the closed parts of the plant; the ants killed them. He gives the plant's address, <strong>south of Puyallup, off Pioneer Highway</strong>, and offers <strong>10,000¥</strong> to find out why production stopped.</p>
       <p><strong>If he dies,</strong> his <strong>secretary</strong> clears the runners and gives what she knows: the plant's address and the address Craft gave for his royalty checks, <strong>the Redmond Barrens, near St. James Lake</strong> (the Magic Shop).</p>
       <p><strong>Tailing him home</strong> instead: the driver needs 2+ successes on both a vehicle test (TN 4) and Stealth (TN 5). His condo has light security; the spirit still comes, and there's no secretary. If they get arrested, let them out on bail so they can finish.</p>
       <p><strong>The name Craft is essential.</strong> If they miss it here, it is in the Strice computer or on Burroughs's desk.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Hey, Vince!</em> Cast: <em>Vincent Burroughs</em>, <em>True Form Soldiers (Force 3)</em>.</p>`),
    page("The Adventure — Scene Prep", "The Magic Shop — Magic Crafts (p.39–40)",
      `<p><strong>Craft is not here.</strong> He hasn't been to the shop in nearly a month. The visit is for clues and a first, survivable taste of fighting ant spirits.</p>
       <p><strong>Arrival.</strong> Dusk in the Redmond Barrens. A dozen meters out, a figure stands in the shadow of the doorway: <strong>Van Willis</strong>, the Garrety's waiter, now a <strong>Flesh Form Worker (Force 1)</strong>, three weeks into the possession, in bulky clothes and the same torn Garrety's T-shirt. Up close the change can't be hidden. <strong>He can't fight</strong>; he just stands there looking mean, left as a scarecrow. Astrally: a human shape with an alien aura, a huge ant.</p>
       <p><strong>Doors.</strong> Front and alley doors are locked, <strong>Barrier Rating 5</strong>; the alley lock shows recent use.</p>
       <ul>
         <li><strong>1. Main store:</strong> fetish material worth about 2,500¥; clearly unused for a long time.</li>
         <li><strong>2. Downstairs living area:</strong> Craft's bolthole for being human for a while, used in the past week. Trideo, LiveSound gear, a sim player and chips (mostly Euphoria), stuffers, empty Amber Gel containers, and <strong>a crude map of the Amber Gel plant with its location</strong>. A smell of dried blood.</li>
         <li><strong>3. Bathroom:</strong> filthy; hundreds of roaches scatter when the lights come on.</li>
         <li><strong>4. Bedroom:</strong> the source of the stench. Blood-spattered pictures of Euphoria; at least one person died here. Recorders but no chips; copies of her sim outfits and wigs in the closet. Craft dressed women (mostly prostitutes) as the star; the last time was about a week before he took her.</li>
       </ul>
       <p><strong>The fight.</strong> The book says attacking ant spirits show up but gives no number or type, and wants an instructive encounter, not a final one. Suggestion: one or two <strong>Flesh Form Soldiers (Force 3)</strong>.</p>
       <p><strong>Next:</strong> the map points to <em>Audience With The Queen</em>; the report to Carrone leads to <em>A MegaMedia Production</em>.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: Magic Crafts</em>. Maps: <em>Craft's Magic Shop — Upper Level</em> / <em>Lower Level</em>.</p>`),
    page("The Adventure — Scene Prep", "A MegaMedia Production (p.41–42)",
      `<p><strong>The report.</strong> Carrone hears about the ants and doesn't question their sanity: the production plant is the center of it all, and they go in. It's outside their contract, so he makes it a legal, official corporate action, outfits them completely, and offers <strong>75,000¥ each</strong>. Negotiate as normal. Then every runner signs the <strong>contract</strong> (Player Handouts); anyone who won't is out, no negotiation. (MegaMedia just lost a star, Brighton, to Brilliant Genesis and can't lose another.)</p>
       <p><strong>Warden.</strong> A small warehouse near the Tacoma docks and an elf armorer who can get anything you can pay for (<strong>Etiquette (Street) (3)</strong> to have heard of him). Someone will ask for something outlandish: give it to them. Track carried weight. Everything in the core book except the Medium and Heavy MGs (Harley Scorpions available); everything in the Street Samurai Catalog except the MP-Laser and the FN Medium and M107 Heavy MGs (Honda Vikings available; yes, a Minigun on a Deluxe Gyro-Mount). Comms are built into the armor.</p>
       <p><strong>Suggested kit per runner:</strong> medium security armor and helmet (7/7) with HUD, low-light, thermo, signal locator, smartgun link, tracking signal (4) and transceiver; two offensive and two defensive grenades; a smart primary (rifle or larger) with the extras they ask for and 6 mini-grenades; a lighter secondary and a back-up (heavy pistol or smaller); a stim patch (6) and a trauma patch (6). <strong>Everything goes back at the end.</strong></p>
       <p><strong>The ride.</strong> Carrone watches from a command truck and will authorize reinforcements. The team rides sealed in a bonded <strong>Russel Overland</strong> transport whose drivers can testify nobody left it.</p>
       <p><strong>The secret.</strong> The armor hides simsense recorders that record and transmit the whole run; Carrone expects a hell of a show. Spotting them: <strong>Electronics (B/R) (12)</strong>.</p>
       <p><strong>If they refuse:</strong> more money; if still no, MegaMedia's own team goes in, and the Hive may come looking for the runners later.</p>
       <p><strong>Soundboard:</strong> <em>QE Soundboard — Act 2: A MegaMedia Production</em>.</p>`),
    page("The Adventure — Scene Prep", "Audience With The Queen — The Hive (p.43–52)",
      `<p><strong>The climax.</strong> The team descends into Craft's Hive under the Amber Gel plant, hired to bring Euphoria back. It is a nest of chambers, cocoons, and larvae, defended by <strong>Soldier</strong> and <strong>Worker</strong> ant spirits (true and flesh forms — see the Insect Spirits primer and the Cast compendium). Craft is here, at the height of his madness, summoning his Queen.</p>
       <p><strong>Euphoria cannot be saved</strong> (p.53). She is the Queen's cocoon. Opening it without first banishing or destroying the Queen kills her body; banishing the Queen first leaves a body that lives, mindless and crippled. Play the climax as stopping the Hive, not as a rescue. Craft keeps two True Form Soldiers (Force 5) and himself in reserve by her cocoon and flees only if he sees no chance.</p>
       <p><strong>GM notes.</strong> Workers scream to summon Soldiers and throw themselves at attackers near the cocoons or the Queen. <strong>Read the Insect Spirits primer first</strong> for the table's ruling: manifested True Forms have SR2 Immunity to Normal Weapons; Flesh Forms are as printed; melee uses ordinary skill.</p>
       <p><strong>Maps:</strong> <em>The Hive — Main Level</em> (p.44) then <em>The Hive — Lower Level</em> (p.45). The Lower Level is <strong>dark: neither light nor power</strong>, and every internal wall is <strong>Barrier Rating 3</strong> — the book says Soldiers making an all-out attack will use the thin walls to their advantage, so let them come through walls.</p>
       <p><strong>Printed occupants of the Lower Level</strong> — place these rather than improvising:</p>
       <ul>
         <li><strong>Room 1</strong> — the elevator arrives here. Empty unless the Hive has been alerted.</li>
         <li><strong>Room 3</strong> — six Flesh Form Workers (F1), two Flesh Form Soldiers (F3).</li>
         <li><strong>Room 8</strong> — the stairway exits here. Two Flesh Form Workers (F1).</li>
         <li><strong>Room 14</strong> — four Flesh Form Workers (F1), two Flesh Form Soldiers (F3).</li>
         <li><strong>Room 15</strong> — five Flesh Form Workers (F1) and a lone Flesh Form Soldier (<strong>Force 5</strong>).</li>
         <li><strong>Room 16</strong> — the Hive Room. The climax.</li>
         <li>Rooms 2, 4–7 and 9–13 are as Room 1.</li>
       </ul>`)
  ]),

  journal("Insect Spirits in SR2E — GM Primer", [
    page("Insect Spirits in SR2E — GM Primer", "Running the Ant Spirits",
      `<p><strong>Table ruling, 2026-12-17.</strong> The book contradicts itself about how tough the ants are. This page sets the ruling this table uses; the Cast actors match it.</p>
       <p>Queen Euphoria <em>prints full critter tables</em> for its insects (p.38, 47, 49–52). The actors in the Cast compendium are transcribed from them. There are <strong>five printed blocks</strong>, on a Flesh/True × Force axis:</p>
       <table><thead><tr><th>Block</th><th>B Q S / I W</th><th>Armour</th><th>Attack</th></tr></thead><tbody>
         <tr><td>Flesh Form Worker (F1)</td><td>2 2 2 / 1 1</td><td>none</td><td><strong>none</strong></td></tr>
         <tr><td>Flesh Form Soldiers (F3)</td><td>6 6 6 / 1 2</td><td>none</td><td>8M</td></tr>
         <tr><td>Flesh Form Soldiers (F5)</td><td>8 8 8 / 3 2</td><td>none</td><td>10M</td></tr>
         <tr><td>True Form Soldiers (F3)</td><td>4 7 7 / 1 2</td><td><strong>3/3</strong></td><td>9M + Special</td></tr>
         <tr><td>True Form Soldiers (F5)</td><td>6 9 9 / 3 2</td><td><strong>5/5</strong></td><td>11M + Special</td></tr>
       </tbody></table>
       <p>There is <strong>no True Form Worker</strong> and <strong>no Force 4 anything</strong>. Attack codes are the printed SR1 values converted by core p.283 method B.</p>
       <h3>What the book says, and the ruling</h3>
       <ul>
         <li><strong>The book.</strong> "Insects Among Us" (p.54) says a manifested ant spirit has Immunity to Normal Weapons against all ranged attacks (not spells), armour equal to twice its Force, and that mundane melee against it uses Willpower instead of skill. The stat blocks (p.51–52) print True Form armour of Force × 1 (3/3, 5/5) and no immunity; Flesh Forms print no armour and an ordinary Unarmed Combat 3.</li>
         <li><strong>Ruling: manifested True Forms have SR2 Immunity to Normal Weapons</strong> (core p.227): armour 2 × Essence against ordinary weapons, <strong>6/6 for Force 3, 10/10 for Force 5</strong>. The two True Form actors carry those values. Spells, weapon foci and <strong>insecticide</strong> (their Vulnerability) get past it: for those, use the printed 3/3 or 5/5.</li>
         <li><strong>Flesh Forms are real bodies:</strong> no immunity and no armour, as printed.</li>
         <li><strong>Melee uses ordinary skill</strong> for everyone; the p.54 Willpower rule is not used.</li>
       </ul>
       <h3>What the sheet does not automate</h3>
       <ul>
         <li><strong>Powers and Weaknesses are prose on each actor's bio</strong> — the NPC data model has no field for them. Read them before the fight.</li>
         <li><strong>Astral:</strong> +5 Initiative when acting astrally (the bracketed second Reaction on the printed block). Deliberately not baked into Reaction, which would also inflate dodge and defence.</li>
         <li><strong>Essence</strong> is printed with an <code>A</code> qualifier the model cannot store; the number itself is exact.</li>
       </ul>
       <h3>Weaknesses — how the runners are meant to win</h3>
       <p>The True Forms have <strong>Reduced Senses (Sight)</strong> and <strong>Vulnerability (Insecticide)</strong>. The Flesh Worker has Reduced Senses (Sight). <strong>The insecticide vulnerability is the intended route through the climax</strong> — an Amber Gel plant is exactly where a party would find some. Do not let it go unnoticed.</p>
       <p><strong>Flesh Form rule:</strong> a Soldier adds its Force to the host's Physical attributes; a Worker reduces the host's Physical by 1; both use the spirit's Mental attributes. Flesh Forms are dual beings and cannot astrally project. Workers are cowards — they screech to warn the Hive and throw themselves in front of attacks aimed at the cocoons or the Queen.</p>
       <p>Defeat one by destroying its physical body, <strong>banishing</strong> it, or beating it in <strong>astral combat</strong>. The <strong>Queen is a non-combat set-piece</strong> — the book says outright she does not appear.</p>`)
  ]),

  journal("Picking Up The Pieces (p.53)", [
    page("Picking Up The Pieces (p.53)", "Resolution & Payment",
      `<p><strong>Euphoria cannot be saved</strong> (p.53). In the largest cocoon her body is changing and an insect aura dominates hers; a Mind Probe fails and floods the caster with alien thoughts. While cocooned, the <strong>Queen (Force 5)</strong> is a dual being who can't defend herself in astral combat. Open the cocoon without banishing or destroying the Queen and Euphoria's body dies (the Queen is flung home); banish or destroy her first and the body lives, mindless and crippled. The same holds for every cocoon. Left alone, the Queen emerges in just under five weeks; MegaMedia or Strice will study any cocoons left behind, then destroy them.</p>
       <p><strong>Outside the Hive.</strong> Nearly a full company of Knight Errant troops surrounds the plant as Carrone's back-up: they clean up if the runners botch it, and they make sure the loaned gear goes back. A Knight Errant executive rides along in the command vehicle; he can offer tactical advice over the radio, and afterwards offers each runner <strong>1,000¥</strong> for a full report on the Hive.</p>
       <p><strong>Payment.</strong> Carrone pays the agreed amount if every part of the contract was met, and stresses that it forbids talking about the run without his permission (pressed, he waives that for Knight Errant). Six weeks later MegaMedia releases <em>Against The Hive Masters</em>, the fateful sim of the now-retired Euphoria, made from the hidden recorders; the contract gave MegaMedia the rights.</p>`),
    page("Picking Up The Pieces (p.53)", "Awarding Karma (SR2E)",
      `<p>Award Karma per SR2 <strong>p.199</strong>. This is a horror-tinged run, so aim for a <strong>team award of about 6–8</strong> total, then add small individual awards on top — <em>not</em> a bonus for every plot beat. Use the milestones below to <em>place</em> that team total, not to sum it:</p>
       <ul>
         <li><strong>Survived the adventure:</strong> the baseline team award (≈1–2).</li>
         <li><strong>Solved the mystery</strong> (penthouse simsense clue → Amber Gel / Craft / Strice trail): ≈2.</li>
         <li><strong>Achieved the objective</strong> — freed Euphoria before her metamorphosis completed: ≈3–4. A clean, quiet extraction is the top of that band; losing or transforming her drops it toward 0.</li>
         <li><strong>Defeating or banishing Craft</strong> and surviving the Hive folds into the objective award rather than stacking on it.</li>
       </ul>
       <p>Then add <strong>individual</strong> awards (≈1–3 each, SR2 p.199) for good roleplaying, clever solutions, and personal heroics. Nuyen is the negotiated MegaMedia fee plus any Strice paydata fenced. (Note: "Threat/Professional Rating" is an NPC stat, not a Karma award — don't add it here.)</p>`)
  ]),

  journal("Player Handouts", [
    page("Player Handouts", "How to use these",
      `<p>The four pages that follow are <strong>verbatim transcriptions</strong> of the handouts
       printed in <em>Queen Euphoria</em> (FASA 7304), pages 63&ndash;65. Book typos are preserved
       — "conclusionn", "neccessary", "MEGAGMEDIA" in clause 6, and the MegaMedia clause numbering
       that restarts at 5 — so that what your players read is what the book prints.</p>
       <p><strong>When each one goes out:</strong></p>
       <ul>
         <li><strong>Handout 1</strong> (Speedprint, Business) — during Legwork on Strice Foods.
             The book cues it in the Strice business profile: <em>"Give players handout 1."</em></li>
         <li><strong>Handout 2</strong> (Speedprint, Metro) — after the Act 1 job. It is the public
             reaction to Euphoria's <em>first</em> disappearance, the one the runners carried out.</li>
         <li><strong>The MegaMedia contract</strong> — Carrone puts it in front of them before the
             Act 2 run. Signing is non-negotiable; a runner who refuses does not go.</li>
         <li><strong>The News-Intelligencer</strong> — only if the players succeed. The book's own
             caption: <em>"If the players are successful, give them this to read."</em></li>
       </ul>
       <p>The book follows through on Handout 2's last paragraph: the second show at the coliseum
       ends in rioting, and the city cancels the third.</p>`),

    page("Player Handouts", "PLAYER HANDOUT 1 — Speedprint, Business (p.65)",
      `<p><strong>Excerpt from the Business Section of the Seattle Speedprint</strong></p>
       <p>Strice Foods Inc. has chosen Seattle as its test marketing area for a new stuffer named
       Amber Gel. The new product is hitting the glutted stuffer market with a bang and promises to
       become one of Strice Foods' biggest sellers. Some mystery surrounds the product, however, both
       in its top-secret production and in the bizarre strategies used to market it.</p>
       <p>Strice Foods, well known for their Faucet Flavors line of soy-flavoring agents, has held
       only a small share of the large stuffer market. Top executives apparently want to turn that
       around with the company's new product, Amber Gel. After a month of testing in the Seattle
       area, the product has met with enormous success. It appears that Strice Foods cannot keep up
       with demand for the product in the rapidly growing Seattle market.</p>
       <p>Vincent Burroughs, the Strice executive responsible for the success of Amber Gel, is one of
       the few Strice Foods personnel who is privy to the secrets of Amber Gel. It is not new for a
       stuffer manufacturer to conceal the ingredients and production techniques of its stuffers, but
       secrecy measures have never been taken to the extremes seen in the case of Amber Gel. It is not
       only the product's ingredients and production methods that are secret but even the location of
       the production site is a mystery. It is rumored that even members of Strice Foods' Board of
       Directors remain ignorant of the product's secrets.</p>
       <p>More alarming than its secrecy are the strange marketing strategies employed by Burroughs
       and his team. They have managed to book the simsense star Euphoria for three public appearances
       in Seattle to support Amber Gel. These appearances come on top of a demand that already exceeds
       the current supply of their product. As Euphoria has never before made a public personal
       appearance, these promotions must certainly have cost Strice Foods a bundle of nuyen. Nuyen
       better spent increasing their production in the Seattle area.</p>
       <p>It is also a mystery why Strice Foods hasn't gone ahead with regional or continental
       production and distribution of a product that is such an obvious success. Perhaps Strice Foods
       was correct in choosing Burroughs to start the product off, but now Amber Gel's success may
       have gone beyond Burroughs' business and managerial skills.</p>
       <p>The confusion surrounding the product makes Strice Foods a risky investment, the potential
       for either profit or loss are about equal at the moment. If Strice Foods and Vincent Burroughs
       can get full-scale production started, they'll capture a huge market share. Too much delay,
       however, and rival stuffer producers will surely bring out clone products to beat Amber Gel to
       the market niche. You can be sure that Amber Gel's success has not gone unnoticed in the
       boardrooms of Strice Foods competitors.</p>`),

    page("Player Handouts", "PLAYER HANDOUT 2 — Speedprint, Metro (p.65)",
      `<p><strong>Excerpt from the Metro Section of the Seattle Speedprint</strong></p>
       <p>Amanda Lockhart, otherwise known as the simsense star Euphoria, disappeared from her
       penthouse home Thursday night. Her disappearance came shortly before Euphoria was scheduled to
       make several weekend appearances in the Seattle area. Lone Star spokesmen say that an
       investigation is underway. The only officially released information is that the star was
       definitely kidnapped, but no suspects were mentioned.</p>
       <p>Vincent Burroughs, Strice Foods spokesman, blames rival corporations for the star's
       disappearance. Euphoria's scheduled weekend appearances were to be promotions for Strice Foods'
       new Amber Gel product. In an interview, Burroughs stated that rival companies "were jealous of
       the success of our new product. They had to prevent Euphoria's promotions, and [kidnapping
       Euphoria] is the kind of underhanded techniques you can expect from our competitors." Lone Star
       would not confirm or deny the possibility that a corporate extraction team was responsible for
       the kidnapping. One Lone Star source did admit that evidence on the scene suggests that the
       kidnapping did not appear to have been a professional job. He cited that "the type of weapons
       apparently used and the sloppiness of execution suggests the likelihood that a fan cult gang was
       responsible rather than a team of professionals."</p>
       <p>Though Euphoria was absent, the first scheduled promotional event at the Renraku Arcology was
       not cancelled Friday afternoon. Attendance was meager and the crowd restless and angry. Strice
       Foods announced that it was not planning to cancel either of the succeeding two promotional
       events, either. One city government spokesman announced that it might have to cancel the shows
       to prevent riots from breaking out among the crowds when Euphoria did not appear.</p>`),

    page("Player Handouts", "Seattle News-Intelligencer — success handout (p.64)",
      `<p><em>GAMEMASTER'S NOTE: If the players are successful, give them this to read.</em></p>
       <p><strong>Seattle News-Intelligencer Update-Net January 15/14:00/Local Seattle Stories</strong></p>
       <h3>TODAY'S HEADLINES:</h3>
       <p><strong>INTERNATIONAL</strong><br>
       &bull; A European policlub known as "the Revenants" takes credit for the recent bombing of
       corporate shuttle.<br>
       &bull; A demonstration by Australian government employees demanding higher pay increases is
       forcibly broken up with the aid of several corporate security teams.</p>
       <p><strong>LOCAL</strong><br>
       &bull; City officials warn that travel into all tribal lands may be further restricted.<br>
       &bull; Lone Star confiscates over 20,000 BTL chips in breaking up one of the city's largest
       smuggling rings.<br>
       &bull; Universal Brotherhood announces plans for three more Barrens missions.</p>
       <p><strong>BUSINESS</strong><br>
       &bull; Lone Star's city contract is up for renewal. Negotiations begin next week.<br>
       &bull; Strice Foods announces it is withdrawing its new product, Amber Gel, from the market.</p>
       <p><strong>ENTERTAINMENT</strong><br>
       &bull; MegaMedia announces the retirement of their mega-big simstar, Euphoria.</p>
       <p><strong>SPORTS</strong><br>
       &bull; "Mauler" Tate, star of the Screamers, is given his unconditional release for refusal to
       take experimental steroids.</p>
       <h3>REVENANTS CLAIM BOMB</h3>
       <p>LONDON (BNI)&mdash; The elusive European policlub known as "the Revenants" today claimed
       responsibility for last week's bombing of the Werner-Voss corporate shuttle on its run from
       Berlin to London. The shuttle, a British National Aerospace T306, exploded over the English
       Channel, killing all 175 aboard. From examined wreckage, aviation experts have determined the
       cause to be an incendiary device. How the device was planted in spite of stringent security
       measures remains a mystery.</p>
       <p>It has been reported that BBC-VI received an extensive data-pak from the Revenants detailing
       the nature and placement of the explosive device. Authorities have yet to release any
       information, pending further investigation. Continued on page I2.</p>
       <h3>STRICE DROPS AMBER GEL</h3>
       <p>SEATTLE (API)&mdash; In a surprise move, Strice Foods today announced that it was suspending
       distribution of its popular stuffer, Amber Gel. Strice representatives denied reports that this
       was in any way connected to the cancelled Euphoria promotions just over a week ago.</p>
       <p>Strice representives also denied published reports that MegaMedia, the simsense giant, had
       launched a military operation against Strice's Amber Gel production facility last month.
       MegaMedia had no comment.</p>
       <p>Industry experts reacted with amazement at the Strice announcement. "That's wild," said Nik
       Elliot, industry analyst. "Amber Gel is their numero uno. Why on earth would they kill it?"
       Continued on page B1</p>
       <h3>EUPHORIA RETIRES, FANS WAIL</h3>
       <p>SEATTLE (EntNet)&mdash;MegaMedia Inc., the simsense conglomerate, announced yesterday that
       their highest-grossing star, Euphoria, would be retiring following the completion of her latest
       sim. MegaMedia spokesperson Angela Lane, citing "personal confidentiality," refused comment on
       whether or not the star's retirement was linked to her recent abduction. Knight Errant Security
       is conducting an investigation into the abduction along with local Lone Star forces, but it has
       not yet issued a statement. Rumors continue to circulate as to the nature of that abduction,
       some saying it was a failed kidnapping by a deranged fan.</p>
       <p>According to Lane, Euphoria would not be making a public statement until after the completion
       of <em>Against the Hive Masters</em> (formerly <em>Jungle Princess</em>), her latest project
       currently in studio production at MegaMedia. Euphoria's long-time manager, Robert Carrone, has
       said that <em>Hive Masters</em> is already over-budget and is still not close to completion.</p>
       <p>Lou Buckminster, founder amd president of the international Euphoria fanclub, Euphoriacs,
       expressed shock and disbelief. "It can't really be true! She wouldn't do that to us! She
       wouldn't leave us like this. We're her fans, we made her famous! She owes us!" Mr. Buckminster
       went on to encourage all of Euphoria's fans worldwide to fax the star and convince her to
       reconsider her retirement.</p>
       <p>Euphoria burst upon the simsense scene in 2048 with <em>Shotgun Blues</em>, a bizarre tale of
       a crazed Indian who kidnapped a native tourist and dragged her through the Native American
       Nations while he searched for his long-lost shotgun.</p>
       <p>Industry insiders continue to speculate that Euphoria's retirement stems from personal
       conflict with her frequent co-star, Hans Vandenburg. MegaMedia publicists, however, deny such
       rumors. Said Carrone, "Sure she bugs him occasionally, but she does that to everyone."</p>
       <p><em>Go 1: Local News / 2: World News / 3: Sports News / 4: Weather Update / 5: Business Report
       / 6: Lifestyle features / 7: Entertainment</em></p>`),

    page("Player Handouts", "MEGAMEDIA INCORPORATED — Contract (p.63)",
      `<p style="text-align:center"><strong>MEGAMEDIA INCORPORATED</strong></p>
       <p><strong>CONTRACT</strong></p>
       <p>This Agreement, in consideration of the mutual covenants of the parties heretofore mentioned,
       is made at ______________, this ____ day of ___________ 2050 by and between <strong>MEGAMEDIA
       INCORPORATED</strong>, Seattle UCAS, a Multinational Corporation, (herein called
       <strong>"MEGAMEDIA CORPORATION"</strong>), and</p>
       <p>_______________________________ (herein "Contractee").</p>
       <p><strong>THE CONTRACTEE</strong></p>
       <p>1. Hereby warrants that he shall make all due and proper effort to undertake the operation for
       <strong>MEGAMEDIA INCORPORATED</strong> as described below&mdash;</p>
       <p style="text-align:center">(Attach sufficient Riders as neccessary)</p>
       <p>(herein called "Mission") and that he will attempt to accomplish said mission using all
       resources at his disposal in a proper and efficient manner. Said resources, provided by
       <strong>MEGAMEDIA INCORPORATED</strong>, as stated below, if consisting of physical weaponry,
       electronic gear, or vehicles will be returned to <strong>MEGAMEDIA INCORPORATED</strong> at the
       conclusionn of said Mission, minus expendables.</p>
       <p>2. States that he shall be exclusively responsible for return of said resources and will be,
       and is, solely responsible for recompensation of <strong>MEGAMEDIA INCORPORATED</strong> for
       non-expendable resources lost during the course of the Mission.</p>
       <p>3. Agrees to discuss no item, fact, piece of information, or data relating to said Mission to
       anyone inside or outside of <strong>MEGAMEDIA INCORPOATED</strong> without the expressed written
       consent of a senior official of <strong>MEGAMEDIA INCORPORATED</strong> from the public relations
       department, or an executive of the firm.</p>
       <p>4. Hereby assigns and transfers to <strong>MEGAMEDIA INCORPORATED</strong> and its assigns the
       following rights:</p>
       <p>a. All rights in the work of dramatization, motion picture, trideo, simulated senses,
       television rights (including rights of mechanical recording, transmission and reproduction by
       radio, television and any other medium known or to be known), in the United Canadian and American
       States, and in its possessions, and in all foreign countries.</p>
       <p>b. The full and exclusive right to publish, print, reprint, copy, sell, vend and market the
       work and any subsequent or revised editions thereof (including regular trade and "paperback"
       editions), during the whole term of its copyright and all the renewals thereof in the United
       Canadian and American States and its possessions, and throughout the world.</p>
       <p>c. Second and third serial rights, abridgement, condensation, selection, and other serial and
       publication rights following book publication, of, in, or to said work in the United Canadian and
       American States. This includes the rights to issue or license to issue said work in a Book Club
       edition.</p>
       <p>d. The sole and exclusive right to grant licenses for the publication of said work or parts
       thereof in the English language, or for translations of said work into foreign languages, and for
       the exercise of the other rights enumerated in paragraphs a, b, c above, in any foreign country.</p>
       <p>5. Agrees to accomplish said Mission at indicated time, within the means at his disposal, in
       exchange for the terms of payment indicated below.</p>
       <p>6 The Contractee agrees not to undertake a Mission against <strong>MEGAGMEDIA
       CORPORATION</strong> in any way connected to the facts or circumstances of this contracted
       Mission, in perpetuity, and agrees not to undertake any Mission of any kind against
       <strong>MEGAMEDIA CORPORATION</strong> for thirty (30) days following the completion of this
       contracted Mission.</p>
       <p><strong>MEGAMEDIA CORPORATION AGREES:</strong></p>
       <p>5. To support the Contractee to the best of their ability in the execution of the contracted
       Mission within the time frame specified in separate negotiations.</p>
       <p>6. To provide the Contractee with all available information and intelligence regarding said
       contract Mission and its inclusive elements.</p>
       <p>7. To assume full responsibility for said Mission within the agreements and provisions of the
       Corporate Interaction Act of 2038 as agreed to and signed by <strong>MEGAMEDIA CORPORATION</strong>,
       and filed with the Center For Corporate Actions, Paris, France, on the date of inception.</p>
       <p>8 To pay to the Contractee less any sum of money which <strong>MEGAMEDIA CORPORATION</strong>
       may be required to deduct or withhold by reason of non-compliance with the letter or spirit of
       aforementioned contract points, the following sums on the following schedule:</p>
       <p>This agreement shall be binding upon and inure to the benefit of the executors, administrators
       and assigns of the Contractees and upon the successors and assigns of <strong>MEGAMEDIA
       CORPORATION</strong>.</p>
       <p>IN WITNESS WHEREOF, the parties have executed this agreement and affixed their signatures
       hereto on the date first above mentioned.</p>
       <p>CONTRACTEE _____________________________</p>
       <p>MEGAMEDIA CORPORATION, by _____________________________<br>
       Robert Carrone, Vice President</p>
       <p>As Overseen By, in accordance with Intermediary Law, _____________________________<br>
       August Dorn, Independent Contract Overseer</p>`)
  ])
];

// Visual handouts — art delivered for the table, ordered as the adventure
// reaches it. Names, captions and file order all come from the manifest, so the
// journal and the converted assets cannot drift apart.
const HANDOUT_JOURNAL = "Queen Euphoria — Visual Handouts";
const { handouts } = JSON.parse(readFileSync("tools/data/qe-handouts.json", "utf8"));
JOURNALS.push(journal(HANDOUT_JOURNAL, handouts.map((h, i) =>
  imagePage(HANDOUT_JOURNAL, h.name, h.out, h.caption, i * 100))));

let n = 0, pg = 0;
for (const j of JOURNALS) {
  writeFileSync(`${DIR}/${safeName(j.name)}_${j._id}.json`, JSON.stringify(j, null, 2) + "\n");
  n++; pg += j.pages.length;
}
console.log(`wrote ${n} journals (${pg} pages)`);
