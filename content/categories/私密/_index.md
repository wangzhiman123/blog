---
title: 私密
description: 需要访问密码才能查看的分类
# locked: true 表示这个分类页要加密码门禁（模板 layouts/term.html + custom/locked-category.html）
locked: true
# 访问密码的 SHA-256（小写十六进制）。当前密码：123456
# 改密码：在本机终端执行  printf 123456 | sha256sum  ，把输出的 64 位哈希替换到下面；
# Windows 可用 PowerShell：([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().HashData([Text.Encoding]::UTF8.GetBytes('123456')))).Replace('-','').ToLower()
password_sha256: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92"
# 门禁卡片上的提示文字（可改）
locked_hint: "该分类下的文章已加密，请输入访问密码。"
# 分类页也不让搜索引擎收录、不进站点地图
robots: "noindex, nofollow"
sitemap:
  disable: true
---

<!-- 这里的正文不会显示：分类页在锁定状态下只渲染密码门禁，解锁后显示文章列表。 -->
