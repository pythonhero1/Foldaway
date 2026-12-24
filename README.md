# Foldaway, a concept restaurant inside a pop-up book

**Dinner unfolds here.** The whole site is one paper book. Scroll and the pages turn, and a street, a table, a kitchen, a garden, a dining room and a stage stand up out of them.

> **This is a concept project.** The restaurant, the food and the people are made up, and no booking is real. Designed and built by [Oderinde Stephen](https://oderindestephen.com) as a portfolio piece.

**Live site:** [foldaway-psi.vercel.app](https://foldaway-psi.vercel.app)

![A pop-up book open on a paper street, with a red corner restaurant called Foldaway](docs/home.webp)

## What you can do

- **Open the book.** The cover swings back and the street stands up. Drag across it to fold it flat again.
- **Pick a season or make it evening.** Every page is repainted, and the colour of the site changes with it.
- **Fold up your supper.** Choose a starter, a main and a pudding. Each dish pops up on the tablecloth and the bill adds itself up.
- **Lift the lids.** Open the oven, uncover the pans and spin the spice wheel.
- **Turn the year.** A slider changes what stands in the four garden beds.
- **Book a paper table.** Full tables have people at them. Choose a free one and a card with your name folds up on it.
- **Meet the cast.** Choose someone and they step forward on the paper stage.
- **Tap almost anything.** Trees, people and plates wobble.

| Turning the page | Winter evening |
| --- | --- |
| ![The street folding away as the table appears underneath](docs/turn.webp) | ![The paper street at night with lit windows and snow on the roofs](docs/evening.webp) |
| **Supper** | **The kitchen** |
| ![A crab, a blue fish and a chocolate cake standing on a gingham cloth](docs/table.webp) | ![A paper kitchen with the oven open and a pie inside](docs/kitchen.webp) |
| **The garden in October** | **Booking a table** |
| ![Pumpkins, beetroot, mushrooms and sweetcorn in four beds](docs/garden.webp) | ![The dining room at night beside the booking form, with a name card on one table](docs/book.webp) |
| **The cast** | **The menu** |
| ![Five paper people on a stage with red curtains](docs/people.webp) | ![The starters, each with a paper picture of the dish](docs/menu.webp) |

![Four phone screens: the street, the table, the winter garden and the booking page](docs/mobile.webp)

## How it works

**It folds like real paper.** Each pop-up is glued to its page along a crease. `src/engine/spread.ts` takes one number, the angle between two pages, and works out where every piece must be. Nothing in the folding was animated by hand.

**It is cut, not painted.** Every window, leaf and carrot is a flat shape drawn in code and given the thickness of card (`src/engine/paper.ts`). The book uses no image textures, so the shadows between layers are real.

**A season is a change of paper.** All the art shares one list of 31 colours. Changing season blends that list, so every page is repainted in the same moment.

**One book, many addresses.** A single canvas sits behind every page. Going from Menu to Garden turns the pages in between.

**The small pictures come from the book too.** `scripts/stills.mjs` photographs single pieces for the menu, the recipes and the people.

## Speed and access

- Every page is static. The words arrive first and the book follows.
- Everything you can do in the picture can also be done with ordinary buttons, sliders and a keyboard.
- With reduced motion on, nothing swings or wobbles, and pages change at once.
- Without 3D graphics, still pictures take the book's place and the booking works as normal.
- The book rests when it is out of view or nothing is moving, and draws fewer pixels on a device that can't keep up.

## Built with

Next.js, React, Tailwind CSS, TypeScript and three.js. Tested with Vitest, Playwright and axe. The fonts are [Gasoek One](https://fonts.google.com/specimen/Gasoek+One) and [Figtree](https://fonts.google.com/specimen/Figtree), both under the SIL Open Font License.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3400. The checks are `npm run lint`, `npm run typecheck`, `npm test` and, after `npm run build`, `npm run test:e2e`.

Set `NEXT_PUBLIC_SITE_URL` to your own address when you deploy. On Vercel it is found automatically.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/app` | The pages |
| `src/components` | Controls, menu, booking, header and footer |
| `src/engine` | The book: paper, folding, camera and touch |
| `src/engine/scenes` | The six pop-up scenes |
| `src/data` | Dishes, crops, tables and people |
| `src/lib` | Booking rules and dates |
| `scripts` | Makes the stills, posters and these screenshots |
