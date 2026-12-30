# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 当前版本：v3.00

安装包在 Releases 中：

- `xianbu-v3.00.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

v3.00 重点修复好友页「没给我送」与懒人一键「好友送礼」口径不一致的问题：两处现在共用同一份当天统计，只显示今天还没送过我的好友；游戏打开礼物会清掉 `gin/gn`，插件会在打开前记录发送者，已打开的礼物不再被误算成没送。可开礼物按“份”、没给我送 / 明天到达按“位”统计。

同时，电脑 / 培育屋筛选和好友、详情、交易等小按钮改回游戏原生或原版样式；好友借出卡片精灵重新套用模型工坊皮肤并使用原生深色半透明背景；今日团闪改为半透明深色容器与卡片，适配游戏原生活动页。

本版包含 v2.95 之后累积的全部更新，还包括：WishStar / SaveWire 存档兼容、路卡利欧Z 发力版素材、模型工坊 4 列点击预览、自动培育滑块开关、减速优先口味、主页实时刷新与半透明 Orchid 内嵌 UI 等。完整更新日志见更新清单。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。
