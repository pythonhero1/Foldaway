export const people = [
  { id: "ada", name: "Ada Pell", job: "Runs the stove", line: "I tried to retire once. I lasted until lunch.", more: "Ada has cooked for thirty years and still tastes every pan. The mushroom pie is Ada’s, and the recipe is not written down." },
  { id: "bram", name: "Bram Otley", job: "Bakes the bread", line: "The oven goes on at four. So do I.", more: "Bram makes every loaf, every pie lid and the pleats on the beetroot parcels, sixteen folds to each." },
  { id: "cleo", name: "Cleo Marsh", job: "Looks after the room", line: "I know where you sat last time.", more: "Cleo runs the dining room and remembers birthdays, allergies and which table wobbles." },
  { id: "dev", name: "Dev Anand", job: "Grows the vegetables", line: "If it’s on your plate, I probably talked to it.", more: "Dev looks after the four beds behind the kitchen and decides, more than anyone, what is on the menu." },
  { id: "edie", name: "Edie Frost", job: "Makes the puddings", line: "A jelly should be slightly out of control.", more: "Edie trained as an engineer. It shows in the jelly, which has been tested on every table in the room." },
] as const;
export const hours = [["Monday", "Closed"], ["Tuesday to Thursday", "5 pm to 10 pm"], ["Friday and Saturday", "12 noon to 11 pm"], ["Sunday", "12 noon to 5 pm"]] as const;
export const address = ["Foldaway", "1 Crease Corner", "Paperton PT1 4LD"];
