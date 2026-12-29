# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 当前版本：v2.60

安装包在 Releases 中：

- `xianbu-v2.60.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

v2.60 把静态离线引擎更新到彩虹捕手 2.0.21（适配游戏 v0.6.354，修正原始固拉多等传说超级团战的离线捕捉判断），并包含 v2.59 的“预测到点后再等 10 秒进入”和所有正数预测的“预测值/等待时长”日志。v2.58 起离线预测改用随扩展打包的静态模拟引擎（已获彩虹捕手授权），不再读取/下载当前游戏包；「好女孩」已更名为「离线预测」，主面板只保留「离线预测」「精英挑战」两个一级功能。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版（离线预测/配队等扩展引擎仅在扩展版可用）。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
