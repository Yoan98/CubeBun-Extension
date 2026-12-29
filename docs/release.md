# Chrome 与 Edge 商店发布

本页包含商店文案、宣传资源说明和自动发布方法。发布凭据只保存在本机 `.env`，禁止提交到 Git 或发送到公开渠道。

## 版本与提审

安装包版本以 `package.json` 为准。Chrome 和 Edge 分别维护商店详情。上传后核对安装包、两种语言的名称、简短说明、详细说明和桌面端入口。

1.0.5 的中英文详细说明沿用 Chrome 线上 1.0.1 的六段原文，仅更新品牌名称。官网启用前，弹窗与详细说明沿用旧版的中英文网址。商店主页字段保留 https://github.com/Yoan98/CubeBun-Extension 。安装包发布脚本不会替换商店详情。

新站可访问后，将弹窗、双语 README、商店说明和宣传图示例链接分别切换到 https://cubebun.com/zh 和 https://cubebun.com/en 。更新两家商店的主页字段并发布新的安装包，复核跳转和语言。

## 商店文案（简体中文）

### 名称

CubeBun · 收藏夹助手

### 简短说明

查看多层收藏夹，一键按原顺序复制全部网址，每行一个。收藏夹数据仅在浏览器本地处理。

### 详细说明

想把收藏夹里的链接整理成一份清单？打开CubeBun，点「复制全部网址」，即可一键复制收藏夹中的网页链接，每行一个网址，保留原有顺序。

复制前，你可以查看网址总数、网页标题、所在文件夹和完整链接，支持多层文件夹。

复制后的网址可以粘贴到笔记、表格或文档中，也可以粘贴到CubeBun桌面端，用于配置网页采集任务，将收藏的网页整理为本地知识资料。

CubeBun桌面端不仅支持知识库检索，还能帮你处理办公文档、制作 PPT、操作 Excel、剪辑视频、编写代码，以及通过手机远程安排电脑上的任务。

插件仅在浏览器本地读取和处理书签，不会修改、删除、上传或自动同步书签，无需登录。

CubeBun桌面端支持 Windows 和 macOS（Apple 芯片）。
https://www.guanzhangai.cn/zh

### 审核资料

单一用途：读取并展示用户的浏览器收藏夹，将其中的网址按每行一个的格式复制到剪贴板。

`bookmarks` 权限说明：插件使用 `bookmarks` 权限读取收藏夹标题、目录和网址，以便用户查看并复制网址。插件不会创建、修改或删除收藏夹，所有处理均在浏览器本地完成。

远程代码：不使用远程代码。插件的全部可执行代码均包含在提交的扩展程序安装包中。

数据使用：插件会在本地访问收藏夹数据，但不会收集、保存、上传、出售或与第三方共享这些数据。

审核备注：本次更新调整扩展名称和展示素材，保留原有桌面端官网链接。插件仍仅在本地查看和复制收藏夹网址，权限不变，无需登录或测试账号。

测试步骤：

1. 安装扩展并点击浏览器工具栏中的CubeBun图标。
2. 弹窗会显示浏览器收藏夹中的网址数量和列表。
3. 点击“复制全部网址”。
4. 将剪贴板内容粘贴到文本编辑器，每个网址应单独占一行。

## Store copy (English)

### Name

CubeBun: Bookmark Helper

### Short description

Copy all bookmark URLs in one click, in order and one per line. Bookmarks are processed locally in your browser.

### Detailed description

Want to turn your bookmarks into a list of links? Open CubeBun and click “Copy all URLs” to copy your bookmark links in one click, with one URL per line and the original order preserved.

Before copying, you can view the total number of URLs, page titles, folder paths, and complete links, including bookmarks in nested folders.

Paste the copied URLs into a note, spreadsheet, or document. You can also paste them into CubeBun Desktop to configure webpage collection tasks and organize your bookmarked webpages into a local knowledge base.

Beyond knowledge base search, CubeBun Desktop can help you work with office documents, create PowerPoint presentations, work with Excel spreadsheets, edit videos, write code, and remotely assign tasks to your computer from your phone.

The extension only reads and processes bookmarks locally in your browser. It does not edit, delete, upload, or automatically sync bookmarks. No sign-in is required.

CubeBun Desktop is available for Windows and macOS on Apple silicon.
https://www.ncurator.com/en

### Certification information

Single purpose: Read and display browser bookmarks, then copy their URLs to the clipboard with one URL per line.

`bookmarks` permission justification: The permission is used to read bookmark titles, folders, and URLs so users can review and copy them. The extension never creates, changes, or deletes bookmarks. All processing happens locally in the browser.

Remote code: No remote code is used. All executable code is included in the submitted extension package.

Data usage: The extension accesses bookmark data locally but does not collect, store, upload, sell, or share it with third parties.

Certification notes: This update changes the extension name and store artwork. The desktop website links are unchanged. The extension still reads and copies bookmark URLs locally with the same bookmarks permission. No account is required.

Test steps:

1. Install the extension and click the CubeBun toolbar icon.
2. The popup displays the number and list of bookmarked URLs.
3. Click “Copy all URLs.”
4. Paste the clipboard into a text editor. Each URL should appear on its own line.

## 宣传资源

所有发布图片均为 PNG。宣传图 SVG、示例数据与插件预览 HTML、官方 SVG Logo 位于 `store-assets/source/`。

Chrome：

- `store-assets/chrome/icon-128.png`：128x128 商店图标
- `store-assets/chrome/screenshot-1280x800-01.png`：查看收藏夹
- `store-assets/chrome/screenshot-1280x800-02.png`：多层目录和原始顺序
- `store-assets/chrome/screenshot-1280x800-03.png`：复制结果反馈
- `store-assets/chrome/promo-440x280.png`：小宣传图
- `store-assets/chrome/marquee-1400x560.png`：大宣传图

Microsoft Edge：

- `store-assets/edge/logo-300x300.png`：商店 Logo
- `store-assets/edge/screenshot-1280x800-01.png`：查看收藏夹
- `store-assets/edge/screenshot-1280x800-02.png`：多层目录和原始顺序
- `store-assets/edge/screenshot-1280x800-03.png`：复制结果反馈
- `store-assets/edge/promo-440x280.png`：小宣传图
- `store-assets/edge/promo-1400x560.png`：大宣传图

中英文共用无字图标。中文图片在各商店目录，英文宣传图和截图在对应的 `en/` 子目录。截图使用本地示例书签，不读取真实浏览器数据。修改文案、组件或 SVG 后，在装有微软雅黑字体的环境运行以下命令。

```bash
npm ci
npx playwright install chromium
npm run assets:stores
```

图片导出只写入 `store-assets/`。在各商店详情页检查两套语言的说明、图标、截图和宣传图。由 manifest 提供的名称和简短说明需随新版安装包更新。

## 构建发布包

先更新 `package.json` 中的版本号，然后执行：

```bash
npm install
npm run check
npm run zip:stores
```

Chrome 和 Edge 的 ZIP 文件会生成到 `.output/`。

## 配置发布凭据

首次配置：

```bash
cp .env.example .env
chmod 600 .env
```

需要填写的变量：

- Chrome：扩展 ID、发布者 ID、服务账号邮箱、服务账号私钥
- Edge：产品 ID、客户端 ID、API Key
- `STORE_PROXY_URL`：可选；目标电脑需要代理才能访问商店 API 时再填写

Chrome 服务账号必须已添加到对应的 Chrome Web Store 开发者账号。Edge API Key 到期后，需要在 Partner Center 创建新 Key 并更新 `.env`。

如果拿到新的 Google 服务账号 JSON 密钥，可以导入到 `.env`：

```bash
node scripts/import-chrome-key.mjs /绝对路径/service-account.json
```

`.env` 包含可直接发布商店版本的高敏感凭据。只通过安全方式在自己的设备间传输，不要上传到 Git、网盘公开链接、聊天群或工单。

## 自动发布

先执行只检查、不上传的命令：

```bash
npm run release:dry-run
```

分别发布：

```bash
npm run release:chrome
npm run release:edge
```

同时发布：

```bash
npm run release:stores
```

只上传 Edge 草稿、不提交审核：

```bash
npm run release:edge:draft
```

自动发布只上传安装包并提交审核。商店名称、说明、隐私声明和宣传图片发生变化时，仍应登录商店后台核对或更新。

## 新电脑发布

新电脑需要：

1. 获取本仓库代码并安装兼容版本的 Node.js 和 npm。
2. 通过安全方式复制 `.env` 到仓库根目录，并执行 `chmod 600 .env`。
3. 检查 `STORE_PROXY_URL` 是否适用于新电脑；不需要代理时留空。
4. 执行 `npm install` 和 `npm run release:dry-run`。
5. 检查无误后执行正式发布命令。

只要服务账号仍获授权、Edge API Key 未过期或撤销，原 `.env` 可以继续使用。每次发布仍需同步最新代码、更新版本号，并重新构建安装包。

## 公开仓库安全边界

可以提交到 GitHub：

- 插件源码、测试和构建配置
- 本文档中的公开产品介绍和官网链接
- 商店文案、Logo、宣传图片和公开产品截图
- `.env.example` 中不含真实凭据的变量模板

禁止提交：

- `.env` 和服务账号 JSON 文件
- Chrome 服务账号私钥
- Edge API Key 或其他访问令牌
- 未公开的桌面端源码、内部设计文档和用户数据

提交前可运行：

```bash
git status --short
git diff --cached
git check-ignore .env
```

最后一条应显示 `.env` 已被 `.gitignore` 忽略。
