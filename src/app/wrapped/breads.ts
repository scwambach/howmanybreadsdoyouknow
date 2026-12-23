export const WRAPPED_YEAR = 2026;

/** null means they submitted nothing, which the homepage also accepts. */
export type BreadCount = number | null;

export const parseBreads = (
  raw: string | string[] | undefined,
): BreadCount => {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value?.trim()) return null;
  const count = Number(value);
  return Number.isFinite(count) ? count : null;
};

export const formatBreads = (count: BreadCount): string => {
  if (count === null) return "?";
  if (Math.abs(count) >= 1e12) return "Too many";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    count,
  );
};

export const breadNoun = (count: BreadCount) =>
  count === 1 ? "bread" : "breads";

export const countRemark = (count: BreadCount): string => {
  if (count === null) return "You left it blank. We said ok anyway.";
  if (count < 0) return "You owe us bread.";
  if (count === 0) return "Not even toast.";
  if (!Number.isInteger(count)) return "Somebody took a bite of the last one.";
  if (count === 1) return "We bet it's white.";
  if (count < 5) return "Enough for one sandwich.";
  if (count < 20) return "A respectable basket.";
  if (count === 42) return "That was the example number. We noticed.";
  if (count < 100) return "You have opinions about crust.";
  if (count < 1000) return "Name them.";
  return "No you don't.";
};

export type Personality = { name: string; description: string };

export const personalityFor = (count: BreadCount): Personality => {
  if (count === null)
    return {
      name: "The Unlabeled Loaf",
      description: "No name, no date, back of the freezer. Probably fine.",
    };
  if (count < 0)
    return {
      name: "The Breadwinner't",
      description: "You have somehow lost breads you never had.",
    };
  if (count < 1)
    return {
      name: "The Flour",
      description: "All of the potential. None of the bread.",
    };
  if (count < 5)
    return {
      name: "The Heel",
      description: "Small, tough, and always the last one picked.",
    };
  if (count < 20)
    return {
      name: "The Sandwich Loaf",
      description: "Reliable. Pre-sliced. Nobody has ever written a poem about you.",
    };
  if (count < 100)
    return {
      name: "The Sourdough",
      description: "You have a starter. It has a name. We've all met it.",
    };
  if (count < 1000)
    return {
      name: "The Crouton",
      description: "Hard to believe, and a little too confident in a salad.",
    };
  return {
    name: "The Yeast",
    description: "Left alone for an hour, your number doubles.",
  };
};

const TOP_BREADS = [
  { name: "White", emoji: "🍞" },
  { name: "Toast", emoji: "🍞" },
  { name: "Long", emoji: "🥖" },
  { name: "Bagel", emoji: "🥯" },
  { name: "Hot dog bun", emoji: "🌭" },
];

/** You can't have a favorite bread you don't know, so the list runs out. */
export const topBreadsFor = (count: BreadCount) =>
  TOP_BREADS.map((bread, index) => ({
    ...bread,
    known: count === null || count >= index + 1,
  }));
