---
title: 私密文章（示例）
date: 2026-12-28T14:00:00+08:00
categories:
- 私密
tags:
- 示例
summary: "属于「私密」分类的示例文章，输入访问密码后即可阅读全文。"
description: "私密分类示例文章，用于验证分类密码与文章加密效果。"
# 文章级密码：占位符，真实密码不写进仓库。
# 部署时 tools/inject-secrets.py 用仓库 Secret「PRIVATE_CONTENT_PASSWORD」替换，
# 再由 Hugo + @hugo-fixit/encrypt 把正文加密成密文。改密码 → 改 Secret 后重新部署。
password: "__PRIVATE_PASSWORD__"
# 密码输入框里的提示文字
message: "请输入访问密码"
# 不让搜索引擎收录私密文章
robots: "noindex, nofollow"
# 不进站点地图（site地图会被推给百度和必应）、不进站内搜索
sitemap:
  disable: true
hidden_from_search: true
---

这是一篇属于「私密」分类的示例文章。

- 在文章列表（首页、归档）里只能看到标题和这句摘要；
- 点进来后正文是密文，输入访问密码 `123456` 才会显示；
- 如果先在分类页 `/categories/私密/` 输入过密码，再点进这篇文章会自动解锁（同一个浏览器标签页内有效，关掉标签页后失效）。

## 如何新增一篇私密文章

1. 在 `content/posts/` 下新建文章（文件夹 + `index.md`），跟普通文章一样写；
2. 在文章开头的配置区写上这三项：

```yaml
categories:
- 私密
password: "__PRIVATE_PASSWORD__"
robots: "noindex, nofollow"
```

3. 提交后，这篇文章就会出现在「私密」分类里，内容自动加密。
   `password` 保持占位符不要改，真实密码统一放在 GitHub 仓库的 Secret `PRIVATE_CONTENT_PASSWORD` 里。

## 如何修改密码

- 所有私密文章和「私密」分类页共用同一个密码：GitHub 仓库 Settings → Secrets and variables → Actions → 修改 `PRIVATE_CONTENT_PASSWORD`；
- 改完以后到 Actions 里重新运行一次「Hugo build and deploy」（或随便推一个提交）才会生效；
- 不用逐篇改文章，也不用手动算分类页的 `password_sha256`（部署脚本会自动算）。
