---
title: "标题：文章文本与排版"
date: 2019-05-27T13:14:00+08:00
categories:
- 学习
- 建站笔记
tags:
- 建站笔记
- 文章排版
summary: "本站写作模板与排版速查：Front Matter、Markdown 语法、提示块、图片、代码块、公式、图表与常用短代码，复制即用。"
description: "本站写作模板与排版速查：Front Matter、Markdown 语法、提示块、图片、代码块、公式、图表与常用短代码，复制即用。"
math:
  enable: true
authors:
- 王志满律师
---

> [!tip] 这份模板怎么用
> 写新文章时，从「一、文章开头配置」复制开头；正文需要哪种效果，就复制对应小节的**代码块**，把示例文字换成自己的内容。
> 本文同时展示「源码」和「效果」，以后忘了怎么写，直接回到这一页查。

## 一、文章开头配置（Front Matter）

文件第一行必须是 `---`，配置结束再写一行 `---`；中间每行都是 `字段: 值`，**冒号后留一个空格**。这项配置决定标题、日期、分类、标签、封面和是否加密。

### 1.1 普通文章（复制改这一份）

```yaml
---
title: "文章标题写这里"
date: 2026-10-30T09:00:00+08:00
categories:
- 工作          # 一级分类
- 案例复盘      # 二级分类，挂在一级下面；新名字自动同步
tags:
- 标签一
- 标签二
summary: "一两句话摘要，显示在首页列表，建议填写"
featured_image_preview: "/images/cover.jpg"
images:
- "/images/cover.jpg"
authors:
- 王志满律师
---

正文第一段。
```

### 1.2 常用字段速查

| 字段 | 必填 | 写法与说明 |
| :--- | :---: | :--- |
| `title` | 是 | 含冒号、引号时用英文双引号包住 |
| `date` | 是 | `年-月-日T时:分:秒+08:00`，`+08:00` 是北京时间；**不能填未来日期**，否则不发布 |
| `categories` | 建议 | 每行一个 `- 分类名`；第一行是一级分类，后面是二级分类 |
| `tags` | 建议 | 每行一个 `- 标签名`；写具体的词更利于检索 |
| `summary` | 建议 | 列表页摘要；不写则自动截正文开头 |
| `description` | 选填 | 分享与搜索描述 |
| `authors` | 建议 | 固定 `- 王志满律师`，一字不差，否则作者页会裂成两个 |
| `featured_image_preview` | 选填 | 首页列表缩略图，只认这个**下划线**写法 |
| `images` | 选填 | 微信/社交分享图，必须是列表：`images:` 下一行 `- "/images/cover.jpg"`；旧写法 `featuredImage` 已失效 |
| `weight` | 选填 | `-1` 表示置顶，排在普通文章前面 |
| `draft` | 选填 | `true` 为草稿，不发布；发布时删掉这行 |
| `toc` | 选填 | `toc: true` 打开目录（侧栏默认已开） |
| `math.enable` | 选填 | `true` 时启用本页数学公式（本文已开启） |
| `aliases` | 高级 | 旧网址 301 跳转列表 |
| `password` 等 | 私密专用 | 见「1.4 私密文章」，普通文章不要写 |

### 1.3 置顶文章

在开头配置里加一行 `weight: -1` 即可，其他不变。当前置顶示例：`weight: -1`。

### 1.4 私密文章（密码保护）

```yaml
---
title: "文章标题"
date: 2026-12-29T09:00:00+08:00
categories:
- 私密
tags:
- 私密
summary: "列表页摘要（公开可见，不要写敏感内容）"
description: "分享与搜索描述（同样可能公开）"
password: "__PRIVATE_PASSWORD__"
message: "请输入访问密码"
robots: "noindex, nofollow"
sitemap:
  disable: true
hidden_from_search: true
authors:
- 王志满律师
---

正文写在这里。
```

要点：`categories` 必须是 `- 私密`；`password` **永远填占位符** `__PRIVATE_PASSWORD__`，真实密码只存在仓库 Secret `PRIVATE_CONTENT_PASSWORD` 里，所有私密文章共用一个密码；分类页解锁后，同一标签页点进文章会自动解锁。

## 二、标题与目录

井号后面**必须空一格**。正文建议从 `##` 开始，避免与文章主标题重复。

```markdown
## 二级标题
### 三级标题
#### 四级标题
```

侧栏目录自动收录 2～6 级标题。若某个标题不想进目录，在行尾加属性 `{data-toc-skip=""}`。

```markdown
## 这一行不出现在目录里 {data-toc-skip=""}
```

效果如下（注意它不在右侧目录里）：

## 这一行不出现在目录里 {data-toc-skip=""}

标题也可以加间距类，例如 `## 上方留白 {class="mt-4 mb-0"}`：`mt-4` 表示上方约 1rem 间距，`mb-0` 表示下方不留间距。

## 三、段落与行内格式

段落之间**空一行**才是新的一段，不空行会连成一段。常用行内写法对照：

| 想实现 | 这样写 | 效果 |
| :--- | :--- | :--- |
| 加粗 | `**重点**` | **重点** |
| 斜体 | `*斜体*` | *斜体* |
| 删除线 | `~~删除~~` | ~~删除~~ |
| 高亮 | `==高亮==` | ==高亮== |
| 下划线（插入） | `^^插入^^` | ^^插入^^ |
| 上标 / 下标 | `^上标^` / `~下标~` | ^上标^ / ~下标~ |
| 行内代码 | `` `高亮代码` `` | `高亮代码` |
| 文字链接 | `[王志满律师](https://2019527.xyz)` | [王志满律师](https://2019527.xyz) |
| 自动网址 | `<https://2019527.xyz>` | <https://2019527.xyz> |
| 脚注 | `这是脚注[^demo1]` | 这是脚注[^demo1] |
| 分隔线 | 单独一行 `---` | 见本页各章之间的横线 |

本站还开启了 4 个扩展小语法，写法律文章时很好用：

| 用途 | 写法 | 效果 |
| :--- | :--- | :--- |
| 注音（ruby） | `[律师](^lǜ shī^)` | [律师](^lǜ shī^) |
| 分数 | `[3]/[4]` | [3]/[4] |
| 图标 | `:(fa-solid fa-scale-balanced):` | :(fa-solid fa-scale-balanced): |
| 颜色预览 | `` `#0969DA` `` | `#0969DA` |

> [!note] 颜色预览的小技巧
> 单独把一个色值放进行内代码（如 `#0969DA`、`rgb(9, 105, 218)`）会显示一个小色块；写成 `颜色 #0969DA` 则只当普通代码，不显示色块。

## 四、列表

### 4.1 无序与有序列表

```markdown
- 第一项
- 第二项
  - 二级子项
    - 三级子项

1. 第一
2. 第二
3. 第三
```

效果：

- 第一项
- 第二项
  - 二级子项
    - 三级子项

1. 第一
2. 第二
3. 第三

### 4.2 待办清单

```markdown
- [ ] 待办事项
  - [x] 已完成的第一步
  - [ ] 还没做的第二步
```

- [ ] 待办事项
  - [x] 已完成的第一步
  - [ ] 还没做的第二步

### 4.3 术语注释

词语后空两格换行，下一行用 `: 解释`，适合名词解释、法条释义：

```markdown
太阳  
: 地球绕其运行的恒星。
```

太阳  
: 地球绕其运行的恒星。

## 五、引用与提示块

### 5.1 普通引用与居中引用

```markdown
> 引用的内容，支持 *斜体* 和 **加粗**。
```

> 引用的内容，支持 *斜体* 和 **加粗**。

居中大引用用短代码：

```markdown
{{</* center-quote */>}}
法律的生命不在于逻辑，而在于经验。
{{</* /center-quote */>}}
```

{{< center-quote >}}
法律的生命不在于逻辑，而在于经验。
{{< /center-quote >}}

### 5.2 提示块（admonition）

写法：`type` 是类型，`title` 可自定义标题，`open=false` 表示默认收起。

```markdown
{{</* admonition type=tip title="小技巧" */>}}
这里是提示内容，可以放 **加粗**、`代码` 和列表。
{{</* /admonition */>}}
```

四种最常用的效果：

{{< admonition type=tip >}}
`tip`：技巧、建议、最佳实践。
{{< /admonition >}}

{{< admonition type=info >}}
`info`：补充说明、背景信息。
{{< /admonition >}}

{{< admonition type=warning >}}
`warning`：注意事项、容易踩的坑。
{{< /admonition >}}

{{< admonition type=danger >}}
`danger`：严重后果、务必当心。
{{< /admonition >}}

其他可用类型：`note`、`abstract`、`todo`、`success`、`question`、`failure`、`bug`、`example`、`quote`；也支持别名如 `caution`、`important`、`faq`、`error`。标题写 `title="~"` 可隐藏标题栏。

### 5.3 Obsidian 风格提示块（更省事）

不想记短代码，也可以直接用引用块，效果与上面对应；末尾加 `+` / `-` 可控制默认展开/收起。

```markdown
> [!warning] 提交前检查
> 日期不要填成未来时间。

> [!note]- 点击展开补充说明
> 默认收起的内容写在这里。
```

> [!warning] 提交前检查
> 日期不要填成未来时间。

> [!note]- 点击展开补充说明
> 默认收起的内容写在这里。

## 六、表格

冒号决定对齐：`:---` 左对齐、`:---:` 居中、`---:` 右对齐。表格默认可**点击表头排序**，在表格下一行加 `{sort=false}` 可关闭，加 `{caption="表 1 说明"}` 可加表题。

```markdown
| 企业名称 | 联系人 | 国家 |
| :--- | :---: | ---: |
| 农家乐有限公司 | 张三 | 中国 |
| 丰地株式会社 | 松下三郎 | 日本 |
| 微硬公司 | 乔治 | 美国 |
{ caption="表 1 企业联系人示例" }
```

| 企业名称 | 联系人 | 国家 |
| :--- | :---: | ---: |
| 农家乐有限公司 | 张三 | 中国 |
| 丰地株式会社 | 松下三郎 | 日本 |
| 微硬公司 | 乔治 | 美国 |
{ caption="表 1 企业联系人示例" }

## 七、图片与视频

### 7.1 普通图片（推荐，支持点击放大）

```markdown
![城市马路](https://q0.itc.cn/images01/20261011/e91a2d9a96ea462ba4e837ef385c7f12.jpeg?x-oss-process=image/resize,w_1000/format,webp)
```

![城市马路](https://q0.itc.cn/images01/20261011/e91a2d9a96ea462ba4e837ef385c7f12.jpeg?x-oss-process=image/resize,w_1000/format,webp)

*点击图片可打开本站放大灯箱，支持缩放、拖动和切换上一张/下一张（不带 width/height 属性的 Markdown 图片生效）。*

- **网络图片**：粘贴 `https://` 开头的图片直链。
- **站内图片**：传到仓库 `static/images/` 后写 `![说明](/images/文件名.jpg)`，**不要写** `/static/images/...`。
- **图片建议**：宽 1000～1600 像素、单张 500KB 以内、文件名用英文短横线。

### 7.2 带说明的图（image 短代码）

```markdown
{{</* image src="/images/示例.jpg" alt="说明文字" caption="图 1 图片下方的说明" width="972" height="589" */>}}
```

`src` 图片地址、`alt` 替代文字、`caption` 图注、`width` / `height` 尺寸、`linked` 是否可点击、`class` 自定义样式类。

### 7.3 亮色 / 暗色双图并排对比

把两张普通 Markdown 图片**写在同一个段落里**（中间不空行），桌面端自动左右并排、手机端上下堆叠，适合放前后对比或明暗模式截图：

```markdown
![亮色模式](/images/light.jpg)![暗色模式](/images/dark.jpg)
```

### 7.4 B 站视频

```markdown
{{</* bilibili id="BV1aW411172V" */>}}
```

常用参数：`p="2"` 分 P、`t="60"` 从 60 秒开始、`autoplay=true`、`danmaku=false` 关弹幕。

{{< bilibili id="BV1aW411172V" >}}

## 八、代码块

代码块顶部自带**复制按钮**、行号开关与换行开关。语言名写在开头三个反引号后：`bash`、`python`、`yaml`、`html`、`javascript` 等；不写语言名就是纯文本。

```bash
if [ $? -ne 0 ]; then
  echo "程序运行失败。";
  # 也可在这里退出
fi;
```

进阶写法：在语言名后加大括号设置标题、行号、高亮行、折叠阈值。

````markdown
```python {title="示例.py" linenos=true hl_lines=[2] max_shown_lines=5}
a = 1
b = 2   # 这一行会高亮
print(a + b)
```
````

- `title`：代码块顶部显示的文件名；
- `linenos=true` / `linenos=false`：显示或隐藏行号；
- `hl_lines=[2]`：高亮第 2 行（可写 `[2, 5-7]`）；
- `max_shown_lines=5`：超过 5 行默认折叠，点按钮展开。

另有两个专用代码块：`json` 代码块自动变成可展开、可复制的 JSON 查看器；`timeline` 可画时间线，`toggle` 可在 JSON / YAML / TOML 之间切换。

## 九、数学公式

先确认文章开头有 `math.enable: true`（本页已开启），引擎为 KaTeX。行内公式用 `$...$`，独立成行用 `$$...$$`：

```markdown
行内：$a^2 + b^2 = c^2$

$$
\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}
$$
```

行内：$a^2 + b^2 = c^2$

$$
\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}
$$

## 十、Mermaid 图表

用 `mermaid` 代码块即可，自动提供「图表 / 代码」切换、放大、复位与下载 SVG。本站锁定 Mermaid 12.2.0。

```mermaid
flowchart LR
  A[写 Markdown] --> B[提交到 GitHub]
  B --> C[GitHub Actions 自动构建]
  C --> D[网站更新]
```

```mermaid
flowchart LR
  A[写 Markdown] --> B[提交到 GitHub]
  B --> C[GitHub Actions 自动构建]
  C --> D[网站更新]
```

也支持甘特图、时序图、饼图等；需要显示文件名时用 `{{</* mermaid filename="流程图" */>}}` 包裹代码。

## 十一、常用短代码速查

> [!info] 关于下表源码
> 页面上显示的短代码就是可直接复制使用的写法；本页 Markdown 源文件里额外加了 `/* */` 只为防止在本页执行。

| 想实现 | 写法（复制即用） | 说明 |
| :--- | :--- | :--- |
| 折叠内容 | `{{</* details summary="点击展开" */>}}内容{{</* /details */>}}` | `open=true` 默认展开，`name="组名"` 同组互斥 |
| 标签页 | `{{</* tabs */>}}` 配 `{{%/* tab title="页一" */%}}…{{%/* /tab */%}}` | 见下方示例 |
| 时间线 | ` ```timeline ` 代码块，或 `{{</* timeline */>}}` | 适合办案流程、时间轴 |
| 卡片式外链 | `{{</* link href="https://2019527.xyz" content="王志满律师" card=true */>}}` | `card=true` 显示为卡片 |
| 打字机效果 | `{{</* typeit */>}}文字{{</* /typeit */>}}` | `speed`、`loop=true` 可调速度/循环 |
| 版本徽章 | `{{</* version 1.0.0 */>}}` | `changed`、`deprecated` 等状态 |
| 文件树 | `{{</* file-tree path="content" level=2 */>}}` | 展示目录结构 |
| 居中引用 | `{{</* center-quote */>}}文字{{</* /center-quote */>}}` | 见第五章 |
| 原始 HTML | `{{</* raw */>}}<div>…</div>{{</* /raw */>}}` | 原样输出，不被 Markdown 转义 |
| 单处样式 / 脚本 | `{{</* style "color:red;" */>}}` / `{{</* script */>}}…{{</* /script */>}}` | 只作用于当前文章 |

折叠与标签页效果示例：

{{< details summary="点击查看折叠内容（示例）" >}}
里面可以放列表、表格和代码块：

1. 第一点
2. 第二点
{{< /details >}}

{{< tabs >}}
{{% tab title="写法" %}}
```markdown
{{</* tabs */>}}
{{%/* tab title="写法" */%}}
这里写第一个标签页的内容。
{{%/* /tab */%}}
{{%/* tab title="效果" */%}}
这里写第二个标签页的内容。
{{%/* /tab */%}}
{{</* /tabs */>}}
```
{{% /tab %}}
{{% tab title="效果" %}}
第二个标签页：切换标签不会刷新页面，适合放「Windows / 手机」或「旧版 / 新版」对照。
{{% /tab %}}
{{< /tabs >}}

## 十二、本站专属功能

### 12.1 站内写作工具（网页直接操作，不用记代码）

| 工具 | 地址 | 用途 |
| :--- | :--- | :--- |
| 写作助手 | [`/tools/xiezuo.html`](https://2019527.xyz/tools/xiezuo.html) | 填表生成文章 Front Matter 和正文，一键打开 GitHub 新建文件 |
| 友链管理器 | [`/tools/youlian.html`](https://2019527.xyz/tools/youlian.html) | 识别友链信息并生成 `data/friends.yml` 代码 |
| HTML 转 Markdown | [`/tools/html2md.html`](https://2019527.xyz/tools/html2md.html) | 把网页或 Word 复制的内容转成干净的 Markdown |

### 12.2 在文章里嵌入在线计算器 / 交互工具

本站的交互式工具由「短代码加载专用 CSS/JS + 原生 HTML 容器」组成。现有两套：

| 短代码 | 配套文章 | 作用 |
| :--- | :--- | :--- |
| `{{</* litigation-fee-assets */>}}` | [诉讼费计算器](/posts/post-038/) | 加载诉讼费用计算器的样式与脚本 |
| `{{</* jx-guide-assets */>}}` | [江西交通事故赔偿指南](/posts/jiangxi-traffic-compensation/) | 加载交通事故速算指南的样式与脚本 |

写法：开头配置结束后先放短代码，再放带对应类名的 HTML 容器（样式作用域已限定，不会影响其他文章）。

```markdown
{{</* litigation-fee-assets */>}}

<div class="sf-calc" id="sf-calc">
<!-- 计算器页面结构，参考 /posts/post-038/ 的 index.md -->
</div>
```

> [!warning] 新增交互工具怎么办
> 需要新写样式和脚本，并把资源放到 `static/` 下，再在 `layouts/shortcodes/` 增加一行加载短代码。纯文字文章不需要这一步。

## 十三、发布前检查清单

- [ ] `date` 不是未来日期；没有 `draft: true`
- [ ] 文件位于 `content/posts/英文目录名/index.md`，且**发布后不改名**（文件夹名就是网址）
- [ ] `authors` 写 `- 王志满律师`，一个字不差
- [ ] 站内图片写 `/images/文件名.jpg`，不写 `/static/`
- [ ] 封面用 `featured_image_preview` 和 `images`（列表），不用旧字段 `featuredImage`
- [ ] 私密文章写 `categories: 私密` 且 `password: "__PRIVATE_PASSWORD__"`，摘要不含敏感内容
- [ ] 提交后到仓库 `Actions` 看 `Hugo build and deploy` 是否为绿色勾，再打开文章页 `Ctrl + F5` 强刷验证
- [ ] 改错了用仓库 `Commits` → `...` → `Revert` 撤回

## 反向脚注

[^demo1]: 脚注正文写在这里，点击编号可来回跳转。
