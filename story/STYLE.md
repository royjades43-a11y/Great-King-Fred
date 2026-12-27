# PesaBrain story style: show what is said

The rule: **if the voiceover names it, the viewer sees it.** A farmer means we see the farmer. If the farmer goes to the hospital, we cut to the hospital. All of it is drawn in our style: ledger-paper colours, flat shapes, thick ink lines, the Bean/Impulse/Calc cast.

This sits on top of the EP07 engine (big sets, a moving camera, short hero words, visuals timed to the voice). EP07 was mostly Bean *presenting*. From EP08 on, Bean and friends *act it out*.

## The 6 rules for writing beats

1. **Every noun and every place in a line gets a picture.** Go through the line and underline the who, the where and the what. For example: "Six friends walk into a restaurant" gives six beans plus the restaurant set. "A neighbour wins a BMW" gives the suburb set, a crown on the neighbour and a shiny car in the driveway.
2. **Verbs are animation.** If someone walks, they walk across the set. If someone orders, a plate slides onto the table. If someone pays, the bill drops into their hand. If someone goes broke, the car gets towed. Never show a still picture for an action word.
3. **A change of place is a camera move, not a fade.** If the story moves to the hospital, the camera pans to the hospital or a door opens onto it. Fades are only for jumps in time ("1913", "six months later"), and those get a date stamp.
4. **People are beans in costume.** `person(role)`: farmer, doctor, nurse, patient, chef, cashier, waiter, boss, worker, builder, student, `gent1913`, winner and so on. Named characters always keep the same colour (Pip pink, Mo slate, Jules green). Bean is always the yellow one with the sprout.
5. **Numbers ride on objects.** "$14" goes on the salad's price tag. "$61 each" goes on the bill. "2.4%" goes on the neighbour's house. Avoid numbers floating in empty space.
6. **Text on screen stays at 1–4 words.** The picture tells the story. The hero word tag (top left) only names the idea: SPLIT = ORDER MORE, CASCADE, MOVE 1. Study citations go on a small paper note at the bottom.

## Writing scripts for this style

- Prefer **true stories with a person, a place and an event** to abstract claims. "Arthur moved to Long Island and spent beyond his means" is drawable. "Social comparison drives consumption" isn't.
- Give the friends **names and orders** (Pip orders the lobster). Concrete details become concrete frames.
- Pick **one setting to open and close in** (EP08 uses the restaurant), so the ending has somewhere to come back to.
- Each paragraph should name **its place in the first sentence**, so the cut lands on the right word.

## The library (`story/tools/world.mjs`)

| Kind | What's there |
|---|---|
| Places (`PLACES.*`) | farm, hospital (outside), ward (inside), office, bank, market, kitchen, restaurant, suburb, oldtown (1900s), civic(label) for a court, library and so on, hall (fair/booths), beach, living (living room) |
| People (`person(role, o)`) | farmer, doctor, nurse, patient, chef, cashier, waiter, boss, worker, builder, student, gent1913, partygoer, winner, winter, friendBun, friendCurls. Colours: `FOLK.pip/mo/jules/sam/kit/dee` |
| Props (`P.*`) | ambulance, tractor, newspaper, comicStrip, lotteryTicket, bigCheck, newCar, plate(steak/salad/lobster/cake), glass, bill, feedPhone, suitcase, forSale, paintCan, piggyBank, ruler, thoughtCompare |

Every place is a wide world: x −800..3200, ground at y 940, main action area x 0..2400. That's the same coordinate system as the EP07 sets, so `cam: [x, y, zoom]` works the same way.

- `node story/tools/gallery.mjs` renders `story/out/library.jpg`, the whole library on one sheet.
- `story/tools/board.mjs` turns a list of frames into a storyboard sheet. See `ep08/tools/story.mjs`.

Add a new place or role whenever a script needs one. A new place takes about 20 lines of SVG.
