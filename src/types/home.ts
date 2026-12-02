// A card in the "In his words" carousel: a quotation, or a big number with a short explanation.
export type CarouselItem =
  | { kind: "quote"; text: string; who: string; source: string }
  | { kind: "fact"; big: string; title: string; text: string; dark?: boolean };
