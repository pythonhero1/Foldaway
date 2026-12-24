export type Season = "spring" | "summer" | "autumn" | "winter";
export const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const seasonOf = (m: number): Season => (m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter");
export const midMonth: Record<Season, number> = { spring: 4, summer: 7, autumn: 10, winter: 1 };
/** What stands in the four beds, season by season. */
export const beds: Record<Season, string[]> = { spring: ["Asparagus", "Radishes", "Peas", "Rhubarb"], summer: ["Tomatoes", "Strawberries", "Courgettes", "Sunflowers"], autumn: ["Pumpkins", "Beetroot", "Mushrooms", "Sweetcorn"], winter: ["Leeks", "Kale", "Sprouts", "Parsnips"] };
export const crops: { name: string; months: [number, number]; use: string }[] = [
  { name: "Asparagus", months: [4, 6], use: "Grilled, with an egg" }, { name: "Radishes", months: [4, 9], use: "On the table while you wait" }, { name: "Peas", months: [5, 8], use: "Beside the chicken" }, { name: "Rhubarb", months: [2, 6], use: "In the jelly, before strawberries" },
  { name: "Strawberries", months: [5, 9], use: "Strawberry jelly" }, { name: "Tomatoes", months: [6, 10], use: "Smoked tomato soup" }, { name: "Courgettes", months: [6, 9], use: "Fried, with mint" }, { name: "Sweetcorn", months: [8, 10], use: "Buttered, on the cob" },
  { name: "Beetroot", months: [9, 3], use: "Beetroot parcels" }, { name: "Mushrooms", months: [9, 2], use: "Mushroom pie" }, { name: "Pumpkins", months: [9, 12], use: "Roasted in wedges" }, { name: "Leeks", months: [10, 3], use: "Under the bream" }, { name: "Kale", months: [11, 4], use: "Crisped in the oven" }, { name: "Parsnips", months: [11, 3], use: "Roasted with honey" },
];
