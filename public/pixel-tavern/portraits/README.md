# 角色头像 / 立绘存放目录 (`portraits`)

本目录用于存放 **幻境回声 · EchoCraft** 的角色高清头像 / 立绘图片。
由于本目录位于 `public/pixel-tavern/portraits/`，所有放入的图片在本地与 Vercel 线上均可通过 `/pixel-tavern/portraits/<文件名>` 直接访问。

## 推荐规格
- **比例**：`3:4` 竖版构图（与首页剧场主舞台及角色卡片画幅一致，例如 `600×800` 或 `768×1024`）
- **格式**：`.png` / `.webp` / `.jpg`

## 建议命名对照表（对应内置 9 位角色 ID）

| 角色姓名 | 身份头衔 | 角色 ID | 建议文件名 |
|---|---|---|---|
| 白澈 | 雨港灯夫 | `card-baiche` | `card-baiche.png` |
| Seraphina | 银叶精灵 · 官方旅伴 | `card-default-seraphina` | `card-default-seraphina.png` |
| 电光 | 异能管理局新人 | `card-dianguang` | `card-dianguang.png` |
| 顾星辞 | 咖啡店长 | `card-guxingci` | `card-guxingci.png` |
| 江晚吟 | 辩论社社长 | `card-jiangwanyin` | `card-jiangwanyin.png` |
| 洛清弦 | 御剑仙子 | `card-luoqingxian` | `card-luoqingxian.png` |
| 苏念安 | 青梅竹马 | `card-sunianan` | `card-sunianan.png` |
| 薇拉 | 见习魔女 | `card-vila` | `card-vila.png` |
| 温阮 | 尚药局女官 | `card-wenruan` | `card-wenruan.png` |

放好图片后，告诉我一声，我就可以帮你在页面和肖像渲染层中优先加载这些真实头像（找不到时自动回退到原有的 Canvas 肖像绘制）。
