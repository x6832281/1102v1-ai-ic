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
