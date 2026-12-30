# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 当前版本：v3.15

安装包在 Releases 中：

- `xianbu-v3.15.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

v3.15 更新重点：

- 离线预测卡片精简：只保留标题栏、当前目标行和预测卡，「离线预测 预测中」及以下不再显示；卡片与糖果工厂 / 对战塔离线预测卡片同款。
- 离线预测滚动条去掉黑色描边；模型工坊皮肤卡片统一白底（参考婚纱沙奈朵）；面板拖拽缩放时自动适配，不再轻微遮挡。
- 借用精灵可正常使用离线预测（移除「队伍有好友支援」拦截，并补全发给模拟器的好友租借副本表）。
- 自 v3.08 起累积：手机端详情卡皮肤完整显示；糖果工厂 / 对战塔预测与彩虹捕手对齐（同一存档多算正确层数）；一键满级快速切精灵不再误喂；一键交换显示同家族闪光数量。

完整更新日志见更新清单（`xianbu-update.json` / `update.json`）。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
