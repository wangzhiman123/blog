---
title: 私密
description: 需要访问密码才能查看的分类
# locked: true 表示这个分类页要加密码门禁（模板 layouts/term.html + custom/locked-category.html）
locked: true
# 访问密码的 SHA-256（小写十六进制）：占位符，真实值不写进仓库。
# 部署时 tools/inject-secrets.py 读取仓库 Secret「PRIVATE_CONTENT_PASSWORD」，
# 现场计算 SHA-256 并替换下面这行，与文章密码共用同一个 Secret。
# 改密码：改 GitHub 仓库的 Secret PRIVATE_CONTENT_PASSWORD 后重新部署，这里不用动。
password_sha256: "__PRIVATE_PASSWORD_SHA256__"
# 门禁卡片上的提示文字（可改）
locked_hint: "该分类下的文章已加密，请输入访问密码。"
# 分类页也不让搜索引擎收录、不进站点地图
robots: "noindex, nofollow"
sitemap:
  disable: true
---

<!-- 这里的正文不会显示：分类页在锁定状态下只渲染密码门禁，解锁后显示文章列表。 -->
