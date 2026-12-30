# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 当前版本：v3.18

安装包在 Releases 中：

- `xianbu-v3.18.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

v3.18 更新重点：

- 稳定性：培育屋/PC 筛选改为纯展示过滤，不再临时改动真实精灵数组；瞬时空培育屋不再清空训练快照；删除旧静音保活、反挂机、标题页通用自动继续与自动重连；自动离线不再抢占精英/全流程阶段 1。
- 离线/Worker：40 秒标题页有界等待、卡住诊断、全流程状态恢复；Worker 请求带 id，超时/取消/端口断开终止旧 Worker；同页退避重试。
- 追闪：移植彩虹 2.0.26 路线预览与 wild 扫描；官方 Worker 4096/16384/20000/50000 步与多目标模式对拍完全一致；计划显示起点、扫描范围、倍率、星桃果、引擎/游戏版本。
- 单文件：同一核心源码构建 v3.18 核心版，版本显示 3.18。
- 本版同时包含 v3.17 的真实闪光阈值、星桃果阈值与 SHINY_LOCK [490] 过滤；v3.17 未单独发布。

未覆盖/限制：群体/双打/三打未建模；彩虹现场 `courses` 未逐字段抓取；真实游玩到预测位点未做；完整自动培育/离线恢复流程未端到端跑测。详见 Release 说明与测试报告。

完整更新日志见更新清单（`xianbu-update.json` / `update.json`）。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
