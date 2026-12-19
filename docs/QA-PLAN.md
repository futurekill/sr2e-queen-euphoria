# QA plan — Queen Euphoria

Automated: `npm run validate` (pack shape, unique ids including scene walls,
regions and behaviours, embedded item ids, journal images on disk) and
`npm run lint`. Everything below is manual, in a world with sr2e enabled.

## Import
- [ ] **Queen Euphoria (Adventure) → Import** brings in the cast, journals and
      scenes with no errors in the console.
- [ ] A scene dragged alone from **Queen Euphoria — Scenes** has its walls, doors
      and regions (fixed in 0.6.1).

## Scenes
- [ ] Hive Exterior, Main and Lower Level: walls line up with the art, doors open.
- [ ] Stepping onto a stair, elevator or doorway region offers to move the token
      to the linked floor, and the view follows.
- [ ] Glass walls block movement but not sight.

## Cast and journals
- [ ] Each cast member's sheet opens with its items, spells and portrait.
- [ ] **Strice IC (0.14.0):** the Cast has ten Strice IC; each shows its portrait, links to the Strice Foods Host, and takes the host's Security Code and alert.
- [ ] The Visual Handouts journal shows every image; **Show Players** works.

## Soundboard (qe-audio)
- [ ] Import **Queen Euphoria — Soundboard → QE Soundboard — Act 1: The Job**.
- [ ] Clicking a sound plays it for every connected client; it doesn't loop, and the
      playlist never plays on its own.
- [ ] Each line sounds right for its character and says what its label says.
- [ ] **Act 1: The Vans**: Osprey's three radio lines sound like a radio; the rest don't.
- [ ] **Act 2: The Twist → Newscast: Euphoria vanishes again** plays the whole report (about 2:33): the opening sting,
      Dana's headlines over music, the live cross to Marcus with street noise under him, the resident's interview,
      back to Dana, the break sting (made by tools/newscast/, not by gen-audio). Reviewed by the owner 2026-11-18.
- [ ] **Act 2 (0.13.0)**: Missing Persons (Garrety's), Hey, Vince!, A MegaMedia Production and Picking Up the
      Pieces are new playlists; Magic Crafts and Audience with the Queen have new clips at the top (ambience) and,
      for the Hive, the end (Carrone). The four "Carrone (radio)" lines sound like a radio. Loops repeat; nothing else
      does. Carrone's offer says "nuyen", not "yuan".
- [ ] **To Catch A Star → Overheard … in the garage** plays all 19 lines, ending on
      Euphoria's "I'm not getting older down here." (made by hand, not by gen-audio).

## Foundry v14
- [x] On 14.369 every pack opens with no invalid entry (2026-12-19). Repeat on each new v14 build the table moves to.
