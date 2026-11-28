import { BREW_STEP_TYPES, SWITCH_STATUS } from "@/constants/recipes";
import type { GrinderId } from "@/data/grinders";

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
  /** 注水應在第幾秒前倒完（只有出處明確寫出時才填） */
  pourUntil?: number;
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
  | "ice"
  | "kalita_wave" // Kalita Wave 155
  | "wave_filter" // 波浪型濾紙
  | "origami"
  | "moka_pot"
  | "siphon"
  | "stove";

/** 沖完後的回饋 */
export type FeedbackIssue =
  | "sour"
  | "bitter"
  | "weak"
  | "strong"
  | "fast"
  | "slow"
  | "good";

export type Difficulty = "beginner" | "intermediate" | "advanced";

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
  /** 內容最後更新日期（YYYY-MM-DD），用於 sitemap 的 lastmod */
  updatedAt: string;
  /** 難度：首頁依此排序，新手友善的排前面 */
  difficulty: Difficulty;
  /** 冰塊重量（以 defaultCoffee 為基準，會跟粉量等比例換算） */
  ice?: number;
  /** 預計總沖煮時間（秒），未設定時以最後一步 + 30 秒估算 */
  totalTime?: number;
  /** 原始出處明確寫出的磨豆機刻度，優先於通用對照表 */
  grinderSettings?: { grinder: GrinderId; value: string }[];
  /** 粕谷哲 4:6：可選擇風味與濃度，步驟會依選項重新產生 */
  fourSixOptions?: boolean;
  /** 食譜專屬的準備事項（翻譯 key），會加在準備清單最後 */
  prepNoteKeys?: string[];
  /** 水在爐上加熱（摩卡壺、虹吸壺），準備清單不顯示「把水加熱到 X°C」 */
  heatOnStove?: boolean;
  /** 食譜頁底部的深入解說（翻譯檔 Explainer.<key>）；多個食譜可共用同一篇 */
  explainerKey?: "four_six" | "devil";
  /** 食譜專屬的調整建議（翻譯 key），會接在通用建議後面 */
  feedbackTips?: Partial<Record<FeedbackIssue, string>>;
  /** 步驟秒數尚未對照原始影片確認 */
  needsReview?: boolean;
}

export type BrewStepType =
  (typeof BREW_STEP_TYPES)[keyof typeof BREW_STEP_TYPES];
export type SwitchStatus = (typeof SWITCH_STATUS)[keyof typeof SWITCH_STATUS];
