+++
title = "友情链接"
subtitle = "办案与写作中常用的站点，欢迎交换友链"
layout = "friends"
friend_scheme = "domino"
friend_sort = "weight"

# 旧域名时期的地址，保留跳转，老书签不会 404
aliases = ["/links/"]

# 分区展示，顺序即页面上从上到下的顺序
# key 与 data/friends.yml 里每条友链的 group 字段对应
[[friend_groups]]
key = "official"
name = "官方检索"
desc = "核对法条、查裁判文书，日常都用这几个"

[[friend_groups]]
key = "tools"
name = "常用工具"
desc = "本站赖以运行的开源项目"

[[friend_groups]]
key = "blogs"
name = "博友"
desc = "长期交流、内容值得一读的个人博客"

[[friend_groups]]
key = "circles"
name = "博客圈"
desc = "发现与聚合中文独立博客的社区"
+++

这里放的是我在检索类案、核对法条时最常用的站点，以及一些长期交流的博友。

友链不是友情交换站。收录的标准只有两条：站点长期可访问，内容是自己写的。
纯采集、纯导流、满屏广告的站点不会收录。

## 申请友链

想交换友链，把下面这段信息填好发给我就行。上方有搜索框，可以先搜一下有没有重复。

**基本要求**

1. 站点已上线，能正常访问，有持续更新的原创内容；
2. 你的站点上已经有本站的链接（互惠，不是单向收录）；
3. 内容方向不限于法律，但不要是纯采集站、下载站或广告站。

**信息模板**（复制后填好，在页面底部留言即可）

```
- nickname: "站点名称"
  url: "站点链接"
  description: "站点描述"
  avatar: "头像地址"
  group: blogs
  weight: 
```

**填写示例**（填好后一般是这个样子）

```
- nickname: "王志满律师"
  url: "https://2019527.xyz"
  description: "民事诉讼 · 行政诉讼 · 司法案例研究"
  avatar: "https://2019527.xyz/images/avatar.jpg"
  group: blogs
  weight: 
```

**留言方式1**：页面最下方有评论区，直接贴上面这段就行。
不方便留言的话，到 [GitHub 仓库](https://github.com/wangzhiman123/blog/issues) 提一个 issue 也可以。

**留言方式2**：本站站长个人邮箱[1320233415@qq.com](mailto:1320233415@qq.com)，可以给我发邮件联系添加。

一般三天内回复。收录后你的站点会出现在上方对应分区里，头像直接调用你给的图片地址，
所以那个地址最好长期有效——万一失效也不要紧，会自动显示成默认头像。

## 添加本站

如果你要先把本站加进你的友链页，下面是现成的信息：

```
站点名称：王志满律师
站点地址：https://2019527.xyz
一句话简介：民事诉讼 · 行政诉讼 · 司法案例研究
头像地址：https://2019527.xyz/images/avatar.jpg
RSS 地址：https://2019527.xyz/index.xml
```

本站只做原创，不转载、不洗稿。交换友链不影响任何一方的观点独立性。
