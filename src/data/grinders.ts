/**
 * 磨豆機刻度參考
 * 數字取自 Honest Coffee Guide 各機型頁面的「依沖煮方式」對照表，
 * 皆從歸零（磨盤鎖緊）起算。只收錄查得到資料的機型。
 */

/** 對應 Honest Coffee Guide 表格中的沖煮方式 */
export type GrindCategory =
  | "pour_over"
  | "steep_release"
  | "aeropress"
  | "french_press"
  | "moka"
  | "siphon";

/** clicks：格數；rotation：1Zpresso 的「圈.數字.格」；setting：電動磨豆機的段數 */
export type GrinderUnit = "clicks" | "rotation" | "setting";

export type GrinderId =
  | "comandante_c40"
  | "1zpresso_k_ultra"
  | "1zpresso_jx_pro"
  | "timemore_c2"
  | "timemore_c3"
  | "baratza_encore";

export interface Grinder {
  id: GrinderId;
  name: string;
  unit: GrinderUnit;
  ranges: Record<GrindCategory, [string, string]>;
  sourceUrl: string;
}

export const grinders: Grinder[] = [
  {
    id: "comandante_c40",
    name: "Comandante C40 MK4",
    unit: "clicks",
    ranges: {
      pour_over: ["16", "34"],
      steep_release: ["17", "30"],
      aeropress: ["12", "35"],
      french_press: ["26", "40"],
      moka: ["14", "24"],
      siphon: ["14", "29"],
    },
    sourceUrl:
      "https://honestcoffeeguide.com/comandante-c40-mk4-grind-settings",
  },
  {
    id: "1zpresso_k_ultra",
    name: "1Zpresso K-Ultra",
    unit: "rotation",
    ranges: {
      pour_over: ["0.5.4", "1.0.0"],
      steep_release: ["0.6.0", "1.0.0"],
      aeropress: ["0.4.3", "1.0.0"],
      french_press: ["0.9.1", "1.0.0"],
      moka: ["0.4.8", "0.8.6"],
      siphon: ["0.5.0", "1.0.0"],
    },
    sourceUrl: "https://honestcoffeeguide.com/1zpresso-k-ultra-grind-settings",
  },
  {
    id: "1zpresso_jx_pro",
    name: "1Zpresso JX-Pro",
    unit: "rotation",
    ranges: {
      pour_over: ["2.2.2", "5.0.0"],
      steep_release: ["2.4.3", "4.5.0"],
      aeropress: ["1.7.2", "5.0.0"],
      french_press: ["3.7.3", "5.0.0"],
      moka: ["1.9.3", "3.6.0"],
      siphon: ["2.0.2", "4.3.2"],
    },
    sourceUrl: "https://honestcoffeeguide.com/1zpresso-jx-pro-grind-settings",
  },
  {
    id: "timemore_c2",
    name: "Timemore C2",
    unit: "clicks",
    ranges: {
      pour_over: ["13", "29"],
      steep_release: ["15", "26"],
      aeropress: ["11", "30"],
      french_press: ["22", "30"],
      moka: ["12", "20"],
      siphon: ["12", "25"],
    },
    sourceUrl: "https://honestcoffeeguide.com/timemore-c2-grind-settings",
  },
  {
    id: "timemore_c3",
    name: "Timemore C3",
    unit: "clicks",
    ranges: {
      pour_over: ["11", "24"],
      steep_release: ["12", "21"],
      aeropress: ["9", "25"],
      french_press: ["19", "25"],
      moka: ["10", "17"],
      siphon: ["10", "21"],
    },
    sourceUrl: "https://honestcoffeeguide.com/timemore-c3-grind-settings/",
  },
  {
    id: "baratza_encore",
    name: "Baratza Encore",
    unit: "setting",
    ranges: {
      pour_over: ["7", "28"],
      steep_release: ["9", "24"],
      aeropress: ["3", "29"],
      french_press: ["19", "40"],
      moka: ["5", "17"],
      siphon: ["6", "23"],
    },
    sourceUrl: "https://honestcoffeeguide.com/baratza-encore-grind-settings",
  },
];
