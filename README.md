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

- 离线预测卡片精简：只保留标题栏、当前目标行和预测卡；滚动条去掉黑色描边。
- 模型工坊五套皮肤卡片统一白底；面板拖拽缩放时自动切换紧凑布局。
- 借用精灵可以离线预测：移除模拟器「队伍有好友支援，需联网确认战力」拦截。
- 一键满级 / 一键交换等 v3.14 及更早功能继续保留。

> 说明：v3.16 / v3.17 / v3.18 已回退，当前推荐下载 v3.15。v3.18 存在离线预测与精英挑战相关问题，不在本次推荐范围内；请勿使用 v3.16 / v3.18 的安装包。

完整更新日志见更新清单（`xianbu-update.json` / `update.json`）。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
