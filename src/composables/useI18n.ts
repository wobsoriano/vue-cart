import { computed } from 'vue'
import { useLanguageStore } from '@/store/language'
import type { Product } from '@/store/products'

export type Language = 'en' | 'zh'

export interface Translations {
  home: string
  cart: string
  shoppingCart: string
  addToCart: string
  cartIsEmpty: string
  total: string
  noProductFound: string
  languageButton: string
  searchPlaceholder: string
}

interface ProductTranslation {
  title: string
  description: string
}

const productTranslations: Record<number, ProductTranslation> = {
  1: {
    title: '北极狐 - Foldsack No.1 双肩背包，可装15英寸笔记本',
    description: '完美适合日常使用和短途旅行。宽敞的主隔层可装下所有必需品，带衬垫的笔记本隔层可保护您的15英寸笔记本电脑。',
  },
  2: {
    title: '男士休闲高级修身T恤',
    description: '经典版型，搭配时尚的V领设计。采用优质棉混纺面料，全天穿着舒适。',
  },
  3: {
    title: '男士纯棉夹克',
    description: '采用100%纯棉制成的优质外套。多功能设计，适合日常穿着。',
  },
  4: {
    title: '男士休闲修身款',
    description: '修身版型，现代剪裁。完美搭配牛仔裤或休闲裤。',
  },
  5: {
    title: 'John Hardy 女士传奇系列 龙形金银手链',
    description: '手工制作的精美珠宝，采用传统巴厘岛工艺。标志性的龙设计象征着力量和智慧。',
  },
  6: {
    title: '纯金微镶精致戒指',
    description: '精致的纯金戒指，采用微镶水晶。简约而优雅的设计，适合任何场合。',
  },
  7: {
    title: '镀白金公主切戒指',
    description: '经典公主切设计，高品质镀白金。永恒的选择，适合周年纪念或订婚。',
  },
  8: {
    title: 'Pierced Owl 玫瑰金镀不锈钢双环戒指',
    description: '现代双环设计，采用玫瑰金镀不锈钢。时尚前卫，适合日常佩戴。',
  },
  9: {
    title: '西部数据 2TB Elements 便携式移动硬盘 - USB 3.0',
    description: '高速数据传输，USB 3.0 连接。紧凑便携的设计，容量2TB，可存储您的所有文件。',
  },
  10: {
    title: '闪迪 SSD PLUS 1TB 内置固态硬盘 - SATA III 6 Gb/s',
    description: '通过快速的SATA III接口提升您的电脑性能。1TB大容量，启动速度快，应用加载迅速。',
  },
  11: {
    title: 'Silicon Power 256GB SSD 3D NAND A55 SLC缓存 性能增强 SATA III 2.5英寸',
    description: '采用3D NAND技术，提高可靠性和耐用性。SLC缓存提升性能，快速启动和文件传输。',
  },
  12: {
    title: '西部数据 4TB 游戏硬盘 兼容Playstation 4 便携式移动硬盘',
    description: '与PlayStation 4兼容的大容量4TB存储。无需工具即可安装，为您的游戏库提供充足空间。',
  },
  13: {
    title: '宏碁 SB220Q bi 21.5英寸 全高清(1920 x 1080) IPS 超薄显示器',
    description: '清晰的全高清分辨率，IPS面板提供宽广视角。超薄设计，零框架，美观现代。',
  },
  14: {
    title: '三星 49英寸 CHG90 144Hz 曲面游戏显示器 (LC49HG90DMNXZA) - 超宽屏 QLED',
    description: '超宽49英寸曲面显示屏，沉浸式游戏体验。144Hz刷新率，QLED色彩精准，响应时间快。',
  },
  15: {
    title: 'BIYLACLESEN 女士三合一滑雪板夹克 冬季外套',
    description: '多功能三合一设计，提供多种穿着选择。防水防风，适合各种冬季活动。',
  },
  16: {
    title: 'Lock and Love 女士可拆连帽 仿皮机车夹克',
    description: '时尚机车夹克，采用优质仿皮。可拆连帽增加多功能性。',
  },
  17: {
    title: '女士防风防雨条纹登山雨衣',
    description: '轻质防水雨衣，适合户外活动。时尚条纹设计，功能与时尚兼具。',
  },
  18: {
    title: 'MBJ 女士纯色短袖船领V领T恤',
    description: '必备基础款T恤，船领V领设计。优质面料，穿着舒适，易于搭配。',
  },
  19: {
    title: 'Opna 女士短袖吸湿排汗T恤',
    description: '吸湿排汗面料，运动时保持干爽。舒适的弹力面料，适合健身房或休闲穿着。',
  },
  20: {
    title: 'DANVOUY 女士T恤 休闲纯棉短袖',
    description: '经典休闲T恤，采用100%纯棉。百搭设计，可搭配牛仔裤或裙子。',
  },
}

const translations: Record<Language, Translations> = {
  en: {
    home: 'Home',
    cart: 'Cart',
    shoppingCart: 'Shopping Cart',
    addToCart: 'Add to Cart',
    cartIsEmpty: 'Cart is empty.',
    total: 'Total',
    noProductFound: 'No product found with id',
    languageButton: '中',
    searchPlaceholder: 'Search',
  },
  zh: {
    home: '首页',
    cart: '购物车',
    shoppingCart: '购物商城',
    addToCart: '加入购物车',
    cartIsEmpty: '购物车是空的。',
    total: '总计',
    noProductFound: '未找到产品，ID为',
    languageButton: 'EN',
    searchPlaceholder: '搜索',
  },
}

export function useI18n() {
  const languageStore = useLanguageStore()

  const t = computed<Translations>(() => translations[languageStore.current])

  const translateProduct = (product: Product): { title: string; description: string } => {
    if (languageStore.isChinese && productTranslations[product.id]) {
      return productTranslations[product.id]
    }
    return {
      title: product.title,
      description: product.description,
    }
  }

  const translateProductTitleById = (id: number, originalTitle: string): string => {
    if (languageStore.isChinese && productTranslations[id]) {
      return productTranslations[id].title
    }
    return originalTitle
  }

  return {
    t,
    language: languageStore,
    translateProduct,
    translateProductTitleById,
  }
}
