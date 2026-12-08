// Prices from the official Nestling Space services flyer (Dec 2026). USD.
export type SessionPrice = {
  service: string;
  note?: string;
  inPerson: string;
  home: string;
};

export const sessionPrices: SessionPrice[] = [
  { service: "Personality discovery session", note: "First 30 minutes", inPerson: "Free", home: "Free" },
  { service: "Individual counselling", inPerson: "$40", home: "$50" },
  { service: "Couple counselling", inPerson: "$50", home: "$60" },
  { service: "Group counselling", inPerson: "$30", home: "$40" },
  { service: "Family counselling", inPerson: "$60", home: "$70" },
  { service: "Premarital counselling", inPerson: "$50", home: "$60" },
  { service: "Students / school counselling", inPerson: "$20", home: "$30" },
  { service: "Online counselling", inPerson: "$50", home: "—" },
];
