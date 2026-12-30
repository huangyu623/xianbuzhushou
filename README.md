# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 当前版本：v3.16

安装包在 Releases 中：

- `xianbu-v3.16.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

v3.16 更新重点：

- 精英挑战修复：`compatSaveText is not defined` 报错已修复；精英挑战 / 传说追踪运行中会正常显示统一看板，离线预测空闲时仍隐藏。
- 一键口味：新增「口味未满」筛选（只显示已开口味且未满的）；确认框改为面板内弹窗，避免搜狗等浏览器拦截 `window.confirm` 导致不会自动买糖。
- 一键满级 / 一键升阶：修复吃糖吃一点就停；升阶改为单点喂糖 + 库存轮询，详情卡重绘可自动恢复。
- 一键培育：修复「未收集闪」筛选显示全部精灵（条件写反），现在只显示真正还有可孵蛋未收集闪光形态的家族。
- 离线预测 / 自动离线提速：等待从「30 秒余量 + 到点再等 10 秒」压缩为「6 秒余量 + 用当前离线时长复算后立即进入」，并缓存重复预测、保持静态 Worker 常驻；模拟为 0 次投球时立即停止重抽并取消自动离线，不再反复刷新空转。

完整更新日志见更新清单（`xianbu-update.json` / `update.json`）。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
