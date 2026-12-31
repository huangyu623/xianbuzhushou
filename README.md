# 仙布助手

仙布助手（Poke'Catch 玩家辅助）的更新清单与发布仓库。

- 官网：https://huangyu623.github.io/xianbuzhushou/
- 发布页：https://github.com/huangyu623/xianbuzhushou/releases
- 更新清单：https://raw.githubusercontent.com/huangyu623/xianbuzhushou/main/xianbu-update.json
- 当前版本：v3.20

> **重要提示（v3.20）**：由于作者本次更新幅度较大，为避免因玩家不满意导致版本回调，**离线预测、一键培育、一键口味暂时下线**。点击这三个入口不再进入对应页面，而是弹出说明窗口；具体上线时间视作者二次补丁或 yolo 修复情况而定。

安装包在 Releases 中：

- `xianbu-v3.20.zip`（扩展包）
- `xianbu.user.js`（单文件用户脚本）

## v3.20 更新重点

- 新增下线说明弹窗：点击「离线预测」「一键培育」「一键口味」时不再进入对应页面，弹窗说明暂时下线原因与恢复时间口径；可点「知道了」、遮罩或按 Esc 关闭。
- 打开面板时不会再自动恢复到已下线的页签（默认回落到一键升阶）；自动离线流程也不再自动点开离线预测页签。
- 一键升阶、一键交换、一键配队、懒人一键、精灵图鉴、模型工坊等功能保持可用。
- 扩展包与单文件核心版同步此调整；本版基于 v3.19 构建，包含 v3.16–v3.19 的修复与更新。

## 校验（SHA-256）

- `xianbu-v3.20.zip`：`677FEB0EA9FE9C5072A90AB65B51932E34A86115DEB7F78DF885FAA39E2A8453`
- `xianbu.user.js`：`5DD33F094C5250C43B6B66B2E1F026AB7518F6B1B27B4940D9553BE5AD885119`

完整更新日志见更新清单（`xianbu-update.json` / `update.json` / `docs/xianbu-update.json`）。

支持环境：桌面 Chrome / Edge、雨见浏览器（Rainsee，Chromium 142+）、狐猴浏览器（Lemur）加载扩展包获得完整功能；iOS Safari 使用单文件核心版。主页离线预测卡片依赖扩展沙盒，单文件核心版不包含此卡片。

安装文件固定只有以上 2 个；Release 页自动生成的 Source code 压缩包是源码，不是安装包。请不要从第三方转载链接下载，安装前可用上方 SHA-256 校验。
