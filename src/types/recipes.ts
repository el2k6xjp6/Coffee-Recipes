import { BREW_STEP_TYPES, SWITCH_STATUS } from "@/constants/recipes";

export type BrewMethod =
  | "V60" // 錐形代表
  | "Kalita Wave" // 平底代表 (新增)
  | "Origami" // 折紙濾杯 (新增)
  | "V60 Switch" // 浸泡/手沖切換
  | "Switch / Clever" // 聰明濾杯
  | "Aeropress" // 愛樂壓
  | "French Press" // 法式濾壓壺
  | "Chemex" // 美式經典
  | "Moka Pot" // 摩卡壺 (新增)
  | "Siphon"; // 虹吸壺 (新增)

export interface BrewStep {
  type: BrewStepType;
  startAt: number;
  targetWater: number;
  noteKey: string;
  temp?: number;
  switch?: SwitchStatus;
}

export type Equipment =
  | "v60" // Hario V60 02
  | "hario_switch" // Hario Switch（可用聰明濾杯替代）
  | "aeropress"
  | "french_press"
  | "chemex"
  | "scale" // 電子秤
  | "grinder" // 磨豆機
  | "gooseneck_kettle" // 細口手沖壺
  | "temp_kettle" // 溫控壺（需要兩種水溫的食譜）
  | "thermometer"
  | "spoon"
  | "ice";

export interface Recipe {
  id: string;
  method: BrewMethod;
  nameKey: string;
  author: string;
  descriptionKey: string;
  defaultCoffee: number;
  ratio: number;
  temp: number;
  grindSize: string;
  steps: BrewStep[];
  /** 必備器具 */
  equipment: Equipment[];
  /** 選用器具（有更好，沒有也能做） */
  optionalEquipment?: Equipment[];
  /** 原始出處（影片 / 文章） */
  sourceUrl?: string;
  /** 預計總沖煮時間（秒），未設定時以最後一步 + 30 秒估算 */
  totalTime?: number;
  /** 步驟秒數尚未對照原始影片確認 */
  needsReview?: boolean;
}

export type BrewStepType =
  (typeof BREW_STEP_TYPES)[keyof typeof BREW_STEP_TYPES];
export type SwitchStatus = (typeof SWITCH_STATUS)[keyof typeof SWITCH_STATUS];
