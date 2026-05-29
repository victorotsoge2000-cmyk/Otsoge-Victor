/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  imageUrl?: string;
  imagePrompt?: string;
}

export type GarmentType = "bespoke_suit" | "evening_gown" | "power_blazer" | "bridal_couture" | "traditional_wear" | "casual_wear" | "cargo_pants" | "corporate_outfit" | "pants" | "skirt" | "bubu" | "picnic_wear";

export type TextileType = "french_lace" | "italian_wool" | "silk_organza" | "brocade" | "cashmere" | "satin" | "dull_face" | "crepe" | "chentley_lace" | "rubber_material" | "jersey_material" | "ankara" | "chiffon" | "silk" | "nylon_material" | "fur_material" | "polyester" | "sateen" | "knitted_material" | "embroidery" | "net" | "swade" | "lining_material";

export type OccasionType = "wedding_bridal" | "gala_redcarpet" | "boardroom_business" | "editorial";

export interface TailoringSpec {
  garmentType: GarmentType;
  textile: TextileType;
  occasion: OccasionType;
  chestSize: number;
  waistSize: number;
  hipsSize: number;
  heightCm: number;
}

export interface ConsultationBooking {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  preferredDate: string;
  preferredTimeSlot: string;
  sizingSpec?: TailoringSpec;
  extraNotes: string;
}
