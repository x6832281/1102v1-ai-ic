# Polish Log（初稿打磨环）

## Round 1（2026-12-01）
- **检查方式**：使用 `npx playwright screenshot --channel=msedge` 以 `1440×900` 对 `dir-1.html`、`dir-2.html`、`dir-3.html` 实机截图并逐张读图核验。
- **发现的最伤问题（Top 1）**：首轮截图中三版的肖像 `<canvas>` 均为深色空框，原因是页面直接调用了未暴露 `draw` 方法的 `PTPortraitPainter`，未引入 `public/pixel-tavern/avatars.js` 中的 `PTAvatar.draw(cv, c)` 包装层。
- **修复**：在 `dir-1.html`、`dir-2.html`、`dir-3.html` 中统一引入 `../public/pixel-tavern/avatars.js` 并改为调用 `PTAvatar.draw(cv, c)`。
- **复验结果**：重新截图 `shot-dir-1.png`、`shot-dir-2.png`、`shot-dir-3.png` 并核验，9 位角色的 Canvas 肖像均已清晰渲染，首屏构图、字体对比度与层次全部成立。

## Round 2（正式落地打磨 · `public/pixel-tavern/`）
- **检查方式**：启动本地服务并通过 `npx playwright screenshot --channel=msedge` 对 `http://127.0.0.1:8000/pixel-tavern/` 进行桌面端（`1440×900`）与移动端（`375×812`）双端实机截图核验。
- **发现与修复**：
  1. 首轮正式页截图中，首次访问自动弹出 `modal-welcome` 引导弹窗遮挡了首屏剧场舞台（违背 `web.md`「先给用户看到价值」原则）→ 已移除首访自动弹窗（保留顶部/底部「指南」入口）。
  2. 二轮截图中发现主行动按钮 `#btn-hero-chat`（进入剧场对话）视觉权重与次级按钮接近 → 已强化为实心萤青主 CTA（`#00d1b2` 填充 + 扩散投影）。
- **最终核验**：`final-desktop.png` 与 `final-mobile.png` 双端构图、肖像渲染、对比度与层次全部达标；`node tools/smoke.mjs` 130/130 全绿通过。

## Round 3（huashu-design 专家评审后精修 · 2026-12-02）
- **审视维度**：对照 `critique-guide.md` 与双端实机截图，定位 6 项核心问题并逐一修复：
  1. **详情弹窗自动下滚断头**：`openModal()` 聚焦底部按钮导致 `.detail-body` 打开即下滚 `249px` → 已改为 `preventScroll: true` + 强制 `scrollTop = 0`，并为 `#detail-desc` / `#detail-greet` 增加性格/场景/台词标签层级。
  2. **手机端（`390×844`）首屏找不到主 CTA**：肖像过大加长引文将 `#btn-hero-chat` 挤出首屏 → 收紧移动端肖像至 `144px` 宽、引文内嵌 `.hs-quote-clamp` 4 行省略、世界书单行横滑、主按钮全宽置底稳居底栏上方（`heroChatBottom: 728 <= mobNavTop: 788`）。
  3. **像素背景拉伸发糊 + 亮底肖像字幕可读性**：加深 `body` 暗曜轻纱压暗（保留 `bg-echo.png` 兼容校验）；拉高 `.hs-caption` 底部渐变压暗至 `58px` 并加肖像内暗角。
  4. **首屏动作行不齐 + 网格缺角 + 重复标签**：`.hs-actions .px-btn` 统一 `40px` 高度；9 位角色桌面端改为对称 `3×3` 网格；删去卡片上重复的 `♪ 专属音律`，保留章节与设定数标签并提至 `12px`。
  5. **对话剧场打字机与阅读栏**：加宽气泡至 `82%` / `#chat-log` 至 `920px`，柔化 `#immersive-panel` 边框，将长文本打字机提速至约 1 秒内完结。
  6. **二次看图发现并修复**：移动端 Round 1 截图中 `-webkit-line-clamp` 直接加在带内边距容器上导致底部多切出半行文字 → 已抽出纯零内边距 `.hs-quote-clamp` / `.hs-lore-clamp` 子节点彻底消除切边。

## Round 4（境声画卷与实景音频系统上线 · 2026-12-02）
- **资产迁移与清理**：将 `tmp/images/` 6 张背景图迁至 `public/pixel-tavern/backgrounds/`，将 `tmp/audio/` 8 段背景音频迁至 `public/pixel-tavern/audio/`，核验无误后删除 `tmp/` 临时目录。
- **背景—音频逐一适配与页面选择器**：
  - `PTJukebox` 升级为真实 MP3 循环播放（保留 WebAudio 兜底），并将 7 大背景（默认暗曜 + 6 幅风景画卷）一一绑定专属音律，第 8 首「细雨白噪」作为独立可选音律入列。
  - 在顶栏右侧（双端可见）增加「境声画卷」胶囊与弹出选景盘（1 默认宽幅 + 3×2 对称风景画廊 + 独立 8 音轨混搭与音量控制），并在「系统偏好」同步提供相同选择区。
- **看图打磨**：首轮截图中顶栏胶囊静态声波条等高（`4px`）像省略号 `...` → 已调整为阶梯高度 `5px / 10px / 7px`，双端截图与 `smoke.mjs`（130/130）全部通过。
