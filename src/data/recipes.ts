import type { Recipe } from "@/types/recipes";
import { BREW_STEP_TYPES, SWITCH_STATUS } from "@/constants/recipes";

/**
 * 食譜資料
 * - targetWater 為「秤上累計重量」
 * - needsReview: 秒數尚未對照原始影片確認，UI 會顯示「待確認」
 */
export const recipes: Recipe[] = [
  // --- 粕谷哲 惡魔手沖 2025 新版（2025/1 公開）---
  {
    id: "god-devil-standard",
    explainerKey: "devil",
    difficulty: "advanced",
    updatedAt: "2026-11-26",
    method: "V60 Switch",
    nameKey: "recipes.god_devil_standard.name",
    author: "Tetsu Kasuya",
    descriptionKey: "recipes.god_devil_standard.description",
    defaultCoffee: 20,
    ratio: 15,
    temp: 92,
    grindSize: "Grind.Coarse",
    equipment: [
      "hario_switch",
      "scale",
      "grinder",
      "gooseneck_kettle",
      "temp_kettle",
    ],
    optionalEquipment: ["thermometer"],
    sourceUrl: "https://youtu.be/4FeUp_zNiiY",
    grinderSettings: [{ grinder: "comandante_c40", value: "28" }],
    totalTime: 210,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 50,
        temp: 92,
        switch: SWITCH_STATUS.CLOSED,
        noteKey: "steps.bloom",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 40,
        targetWater: 120,
        temp: 92,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.first_pour",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 90,
        targetWater: 200,
        temp: 92,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.second_pour",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 130,
        targetWater: 300,
        temp: 70,
        switch: SWITCH_STATUS.CLOSED,
        noteKey: "steps.pour_immersion_cool",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 165,
        targetWater: 300,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- 粕谷哲 惡魔手沖 初版 ---
  {
    id: "god-devil-switch",
    explainerKey: "devil",
    difficulty: "advanced",
    updatedAt: "2026-11-26",
    method: "V60 Switch",
    nameKey: "recipes.devil_pour.name",
    author: "Tetsu Kasuya",
    descriptionKey: "recipes.devil_pour.description",
    defaultCoffee: 20,
    ratio: 14,
    temp: 92,
    grindSize: "Grind.MediumFine",
    equipment: [
      "hario_switch",
      "scale",
      "grinder",
      "gooseneck_kettle",
      "temp_kettle",
    ],
    optionalEquipment: ["thermometer"],
    sourceUrl:
      "https://outpostcoffee.com/blogs/brew-at-home/tetsu-kasuyas-hario-switch-recipe-for-perfect-coffee",
    totalTime: 180,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 60,
        temp: 92,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.bloom",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 30,
        targetWater: 120,
        temp: 92,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.first_pour",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 75,
        targetWater: 280,
        temp: 70,
        switch: SWITCH_STATUS.CLOSED,
        noteKey: "steps.pour_immersion_cool",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 105,
        targetWater: 280,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- 粕谷哲 4:6（平衡版 60/60）---
  {
    id: "tetsu-kasuya-46",
    explainerKey: "four_six",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.tetsu_46.name",
    author: "Tetsu Kasuya",
    descriptionKey: "recipes.tetsu_46.description",
    defaultCoffee: 20,
    ratio: 15,
    temp: 92,
    grindSize: "Grind.Coarse",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle"],
    sourceUrl:
      "https://hario.co.uk/blogs/hario-ambassadors/hario-v60-recipe-interview-with-hario-ambassador-tetsu-kasuya",
    totalTime: 210,
    fourSixOptions: true,
    // 粕谷哲本人的調法（2016 WBrC 逐字稿、2022 Hario 訪談）
    feedbackTips: {
      sour: "Feedback.tip_46_sweeter",
      weak: "Feedback.tip_46_stronger",
      strong: "Feedback.tip_46_lighter",
    },
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 60,
        noteKey: "steps.bloom",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 45,
        targetWater: 120,
        noteKey: "steps.pour_sweetness",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 90,
        targetWater: 180,
        noteKey: "steps.pour_strength",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 135,
        targetWater: 240,
        noteKey: "steps.pour_strength",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 180,
        targetWater: 300,
        noteKey: "steps.pour_final",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 195,
        targetWater: 300,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- Matt Winton 五段注水（2021 WBrC 冠軍）---
  {
    id: "matt-winton-five-pour",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.winton_five_pour.name",
    author: "Matt Winton",
    descriptionKey: "recipes.winton_five_pour.description",
    defaultCoffee: 20,
    ratio: 15,
    temp: 93,
    grindSize: "Grind.Coarse",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle"],
    sourceUrl:
      "https://honestcoffeeguide.com/brew-recipes/matt-winton-v60-five-pour/",
    totalTime: 210,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 60,
        noteKey: "steps.pour_center_circle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 30,
        targetWater: 120,
        noteKey: "steps.pour_center_circle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 60,
        targetWater: 180,
        noteKey: "steps.pour_center_circle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 90,
        targetWater: 240,
        noteKey: "steps.pour_center_circle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 120,
        targetWater: 300,
        noteKey: "steps.pour_final",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 180,
        targetWater: 300,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- James Hoffmann Ultimate V60（原版 30g / 500g）---
  {
    id: "hoffmann-ultimate-v60",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.hoffmann_v60.name",
    author: "James Hoffmann",
    descriptionKey: "recipes.hoffmann_v60.description",
    defaultCoffee: 30,
    ratio: 16.7, // 30g / 500g
    temp: 100, // Hoffmann：越熱越好
    grindSize: "Grind.MediumFine",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle", "spoon"],
    sourceUrl: "https://www.youtube.com/watch?v=AI4ynXzkSQo",
    totalTime: 210,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 60,
        noteKey: "steps.bloom_swirl",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 45,
        pourUntil: 75,
        targetWater: 300,
        noteKey: "steps.pour_fast_60",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 75,
        pourUntil: 105,
        targetWater: 500,
        noteKey: "steps.pour_slow_100",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 105,
        targetWater: 500,
        noteKey: "steps.stir_swirl",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 180,
        targetWater: 500,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- James Hoffmann Better 1 Cup V60（15g / 250g）---
  {
    id: "hoffmann-better-1-cup-v60",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.hoffmann_1cup.name",
    author: "James Hoffmann",
    descriptionKey: "recipes.hoffmann_1cup.description",
    defaultCoffee: 15,
    ratio: 16.7, // 15g / 250g
    temp: 100,
    grindSize: "Grind.MediumFine",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle"],
    sourceUrl: "https://www.youtube.com/watch?v=1oB1oDrDkHM",
    totalTime: 180,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        pourUntil: 10,
        targetWater: 50,
        noteKey: "steps.bloom_swirl",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 45,
        pourUntil: 60,
        targetWater: 100,
        noteKey: "steps.pour_gentle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 70,
        pourUntil: 80,
        targetWater: 150,
        noteKey: "steps.pour_gentle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 90,
        pourUntil: 100,
        targetWater: 200,
        noteKey: "steps.pour_gentle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 110,
        pourUntil: 120,
        targetWater: 250,
        noteKey: "steps.pour_gentle",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 120,
        targetWater: 250,
        noteKey: "steps.swirl_drawdown",
      },
    ],
  },

  // --- Scott Rao V60（Rao Spin）---
  {
    id: "scott-rao-v60",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.rao_v60.name",
    author: "Scott Rao",
    descriptionKey: "recipes.rao_v60.description",
    defaultCoffee: 20,
    ratio: 16.5, // 20g / 330g
    temp: 97,
    grindSize: "Grind.Medium",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle"],
    sourceUrl:
      "https://www.hario.co.uk/blogs/hario-ambassadors/hario-v60-recipe-interview-with-hario-ambassador-scott-rao",
    needsReview: true, // 第二次注水依「70% 流下」判斷，秒數為估計
    totalTime: 255,
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 60,
        noteKey: "steps.bloom_spin",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 40,
        targetWater: 200,
        noteKey: "steps.pour_spin_gentle",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 105,
        targetWater: 330,
        noteKey: "steps.pour_after_70_spin",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 180,
        targetWater: 330,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- 日式冰手沖 ---
  {
    id: "japanese-iced-v60",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "V60",
    nameKey: "recipes.japanese_iced.name",
    author: "Classic",
    descriptionKey: "recipes.japanese_iced.description",
    defaultCoffee: 20,
    ratio: 10, // 熱水 200g
    ice: 100, // 冰塊約為熱水的一半
    temp: 93,
    grindSize: "Grind.MediumFine",
    equipment: ["v60", "scale", "grinder", "gooseneck_kettle", "ice"],
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 40,
        noteKey: "steps.bloom_over_ice",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 40,
        targetWater: 120,
        noteKey: "steps.pour_steady",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 80,
        targetWater: 200,
        noteKey: "steps.pour_steady",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 120,
        targetWater: 200,
        noteKey: "steps.swirl_chill",
      },
    ],
  },

  // --- Switch 簡易浸泡 ---
  {
    id: "simple-switch-immersion",
    difficulty: "beginner",
    updatedAt: "2026-11-26",
    method: "Switch / Clever",
    nameKey: "recipes.switch_immersion.name",
    author: "Classic",
    descriptionKey: "recipes.switch_immersion.description",
    defaultCoffee: 20,
    ratio: 16,
    temp: 93,
    grindSize: "Grind.Medium",
    equipment: ["hario_switch", "scale", "grinder"],
    optionalEquipment: ["gooseneck_kettle"],
    steps: [
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 0,
        targetWater: 320,
        temp: 93,
        switch: SWITCH_STATUS.CLOSED,
        noteKey: "steps.pour_all_switch",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 30,
        targetWater: 320,
        switch: SWITCH_STATUS.CLOSED,
        noteKey: "steps.steep",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 120,
        targetWater: 320,
        switch: SWITCH_STATUS.OPEN,
        noteKey: "steps.release_drain",
      },
    ],
  },

  // --- James Hoffmann Ultimate AeroPress ---
  {
    id: "aeropress-standard",
    difficulty: "beginner",
    updatedAt: "2026-11-26",
    method: "Aeropress",
    nameKey: "recipes.aeropress_standard.name",
    author: "James Hoffmann",
    descriptionKey: "recipes.aeropress_standard.description",
    defaultCoffee: 11,
    ratio: 18, // 11g / 200g
    temp: 100,
    grindSize: "Grind.MediumFine",
    equipment: ["aeropress", "scale", "grinder"],
    sourceUrl: "https://www.youtube.com/watch?v=j6VlT_jUVPc",
    totalTime: 180,
    steps: [
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 0,
        targetWater: 200,
        noteKey: "steps.pour_all_plunger",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 20,
        targetWater: 200,
        noteKey: "steps.wait_steep",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 120,
        targetWater: 200,
        noteKey: "steps.swirl_press",
      },
    ],
  },

  // --- James Hoffmann 法式濾壓壺 ---
  {
    id: "hoffmann-french-press",
    difficulty: "beginner",
    updatedAt: "2026-11-26",
    method: "French Press",
    nameKey: "recipes.french_press_classic.name",
    author: "James Hoffmann",
    descriptionKey: "recipes.french_press_classic.description",
    defaultCoffee: 30,
    ratio: 16.7, // 30g / 500g
    temp: 100,
    grindSize: "Grind.Medium",
    equipment: ["french_press", "scale", "grinder", "spoon"],
    sourceUrl: "https://www.youtube.com/watch?v=st571DYYTR8",
    steps: [
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 0,
        targetWater: 500,
        noteKey: "steps.pour_all",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 20,
        targetWater: 500,
        noteKey: "steps.wait_4_min",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 240,
        targetWater: 500,
        noteKey: "steps.break_crust_scoop",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 270,
        targetWater: 500,
        noteKey: "steps.wait_settle",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 540,
        targetWater: 500,
        noteKey: "steps.plunge_surface_pour",
      },
    ],
  },

  // --- Chemex 經典 ---
  {
    id: "chemex-classic",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "Chemex",
    nameKey: "recipes.chemex_classic.name",
    author: "Classic",
    descriptionKey: "recipes.chemex_classic.description",
    defaultCoffee: 40,
    ratio: 15,
    temp: 93,
    grindSize: "Grind.MediumCoarse",
    equipment: ["chemex", "scale", "grinder", "gooseneck_kettle"],
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 80,
        noteKey: "steps.bloom",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 45,
        targetWater: 250,
        noteKey: "steps.pour_steady",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 120,
        targetWater: 450,
        noteKey: "steps.pour_steady",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 195,
        targetWater: 600,
        noteKey: "steps.pour_steady",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 270,
        targetWater: 600,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- Kalita Wave：Ozone Coffee 單杯版（155）---
  {
    id: "kalita-wave-ozone",
    difficulty: "beginner",
    updatedAt: "2026-11-26",
    method: "Kalita Wave",
    nameKey: "recipes.kalita_ozone.name",
    author: "Ozone Coffee",
    descriptionKey: "recipes.kalita_ozone.description",
    defaultCoffee: 15,
    ratio: 16.7, // 15g / 250g
    temp: 93,
    grindSize: "Grind.Medium", // 比 V60 略粗
    equipment: ["kalita_wave", "scale", "grinder", "gooseneck_kettle"],
    sourceUrl: "https://ozonecoffee.co.uk/pages/kalita-wave-brew-guide",
    totalTime: 165, // 來源：2:30–3:00
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        targetWater: 50,
        noteKey: "steps.bloom",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 30,
        targetWater: 150,
        noteKey: "steps.pour_circle_then_center",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 70,
        targetWater: 250,
        noteKey: "steps.pour_circle_then_center",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 100,
        targetWater: 250,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- Origami：杜佳寧 2019 世界沖煮冠軍 ---
  {
    id: "origami-du-jianing",
    difficulty: "advanced",
    updatedAt: "2026-11-26",
    method: "Origami",
    nameKey: "recipes.origami_du.name",
    author: "Du Jianing",
    descriptionKey: "recipes.origami_du.description",
    defaultCoffee: 16,
    ratio: 15, // 16g / 240g
    temp: 94,
    grindSize: "Grind.Medium",
    equipment: [
      "origami",
      "wave_filter",
      "scale",
      "grinder",
      "gooseneck_kettle",
    ],
    optionalEquipment: ["thermometer"],
    sourceUrl:
      "https://theroasterspack.com/blogs/news/origami-dripper-our-extensive-guide-with-recipes",
    needsReview: true, // 逐步時間來自第三方整理，最後一段時間原文略有矛盾
    prepNoteKeys: ["PrepNotes.origami_loosen", "PrepNotes.origami_water"],
    totalTime: 105, // 來源：1:40–1:50 流完
    steps: [
      {
        type: BREW_STEP_TYPES.BLOOM,
        startAt: 0,
        pourUntil: 10,
        targetWater: 60,
        noteKey: "steps.pour_rate_6",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 18,
        pourUntil: 38,
        targetWater: 140,
        noteKey: "steps.pour_rate_4",
      },
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 56,
        pourUntil: 70,
        targetWater: 240,
        noteKey: "steps.pour_rate_5",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 75,
        targetWater: 240,
        noteKey: "steps.drain",
      },
    ],
  },

  // --- 虹吸壺：Hario 官方 ---
  {
    id: "siphon-hario",
    difficulty: "intermediate",
    updatedAt: "2026-11-26",
    method: "Siphon",
    nameKey: "recipes.siphon_hario.name",
    author: "Hario",
    descriptionKey: "recipes.siphon_hario.description",
    defaultCoffee: 17,
    ratio: 14.7, // 17g / 250g
    temp: 93, // 官方未標示；水沸騰後上升到上壺約 90–94°C
    grindSize: "Grind.MediumFine",
    equipment: ["siphon", "scale", "grinder", "spoon"],
    sourceUrl: "https://www.hario.co.uk/pages/brew-guides-syphon",
    heatOnStove: true,
    prepNoteKeys: [
      "PrepNotes.siphon_filter",
      "PrepNotes.siphon_heat",
      "PrepNotes.siphon_start",
    ],
    totalTime: 110, // 官方：70 秒關火；流完時間未標示，約 30–40 秒
    steps: [
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 0,
        targetWater: 250,
        noteKey: "steps.siphon_add_stir",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 70,
        targetWater: 250,
        noteKey: "steps.siphon_off_stir",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 80,
        targetWater: 250,
        noteKey: "steps.siphon_drawdown",
      },
    ],
  },

  // --- 摩卡壺：Hoffmann 手法（以 3 杯份為例）---
  {
    id: "moka-pot-hoffmann",
    difficulty: "beginner",
    updatedAt: "2026-11-26",
    method: "Moka Pot",
    nameKey: "recipes.moka_hoffmann.name",
    author: "James Hoffmann",
    descriptionKey: "recipes.moka_hoffmann.description",
    defaultCoffee: 15,
    ratio: 10, // 粉槽裝滿、水到洩壓閥下方，約 1:10
    temp: 100,
    grindSize: "Grind.MediumFine",
    equipment: ["moka_pot", "stove", "grinder"],
    optionalEquipment: ["scale"],
    sourceUrl:
      "https://openculture.com/2022/12/how-to-make-coffee-in-the-bialetti-moka-pot-the-ultimate-techique.html",
    needsReview: true, // 粉量與時間依壺大小與火力而定
    heatOnStove: true,
    prepNoteKeys: [
      "PrepNotes.moka_size",
      "PrepNotes.moka_fill",
      "PrepNotes.moka_safety",
    ],
    totalTime: 180,
    steps: [
      {
        type: BREW_STEP_TYPES.POUR,
        startAt: 0,
        targetWater: 150,
        noteKey: "steps.moka_fill_base",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 20,
        targetWater: 150,
        noteKey: "steps.moka_heat",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 90,
        targetWater: 150,
        noteKey: "steps.moka_watch",
      },
      {
        type: BREW_STEP_TYPES.WAIT,
        startAt: 150,
        targetWater: 150,
        noteKey: "steps.moka_stop",
      },
    ],
  },
];
