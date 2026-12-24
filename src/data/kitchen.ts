export const recipes = [
  { id: "soup", name: "Smoked tomato soup", tool: "Lift the pot lid", steps: ["Halve the tomatoes and smoke them over apple wood for forty minutes.", "Simmer them with onions, garlic and yesterday’s bread.", "Blend, sieve, and finish with green basil oil."] },
  { id: "pie", name: "Mushroom pie", tool: "Open the oven", steps: ["Fry four kinds of mushroom hard, in small batches.", "Stir in leeks, thyme and a spoon of mustard.", "Lay on the lid, crimp the edge, and bake until it is the colour of the door."] },
  { id: "bream", name: "Whole sea bream", tool: "Uncover the pan", steps: ["Dry the skin well. Wet skin sticks.", "Fill the fish with fennel tops and lemon.", "Six minutes a side, then rest it on warm salt."] },
] as const;
export const spices = [["Paprika", "Sweet and smoky. It goes in the soup."], ["Mustard seed", "Sharp. It wakes up the pie."], ["Fennel seed", "Tastes of aniseed. For the bream."], ["Chilli", "Hot. Ask for more if you like."], ["Turmeric", "Earthy and very yellow. Good on cauliflower."], ["Black pepper", "On nearly everything."]] as const;
