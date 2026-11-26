import type { BrewMethod, Equipment } from "@/types/recipes";

/**
 * 沖法介紹頁（/[locale]/brew/[slug]）
 * 文字內容在翻譯檔的 BrewGuide.<slug> 底下。
 */
export interface BrewGuide {
  slug: string;
  /** 這一頁涵蓋的食譜器具類型 */
  methods: BrewMethod[];
  /** 這個沖法的主要器具（不含電子秤、磨豆機等共用器具） */
  gear: Equipment[];
  /** 食譜出處以外的參考資料 */
  references?: { label: string; url: string }[];
  /**
   * 購買連結（未來的 affiliate）。
   * 有內容時頁面才會顯示「購買推薦」區塊與揭露聲明。
   */
  buyLinks?: { label: string; url: string }[];
}

export const brewGuides: BrewGuide[] = [
  { slug: "v60", methods: ["V60"], gear: ["v60", "gooseneck_kettle"] },
  {
    slug: "switch",
    methods: ["V60 Switch", "Switch / Clever"],
    gear: ["hario_switch"],
  },
  {
    slug: "kalita-wave",
    methods: ["Kalita Wave"],
    gear: ["kalita_wave", "gooseneck_kettle"],
  },
  {
    slug: "origami",
    methods: ["Origami"],
    gear: ["origami", "wave_filter", "gooseneck_kettle"],
  },
  { slug: "chemex", methods: ["Chemex"], gear: ["chemex", "gooseneck_kettle"] },
  { slug: "aeropress", methods: ["Aeropress"], gear: ["aeropress"] },
  { slug: "french-press", methods: ["French Press"], gear: ["french_press"] },
  { slug: "moka-pot", methods: ["Moka Pot"], gear: ["moka_pot", "stove"] },
  {
    slug: "siphon",
    methods: ["Siphon"],
    gear: ["siphon"],
    references: [
      {
        label: "Hario UK – Syphon brew guide",
        url: "https://www.hario.co.uk/pages/brew-guides-syphon",
      },
    ],
  },
];

export const getGuideForMethod = (method: BrewMethod) =>
  brewGuides.find((g) => g.methods.includes(method));
