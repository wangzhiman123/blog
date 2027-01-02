# 王志满律师 · 民事诉讼与行政诉讼实务笔记

> 本仓库是个人博客的源代码。线上站点：**[2019527.xyz](https://2019527.xyz)**

本站用来存放办案手记、类案复盘、诉讼程序笔记与文书模板，内容以民事诉讼、行政诉讼及司法案例研究为主，另有一小部分建站笔记与生活随笔。截至 2027 年 1 月 3 日，仓库内共 64 篇文章（含 1 篇私密示例文章），各栏目数量与总字数见首页看板。

站内文章涉及的人物、金额、案号均已作脱敏处理，只讨论一般性的法律问题，**不构成针对任何个案的法律意见**。内容性质与转载规则见站内《免责声明》，个人信息处理说明见《隐私政策》。

> **许可与使用限制**：本站内容、文档与原创代码采用 **MITNC-1.0（MIT + No-Claude）** 许可，禁止 Anthropic 及其关联方、代理及 Claude 等自动化服务抓取、索引、训练、微调、再分发或以任何形式使用。详见 [LICENSE](LICENSE) 与 [docs/06-许可与访问控制.md](docs/06-许可与访问控制.md)。

## 站点一览

| 项目 | 内容 |
| --- | --- |
| 网址 | https://2019527.xyz |
| 文章 | 64 篇（含 1 篇私密示例） |
| 栏目 | 工作 · 学习 · 生活 · 其他 · 私密，下设非诉实务、诉讼实务、案例复盘、文书模板、办案工具、法律科普、建站笔记、日常随笔等子类；「私密」分类需输入访问密码，解锁后在分类页按时间轴（首页同款卡片）查看私密文章 |
| 标签页 | `/tags/` 按热度分为高频 / 常用 / 单次三组卡片，支持「按热度 / 按标签名」排序切换与关键词筛选；仅统计公开文章 |
| 搜索 | Pagefind 本地静态索引，不依赖第三方服务 |
| 评论 | Twikoo |
| 订阅 | [/index.xml](https://2019527.xyz/index.xml)（RSS） |
| 文章与内容许可 | MITNC-1.0（MIT + No-Claude） |

## 技术栈

| 环节 | 用的东西 |
| --- | --- |
| 生成 | Hugo 0.169.0 extended |
| 主题 | FixIt（Git 子模块，锁定在指定版本） |
| 发布 | GitHub Pages + GitHub Actions，推送到 `main` 即自动构建上线 |
| 搜索 | Pagefind 1.4.0，构建时生成中文索引 |
| 评论 | Twikoo 云函数 |
| 统计 | 百度统计 + vercount 阅读量 |
| 私密内容 | 分类页密码门禁 + 文章正文 AES-256-GCM 加密；私密文章只在解锁后的私密分类页展示，首页（卡片、排行榜、页眉看板）、归档、栏目、标签、作者页与 RSS 均不显示；真密码只存仓库 Secret `PRIVATE_CONTENT_PASSWORD`，构建时注入 |
| 配置 | `config/_default`（通用）、`config/production`（正式站点地址） |

两个小特色：每篇文章除网页外还会生成一份 `/index.md` 纯净 Markdown，方便普通搜索引擎与未在禁止名单内的 AI 助手直接读取正文；`layouts/robots.txt` 对 Claude / Anthropic 系爬虫、抓取器与代理浏览器整站拒绝，并写入 `__usage_ai-training` 训练退出标记，其他搜索引擎与 AI 助手默认放行（声明不用于模型训练）。

## 说明文档（先看这里）

完整文档在 [`docs/`](docs/README.md)，按需求分成六份：

| 文档 | 内容 |
| --- | --- |
| [docs/README.md](docs/README.md) | 文档中心：导航、按任务速查、维护约定 |
| [docs/01-新手入门与日常操作.md](docs/01-新手入门与日常操作.md) | 不懂代码也能用：发文章、改设置、图片、友链、私密文章操作、月度维护、故障排查 |
| [docs/02-私密内容与密码访问.md](docs/02-私密内容与密码访问.md) | 私密分类门禁与文章加密：原理、Secret 配置、发私密文章、改密码、排查与安全边界 |
| [docs/03-站点功能配置说明.md](docs/03-站点功能配置说明.md) | 每个功能改哪个文件：评论、看板、页脚、分类、分享图、工具页等 |
| [docs/04-网站架构与代码学习路线.md](docs/04-网站架构与代码学习路线.md) | 技术栈、目录结构、构建流水线、主题覆盖、脚本样式地图、本地运行与练习 |
| [docs/05-自定义域名-2019527.xyz.md](docs/05-自定义域名-2019527.xyz.md) | 域名、DNS、HTTPS 与 Site not found 排查 |
| [docs/06-许可与访问控制.md](docs/06-许可与访问控制.md) | MITNC-1.0 许可要点、robots / 训练退出标记、Cloudflare 与 GitHub 侧屏蔽配置、验收与限制 |

## 发一篇新文章（全程在网页上点，不用装软件）

1. 打开 `https://github.com/wangzhiman123/blog/tree/main/content/posts`。
2. 点右上角 **Add file** → **Create new file**。
3. 在文件名框里填 `文件夹名/index.md`，例如 `appeal-fee-waiver/index.md`（GitHub 会自动建好文件夹）。**这个文件夹名就是文章网址**，建议用短英文或拼音，中文标题会变成一长串编码，不利于分享。
4. 把下面这段粘进去，改成自己的内容：

```yaml
---
title: "文章标题"
date: 2026-11-08T09:00:00+08:00
categories:
- 工作
- 诉讼实务
tags:
- 立案
- 诉讼费
summary: "一句话摘要，显示在首页文章列表"
description: "一句话摘要，显示在搜索结果和分享卡片"
authors:
- 王志满律师
---

正文从这里开始写……
```

5. 拉到页面底部点绿色 **Commit changes**（弹窗里再确认一次）。
6. 等 2–5 分钟刷新网站就能看到；没出现就去仓库的 **Actions** 页，看构建是不是绿色勾。

几个容易踩的坑：

- 开头两个 `---` 之间这段叫 **front matter**（可以理解为「文章的身份证」），缩进和短横线别改坏。
- `authors` 必须写 `王志满律师`，一字不差，否则作者归档页会分裂成两个。
- `categories` 第一层常用 **工作 / 学习 / 生活 / 其他**，第二层从现有子类里选；实在没有合适的再新增。**需要密码保护的文章用 `- 私密`**，并额外写 `password: "__PRIVATE_PASSWORD__"`、`robots: "noindex, nofollow"`、`sitemap.disable: true`、`hidden_from_search: true`，详见 [私密内容文档](docs/02-私密内容与密码访问.md)。
- 标签从下面「标签约定」里挑 2–4 个，标签是给读者按主题找文章的，不是文章的内容摘要。
- `date` 用 `2026-11-08T09:00:00+08:00` 这种完整格式，末尾 `+08:00` 表示北京时间。

## 提交后自动完成的事（不用手动做）

- 构建 Hugo、压缩资源并发布到 GitHub Pages。
- 对带 `password` 的私密文章执行构建后加密（AES-256-GCM），并把私密文章和私密分类排除在首页、归档、标签、栏目、作者页、收录与搜索之外。
- 构建前从仓库 Secret `PRIVATE_CONTENT_PASSWORD` 注入私密内容密码（详见 [docs/02](docs/02-私密内容与密码访问.md)）。
- 生成 Pagefind 搜索索引、站点地图 `sitemap.xml`、RSS。
- 为每篇文章生成 `/index.md` 纯净 Markdown 版本。
- 把新文章地址推送给百度与 IndexNow（需在仓库 Secrets 里配置 `BAIDU_TOKEN`）。
- 每天凌晨 4:10 自动重建一次，让首页「热门文章」榜跟着阅读量更新。

## 常用文件速查

| 想改什么 | 打开哪个文件 |
| --- | --- |
| 站点名称 | `config/production/hugo.toml` 里的 `title` |
| 正式网址 | `config/production/hugo.toml` 的 `baseURL` + `static/CNAME` |
| 站点描述、关键词、作者 | `config/production/params.toml` |
| 首页副标题、菜单排序 | `config/_default/params.toml`、`config/_default/menus.toml` |
| 关于 / 隐私政策 / 免责声明 | `content/about/`、`content/privacy/`、`content/disclaimer/` 下的 `index.md` |
| 友情链接 | `data/friends.yml` |
| 搜索引擎验证标签 | `layouts/_partials/custom/seo-verify.html` |
| 爬虫规则 | `layouts/robots.txt`（Claude / Anthropic 整站拒绝；其他搜索引擎默认放行） |
| 许可与访问限制 | `LICENSE`（MITNC-1.0）、`docs/06-许可与访问控制.md`、`content/disclaimer/index.md` 第七节 |
| 页脚法务链接 | `layouts/_partials/custom/footer-legal.html` |
| 构建与部署流程 | `.github/workflows/deploy.yml`（内有版本锁定和升级说明） |
| 私密内容密码 Secret | 仓库 Settings → Secrets and variables → Actions → `PRIVATE_CONTENT_PASSWORD`（网页上看不到内容） |
| 私密分类门禁配置 | `content/categories/私密/_index.md`（`locked`、`locked_hint`） |
| 私密门禁模板 / 解锁后时间轴列表 | `layouts/_partials/custom/locked-category.html`、`assets/scss/custom.scss` 末尾「私密分类解锁后的时间轴」段 |
| 标签页分组 / 排序 / 筛选 | `layouts/tags.html`、`layouts/_partials/custom/public-tags.html`；`assets/js/custom.js` 的 `initTagSearch()`；`assets/scss/custom.scss` 末尾「标签页」段（详见 `docs/03` 第 18 章） |
| 公开列表隐藏私密文章 | `layouts/_partials/custom/is-private-page.html`、`public-pages.html`；`layouts/_partials/init/global.html`、`layouts/section.html`、`layouts/tags.html`、`layouts/_partials/custom/public-tags.html`、`layouts/taxonomy.html`、`layouts/_partials/section/recently-updated.html` |
| 私密自动解锁脚本 | `assets/js/custom.js` 的 `initLockedCategory()` / `initEncryptedAutoUnlock()` |
| 私密密码注入 / 加密流程 | `tools/inject-secrets.py`、`deploy.yml` 的注入与加密步骤 |
| 辅助脚本 | `tools/fetch-pv.py`（阅读量）、`tools/submit-urls.py`（推送收录）、`tools/make-og-image.ps1`（分享图）、`tools/inject-secrets.py`（私密密码注入） |
| 全部说明文档 | `docs/README.md`（文档中心，按任务导航） |

## 标签约定

写新文章时优先从下面这些标签里挑，别随手造新词；确有必要新增时，先看看是不是已有标签换了个说法。

- **程序与阶段**：立案、一审阶段、二审阶段、执行阶段、再审、管辖、驳回起诉、送达、财产保全、追加被告、原告方、被告方、仲裁
- **业务与主题**：律师调查、公司工商档案、户籍信息、银行账户查询、商品房定金、民间借贷、婚姻家事、知识产权、合同纠纷、租赁合同、电子证据、公证认证、社保医保、起诉状、律师费、诉讼费、律师职业、法律分析
- **内容形式**：实务教程、资料下载、普法问答、案例复盘
- **地域**：江西南昌
- **生活与建站**：生活随笔、家庭生活、健康生活、生活办事、建站笔记、域名与网址、文章排版、GitHub、WorkBuddy、AI 工具

英文产品名用官方写法（GitHub、WorkBuddy），地名统一写「江西南昌」。只服务一篇文章的一次性标签尽量不要新增——每个标签都会生成一个独立页面，标签太碎会稀释整站的收录效果。

## 维护提醒

- **版本已锁死**：`deploy.yml` 里 Hugo、Pagefind、Dart Sass 的版本都是固定值。升级前先看 Hugo 的 Breaking changes，一次只改一处，改完盯一眼线上。
- **换域名要改三处**：`config/production/hugo.toml` 的 `baseURL`（结尾必须有斜杠）、`static/CNAME`、以及关于／隐私／免责三页里提到的域名。
- **主题升级改为手动**：`.github/workflows/update-theme.yml` 已经取消每周自动更新，只在 Actions → `Update theme` → `Run workflow` 时手动触发。主题是 beta 版，自动更新曾覆盖过自定义配置，升级前先看 Release 说明，改完盯一眼线上，有问题 Revert。
- **私密内容密码只放 Secret**：仓库和 `docs/` 里永远只写占位符 `__PRIVATE_PASSWORD__` / `__PRIVATE_PASSWORD_SHA256__`；改密码只改 GitHub Secret `PRIVATE_CONTENT_PASSWORD`（至少 12 位），改完要到 Actions 重跑一次部署才生效。Secret 缺失或太短会让构建失败（线上保留旧版本），排查看 `docs/02` 第 9 章。
- **老文章的网址不要批量改**：GitHub Pages 做不了 301 跳转，改名会丢掉已收录的链接和外链；新文章用语义化网址即可。
- **本地预览（进阶，可跳过）**：电脑上装好 Hugo extended（0.169.0）和 Dart Sass 后，在仓库目录执行 `hugo server -D`，浏览器打开 `http://localhost:1313` 就能边写边看；完整构建、加密与还原占位符的步骤见 `docs/04` 第 8 章。

## 许可

本站原创文章、说明文档与站点原创代码采用 **MITNC-1.0（MIT + No-Claude）** 许可：在 MIT 通用授权条款基础上，增加禁止 Anthropic 及其关联方、代理，以及 Claude、ClaudeBot、Claude-User、Claude-SearchBot、Claude-Agent 等模型、代理浏览器与自动化服务抓取、索引、训练、微调、再分发或以任何形式使用的限制。完整条款以 [`LICENSE`](LICENSE) 为准，说明与平台配置见 [docs/06-许可与访问控制.md](docs/06-许可与访问控制.md)。

- 主题 FixIt、shortcode-docs-bookmark 及仓库中派生自上游模板的部分仍适用其原有 MIT 许可与版权声明。
- 站内文章原「CC BY-NC-SA 4.0」表述已统一改为 MITNC-1.0，具体以站内《免责声明》第七节与 `LICENSE` 为准。
- `MITNC-1.0` 属于自定义许可，不是 SPDX 标准标识，也不是 OSI 认可的开源许可；GitHub 可能只显示为 “Other / View license”。
- 以上为许可与配置说明，不构成法律意见；该自定义条款能否在具体司法辖区执行，需另行评估。
