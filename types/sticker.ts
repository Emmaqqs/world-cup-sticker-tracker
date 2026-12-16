export interface Sticker {
  code: string;
  normalized_code: string;
  title: string;
  section: string;
  country: string;
  type: "standard" | "foil";
}

export interface StickerWithQuantity extends Sticker {
  quantity: number;
}

export type CollectionMap = Record<string, number>;

export type StickerStatus = "missing" | "owned" | "duplicate";

export function getStickerStatus(quantity: number): StickerStatus {
  if (quantity === 0) return "missing";
  if (quantity === 1) return "owned";
  return "duplicate";
}
