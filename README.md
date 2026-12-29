# CubeBun浏览器插件

<p align="center">
  <img src="./store-assets/source/logo/cubebun-logo.svg" alt="CubeBun浏览器插件" width="108" />
</p>

![一键复制收藏夹网址](./store-assets/chrome/marquee-1400x560.png)

**简体中文** · [English](./README.en.md)

一键复制收藏夹里的全部网址。粘贴到笔记、表格或文档时，每行一个，顺序不变。

[用 CubeBun 桌面端整理资料](#用-cubebun-桌面端整理资料) · [下载桌面端](https://github.com/Yoan98/CubeBun/releases)

## 功能

浏览器插件是一个轻量收藏夹工具，用来配合你的资料整理流程：

- 查看收藏夹标题、目录和网址，支持多层文件夹。
- 一键复制全部收藏网址，每行一个，并保持浏览器原有顺序。
- 仅申请 `bookmarks` 权限；不会创建、修改或删除收藏夹。
- 收藏夹数据只在浏览器本地处理，不上传、不跟踪，也不与桌面端交换数据。

<p>
  <a href="https://chromewebstore.google.com/detail/jdlfflbeekclkgcckcfombmfojmcdeio?hl=zh-CN">安装到 Chrome</a> ·
  <a href="https://microsoftedge.microsoft.com/addons/detail/hkdfdbpkmkpooopbkdghecbaipeoijpj">安装到 Microsoft Edge</a>
</p>

## 用 CubeBun 桌面端整理资料

[CubeBun 桌面端](https://github.com/Yoan98/CubeBun) 可以帮你处理文档、剪视频和写代码。比如，你刚收藏了一批调研资料，可以把需要的网址粘贴到桌面端，试试这句话。

> 按主题把这些链接整理成一张表。同一网址只保留一条，看不出主题的放到「待确认」。

你也可以从插件底部的「了解桌面版」查看介绍。

## 本地开发

```bash
git clone https://github.com/Yoan98/CubeBun-Extension.git
cd CubeBun-Extension
npm install
npm run dev
```

在 Chrome 扩展程序页面启用开发者模式后，加载 `.output/chrome-mv3`。Edge 使用：

```bash
npm run dev:edge
```

然后加载 `.output/edge-mv3`。

## 验证与构建

```bash
npm run check
npm run zip:stores
```

更多开发资料：

- [浏览器插件架构](./docs/architecture.md)
- [Chrome 与 Edge 商店发布](./docs/release.md)

## 友链

- [LinuxDo 社区](https://linux.do/)
