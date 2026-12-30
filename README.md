# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 当前版本：v2.95

安装包在 Releases 中：

- `xianbu-v2.95.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

本次 v2.95 修复交易页「浏览市场」点击打不开，并稳定「行情条 → 交易清单 → 浏览市场」顺序，两个区块可各自独立展开；糖果塔主页离线预测改为先自动模拟 100 次、在卡片顶部显示最高结果，再提供「重算100次」按钮，点击后自动进入游戏并刷新，达到最高层自动停止；对战塔保留单次刷新预测。

v2.66 之后累积的更新还包括：对战塔离线预测、仙子伊布主页卡片背景、交易清单、糖果塔离线预测立刻算、好友借用/送礼修正、仙布筛选平铺、游戏城预算上限提升、未收集闪筛选、强哥的超级路卡利欧Z 等；完整更新日志见更新清单。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
