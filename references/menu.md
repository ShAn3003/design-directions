# 方向菜单

按下面的来源获取各方向的公开设计规范，再用规范里的样式值做预览。

| 类别 | 内容 | 取规范的方法 |
| --- | --- | --- |
| 品牌风格 | 83 个真实品牌或产品的设计规范 | `node scripts/get-spec.mjs --brand <标识>` |
| 通用风格 | 51 种在用的视觉风格 | `node scripts/get-spec.mjs --style "<风格名>"` |
| 专用方向 | 6 种有特定做法的方向 | 规范写在本文第三节的“做法要点”里 |

给用户列菜单时，把英文描述翻成一句大白话，并附上可点开的参考链接。

## 一、品牌风格

来源是 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)。每个品牌的 DESIGN.md 开头是颜色和字体参数，后面是版式、层次、形状、组件和注意事项。规范描述的是别人的产品，做预览时只取它的视觉系统。

### AI 与大模型平台

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `claude` | Claude | Warm terracotta accent, clean editorial layout |
| `cohere` | Cohere | Enterprise AI platform. Vibrant gradients, data-rich dashboard aesthetic |
| `elevenlabs` | ElevenLabs | AI voice platform. Dark cinematic UI, audio-waveform aesthetics |
| `jobright` | Jobright | AI job-hunting platform. Spring-mint green, black pill buttons, condensed Titillium headlines |
| `minimax` | Minimax | AI model provider. Bold dark interface with neon accents |
| `mistral.ai` | Mistral AI | Open-weight LLM provider. French-engineered minimalism, purple-toned |
| `ollama` | Ollama | Run LLMs locally. Terminal-first, monochrome simplicity |
| `opencode.ai` | OpenCode AI | AI coding platform. Developer-centric dark theme |
| `replicate` | Replicate | Run ML models via API. Clean white canvas, code-forward |
| `runwayml` | Runway | AI creative tools with an editorial film-festival feel. Cinematic dark heroes and paper-white reading bands |
| `together.ai` | Together AI | Open-source AI infrastructure. Technical, blueprint-style design |
| `voltagent` | VoltAgent | AI agent framework. Void-black canvas, emerald accent, terminal-native |
| `x.ai` | xAI | Stark monochrome, futuristic minimalism |

### 开发工具

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `cursor` | Cursor | AI-first code editor. Sleek dark interface, gradient accents |
| `expo` | Expo | React Native platform. Dark theme, tight letter-spacing, code-centric |
| `lovable` | Lovable | AI full-stack builder. Playful gradients, friendly dev aesthetic |
| `raycast` | Raycast | Productivity launcher. Sleek dark chrome, vibrant gradient accents |
| `superhuman` | Superhuman | Fast email client. Premium dark UI, keyboard-first, purple glow |
| `vercel` | Vercel | Frontend deployment platform. Black and white precision, Geist font |
| `warp` | Warp | Modern terminal. Dark IDE-like interface, block-based command UI |

### 后端、数据库与运维

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `clickhouse` | ClickHouse | Fast analytics database. Yellow-accented, technical documentation style |
| `composio` | Composio | Tool integration platform. Modern dark with colorful integration icons |
| `hashicorp` | HashiCorp | Infrastructure automation. Enterprise-clean, black and white |
| `mongodb` | MongoDB | Document database. Green leaf branding, developer documentation focus |
| `oracle` | Oracle | Enterprise cloud and database software. Warm neutral ladder, charcoal-only actions |
| `posthog` | PostHog | Product analytics. Playful hedgehog branding, developer-friendly dark UI |
| `sanity` | Sanity | Headless content platform. Dark-first editorial surface, very large display type, one coral-red accent |
| `sentry` | Sentry | Error monitoring. Dark dashboard, data-dense, pink-purple accent |
| `supabase` | Supabase | Open-source Firebase alternative. Dark emerald theme, code-first |

### 效率与 SaaS

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `cal` | Cal.com | Open-source scheduling. Clean neutral UI, developer-oriented simplicity |
| `intercom` | Intercom | Customer messaging. Friendly blue palette, conversational UI patterns |
| `linear.app` | Linear | Project management for engineers. Ultra-minimal, precise, purple accent |
| `mintlify` | Mintlify | Documentation platform. Clean, green-accented, reading-optimized |
| `notion` | Notion | All-in-one workspace. Warm minimalism, serif headings, soft surfaces |
| `resend` | Resend | Email API for developers. Minimal dark theme, monospace accents |
| `sap` | SAP | Enterprise business software. White canvas, flat blue bands, application-frame chrome |
| `zapier` | Zapier | Automation platform. Warm orange, friendly illustration-driven |

### 设计与创意工具

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `airtable` | Airtable | Spreadsheet-database hybrid. Colorful, friendly, structured data aesthetic |
| `clay` | Clay | Creative agency. Organic shapes, soft gradients, art-directed layout |
| `figma` | Figma | Collaborative design tool. Vibrant multi-color, playful yet professional |
| `framer` | Framer | Website builder. Bold black and blue, motion-first, design-forward |
| `miro` | Miro | Visual collaboration. Bright yellow accent, infinite canvas aesthetic |
| `webflow` | Webflow | Visual web builder. Blue-accented, polished marketing site aesthetic |

### 金融与加密货币

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `binance` | Binance | Crypto exchange. Bold yellow on monochrome, trading-floor urgency |
| `coinbase` | Coinbase | Crypto exchange. Clean blue identity, trust-focused, institutional feel |
| `kraken` | Kraken | Crypto trading platform. Purple-accented dark UI, data-dense dashboards |
| `mastercard` | Mastercard | Global payments network. Warm cream canvas, orbital pill shapes, editorial warmth |
| `mercury` | Mercury | Startup banking platform. Ink-violet night world, indigo action pill |
| `nerdwallet` | NerdWallet | Personal finance comparison. Deep spruce green, mint washes, near-square corners |
| `revolut` | Revolut | Digital banking. Sleek dark interface, gradient cards, fintech precision |
| `stripe` | Stripe | Payment infrastructure. Signature purple gradients, light-weight elegance |
| `wise` | Wise | International money transfer. Bright green accent, friendly and clear |

### 电商与零售

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `airbnb` | Airbnb | Travel marketplace. Warm coral accent, photography-driven, rounded UI |
| `meta` | Meta | Tech retail store. Photography-first, binary light and dark surfaces |
| `mydealz` | mydealz | German deals community. Dense white-card feed, brand green |
| `nike` | Nike | Athletic retail. Monochrome UI, massive uppercase type, full-bleed photography |
| `shopify` | Shopify | E-commerce platform. Dark-first cinematic, neon green accent, ultra-light display type |
| `starbucks` | Starbucks | Coffee retail. Four-tier earth-green system, warm cream canvas |

### 媒体与消费科技

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `1win` | 1win | Crypto casino and sportsbook. Near-black canvas, vivid green action color |
| `aljazeera` | Al Jazeera | Global news network. Flat white paper, dense headlines, orange signature and live red |
| `apple` | Apple | Consumer electronics. Premium white space, cinematic imagery |
| `dji` | DJI | Drone and camera maker. Studio product tiles, engineering-blue pills |
| `hp` | HP | PC and printer maker. Pure white canvas, electric blue call to action |
| `ibm` | IBM | Enterprise technology. Carbon design system, structured blue palette |
| `nvidia` | NVIDIA | GPU computing. Green-black energy, technical power aesthetic |
| `oura` | Oura | Smart ring wellness brand. Warm paper cream, editorial serif, earth-tone accents |
| `pinterest` | Pinterest | Visual discovery platform. Red accent, masonry grid, image-first |
| `playstation` | PlayStation | Gaming console retail. Three-surface channel layout, cyan hover interaction |
| `spacex` | SpaceX | Space technology. Stark black and white, full-bleed imagery, futuristic |
| `spotify` | Spotify | Music streaming. Vibrant green on dark, bold type, album-art-driven |
| `theverge` | The Verge | Tech editorial media. Acid-mint and ultraviolet accents, expressive display type |
| `uber` | Uber | Mobility platform. Bold black and white, tight type, urban energy |
| `vodafone` | Vodafone | Global telecom brand. Monumental uppercase display, red chapter bands |
| `wired` | WIRED | Tech magazine. Paper-white broadsheet density, custom serif, ink-blue links |

### 汽车

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `bmw` | BMW | Luxury automotive. Dark premium surfaces, precise engineering aesthetic |
| `bmw-m` | BMW M | Performance automotive. Motorsport-inspired contrast, precision-driven layout |
| `bugatti` | Bugatti | Luxury hypercar. Cinema-black canvas, monochrome austerity, monumental display type |
| `ferrari` | Ferrari | Luxury automotive. Black-and-white editorial with Ferrari Red used sparingly |
| `lamborghini` | Lamborghini | Luxury automotive. True black with gold accent |
| `renault` | Renault | French automotive. Vivid gradients, zero-radius buttons |
| `tesla` | Tesla | Electric vehicles. Radical subtraction, cinematic full-viewport photography |

### 复古网页

| 标识 | 名称 | 给人的感觉 |
| --- | --- | --- |
| `dell-1996` | Dell (1996) | Catalog-era enterprise web. Black page frame, flat color-block cards, chunky titles over serif body |
| `nintendo-2001` | Nintendo.com (2001) | Y2K console-chrome web. Beveled metal panels, outlined wordmarks, pixel mascots |

## 二、通用风格

来源是 [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 的风格目录。每个条目给出关键词、主色与辅色、效果与动效、适用与不适用的场景、实现要点。用 `node scripts/get-spec.mjs --list-styles` 可以打印全部名称。

| 风格名 | 类型 | 适合 |
| --- | --- | --- |
| Minimalism & Swiss Style | General | 企业应用、仪表盘、文档站 |
| Neumorphism | General | 健康、冥想、健身类应用 |
| Glassmorphism | General | 现代 SaaS |
| Brutalism | General | 设计作品集 |
| 3D & Hyperrealism | General | 游戏 |
| Vibrant & Block-based | General | 创业公司 |
| Dark Mode (OLED) | General | 夜间模式应用 |
| Accessible & Ethical | General | 政府与公共服务 |
| Claymorphism | General | 教育类应用 |
| Aurora UI | General | 现代 SaaS |
| Retro-Futurism | General | 游戏 |
| Flat Design | General | Web 应用 |
| Skeuomorphism | General | 拟物化的传统应用 |
| Liquid Glass | Platform/Material | Apple 平台的导航与浮层 |
| Motion-Driven | General | 作品集网站 |
| Micro-interactions | General | 移动应用 |
| Inclusive Design | General | 公共服务 |
| Zero Interface | General | 语音助手 |
| Soft UI Evolution | General | 现代企业应用 |
| Data-Dense Dashboard | BI/Analytics | 商业智能仪表盘 |
| Neubrutalism | General | 面向年轻用户的品牌 |
| Bento Box Grid | General | 仪表盘与功能总览 |
| Y2K Aesthetic | General | 时尚品牌 |
| Cyberpunk UI | General | 游戏平台 |
| Organic Biophilic | General | 健康与自然主题 |
| AI-Native UI | General | AI 产品 |
| Memphis Design | General | 创意机构 |
| Dimensional Layering | General | 仪表盘 |
| Exaggerated Minimalism | General | 时尚 |
| Kinetic Typography | General | 首屏标题 |
| Parallax Storytelling | General | 品牌叙事 |
| HUD / Sci-Fi FUI | General | 科幻游戏 |
| Pixel Art | General | 独立游戏 |
| Spatial UI (VisionOS) | General | 空间计算应用 |
| E-Ink / Paper | General | 阅读应用 |
| Gen Z Chaos / Maximalism | General | 面向 Z 世代的生活方式品牌 |
| Biomimetic / Organic 2.0 | General | 可持续技术 |
| Anti-Polish / Raw Aesthetic | General | 创意作品集 |
| Tactile Digital / Deformable UI | General | 现代移动应用 |
| Nature Distilled | General | 健康品牌 |
| Interactive Cursor Design | General | 创意作品集 |
| Voice-First Multimodal | General | 语音助手 |
| 3D Product Preview | General | 电商 |
| Editorial Grid / Magazine | General | 新闻与杂志 |
| Vintage Analog / Retro Film | General | 摄影作品集 |
| Bauhaus (包豪斯) | Mobile | 需要鲜明个性的移动应用 |
| Material 3 Expressive (Mobile) | Mobile | Android 应用 |
| Fluent 2 | Platform/System | 微软生态应用 |
| Shopify Polaris | Platform/System | Shopify 后台应用 |
| Adobe Spectrum | Platform/System | 创意工具 |
| Apple Native Experience | Platform/System | 原生感的手机应用 |

## 三、专用方向

这些方向在知识库里有对应的 Skill。Skill 已安装时加载它取更细的规则，没有安装时按“做法要点”做。

| 方向 | 给人的感觉 | 做法要点 | 知识库里的资源 |
| --- | --- | --- | --- |
| Nothing 工业黑白 | 黑白、点阵、仪器感 | 纯黑或纯白底，标题用 Space Grotesk，数据用 Space Mono，分段进度条和机械开关，文字只分三层 | [nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill) |
| Apple 与 Liquid Glass | 通透、悬浮、有材质感 | 内容区保持实底，只有导航、工具栏、筛选条用半透明材质，对比度按最差的背景检查 | [liquid-glass-claude-skill](https://github.com/Armitanemati/liquid-glass-claude-skill)、[apple-design-skill](https://github.com/dickwu/apple-design-skill) |
| 数据密集仪表盘 | 数字先说话，解释收进提示 | 顶部一行关键数字，图表和明细分栏，一屏最多六个颜色系列，坐标轴刻度取整 | [dashboard-design-skill](https://github.com/abdiraimov-otabek/dashboard-design-skill) |
| 3D 滚动叙事 | 镜头随滚动穿越场景 | 第一屏是一个完整场景，滚动驱动镜头推进，手机和减少动态设置下换成静态图 | [scroll-world](https://github.com/oso95/scroll-world)、[Scrolltide](https://www.scrolltide.co)、[Scroll Shaders](https://scrollshaders.com) |
| 动效驱动 | 页面有回应感 | 每页安排一两处让人记住的动效，其余保持安静，只改变透明度和位置 | [motion-ref-skill](https://github.com/joepUI/motion-ref-skill)、[jakubkrehel/skills](https://github.com/jakubkrehel/skills) |
| 编辑级图表 | 像杂志里的示意图 | 单个 HTML 加 SVG，不用阴影，可以按品牌取色 | [diagram-design](https://github.com/cathrynlavery/diagram-design)、[archify](https://github.com/tt-a1i/archify) |

## 四、可以叠加的要求

下面几项不构成单独的方向，按需叠加到任何一个方向上。

| 要求 | 做法 | 知识库里的资源 |
| --- | --- | --- |
| 中文排版 | 中英文之间留一个空隙，标点用全角，每行 25 到 40 个汉字，行高 1.7 左右，字体优先用系统自带的中文字体 | [qiaomu-design](https://github.com/joeseesun/qiaomu-design)、[oh-my-design](https://github.com/kwakseongjae/oh-my-design) |
| 照着某个网站做 | 用户给出参考网站时，先看它是否在品牌风格里。在的话直接取那份规范。不在的话提取它的颜色、字体、圆角和间距，整理成同样结构的规范 | [hue](https://github.com/dominikmartn/hue)、[anydesign](https://github.com/uxKero/anydesign)、[extract-design-system](https://github.com/arvindrk/extract-design-system) |
| 更多的现成风格 | 想要更多品牌或风格时，从这两个库里继续找 | [oh-my-design](https://github.com/kwakseongjae/oh-my-design)（500 多份）、[Refero Styles](https://styles.refero.design)（2000 多套） |

## 五、按页面类型选起点

从下表获取候选方向。有适合当前页面的本机偏好时，优先推荐该方向。

| 页面类型 | 品牌风格里值得优先看的 | 通用风格里值得优先看的 | 专用方向 |
| --- | --- | --- | --- |
| 个人主页、作品集 | `notion`、`claude`、`oura`、`mastercard`、`linear.app`、`vercel`、`apple` | Minimalism & Swiss Style、Editorial Grid / Magazine、Anti-Polish / Raw Aesthetic | 动效驱动 |
| 博客、长文、研究笔记 | `notion`、`mintlify`、`wired`、`aljazeera` | E-Ink / Paper、Editorial Grid / Magazine | 无 |
| 落地页、发布页 | `linear.app`、`vercel`、`stripe`、`raycast`、`framer` | Kinetic Typography、Bento Box Grid、Glassmorphism | 3D 滚动叙事、动效驱动 |
| 工具与应用界面 | `linear.app`、`raycast`、`vercel`、`supabase`、`sentry` | Dark Mode (OLED)、Bento Box Grid | 数据密集仪表盘 |
| 仪表盘 | `sentry`、`posthog`、`kraken`、`ibm` | Data-Dense Dashboard、Dimensional Layering | 数据密集仪表盘 |
| 文档与教程 | `mintlify`、`supabase`、`clickhouse`、`ibm` | Flat Design、E-Ink / Paper | 编辑级图表 |
| 面向大众的产品 | `airbnb`、`notion`、`claude`、`wise`、`stripe` | Soft UI Evolution、Organic Biophilic | 无 |
