export type Dish = { id: string; name: string; short: string; note: string; price: number; veg: boolean; months: [number, number] };
export const courses: { name: string; dishes: Dish[] }[] = [
  { name: "Starter", dishes: [
    { id: "soup", name: "Smoked tomato soup", short: "Soup", note: "Tomatoes smoked over apple wood, basil oil, warm bread", price: 9, veg: true, months: [6, 10] },
    { id: "beetroot", name: "Beetroot parcels", short: "Beetroot", note: "Pleated by hand, filled with goat’s curd and dill", price: 10, veg: true, months: [9, 3] },
    { id: "crab", name: "Crab on toast", short: "Crab", note: "Brown and white meat, lemon, a lot of butter", price: 13, veg: false, months: [4, 11] } ] },
  { name: "Main", dishes: [
    { id: "bream", name: "Whole sea bream", short: "Bream", note: "Roasted on the bone with fennel and lemon", price: 24, veg: false, months: [6, 12] },
    { id: "pie", name: "Mushroom pie", short: "Pie", note: "Four kinds of mushroom under a crimped lid", price: 18, veg: true, months: [9, 2] },
    { id: "chicken", name: "Half a roast chicken", short: "Chicken", note: "Brined overnight, with potatoes and peas", price: 22, veg: false, months: [1, 12] } ] },
  { name: "Pudding", dishes: [
    { id: "jelly", name: "Strawberry jelly", short: "Jelly", note: "Set just enough to wobble, with cold cream", price: 8, veg: false, months: [5, 9] },
    { id: "meringue", name: "Lemon meringue pie", short: "Meringue", note: "Sharp underneath, scorched on top", price: 8, veg: true, months: [1, 12] },
    { id: "cake", name: "Chocolate cake", short: "Cake", note: "Three layers, one cherry, no apology", price: 9, veg: true, months: [1, 12] } ] },
];
export const inMonth = ([a, b]: [number, number], m: number) => (a <= b ? m >= a && m <= b : m >= a || m <= b);
export const pick = (d: readonly number[]) => courses.map((c, i) => c.dishes[d[i]] ?? null);
export const bill = (d: readonly number[]) => pick(d).reduce((s, x) => s + (x?.price ?? 0), 0);
export const pounds = (n: number) => `£${n}`;
