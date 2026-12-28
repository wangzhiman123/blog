#!/usr/bin/env python3
"""把 content/ 里私密内容的占位符替换成环境变量 PRIVATE_CONTENT_PASSWORD 的值。

为什么需要它：
    这个仓库是公开的，前端密码不能以明文（哪怕是可直接查表的 SHA-256）提交进来。
    所以文章里的 `password`、私密分类页里的 `password_sha256` 在仓库里只写占位符，
    由 GitHub Actions 在每次构建前读取仓库 Secret `PRIVATE_CONTENT_PASSWORD` 临时替换，
    只存在于构建机器的工作目录里，不会进入 git 历史，也不会写进最终 HTML。

用法（CI 会自动执行，一般不用手动跑）：
    PRIVATE_CONTENT_PASSWORD='你的密码' python3 tools/inject-secrets.py

注意：
    - 在本地跑过之后，content/ 里的文件会变成真实密码，千万别 commit / push，
      用 `git checkout -- content` 还原成占位符。
    - 脚本不会打印密码本身，只打印替换了几个占位符。
    - 没有配置 Secret、密码为空或短于 12 位时直接失败（退出码 1），
      这样线上的旧版本不受影响，不会把“用占位符加密”的坏版本发布出去。
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sys
from pathlib import Path

PWD_TOKEN = "__PRIVATE_PASSWORD__"
HASH_TOKEN = "__PRIVATE_PASSWORD_SHA256__"
MIN_LENGTH = 12

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"


def main() -> int:
    pwd = os.environ.get("PRIVATE_CONTENT_PASSWORD", "").strip()
    if not pwd:
        print(
            "[inject-secrets] 缺少环境变量 PRIVATE_CONTENT_PASSWORD。\n"
            "请在 GitHub 仓库 Settings → Secrets and variables → Actions 里新建 Secret：\n"
            "  Name: PRIVATE_CONTENT_PASSWORD\n"
            "  Secret: 你的访问密码（至少 %d 位）" % MIN_LENGTH,
            file=sys.stderr,
        )
        return 1
    if len(pwd) < MIN_LENGTH:
        print(
            "[inject-secrets] PRIVATE_CONTENT_PASSWORD 太短（当前 %d 位，至少 %d 位）。\n"
            "请换成更长的随机密码后重新运行部署。" % (len(pwd), MIN_LENGTH),
            file=sys.stderr,
        )
        return 1
    if "\n" in pwd or "\r" in pwd:
        print("[inject-secrets] PRIVATE_CONTENT_PASSWORD 不能包含换行。", file=sys.stderr)
        return 1

    # 放进 YAML 双引号里：用 JSON 字符串转义规则即可（引号、反斜杠都会转义）。
    pwd_yaml = json.dumps(pwd, ensure_ascii=False)[1:-1]
    pwd_sha256 = hashlib.sha256(pwd.encode("utf-8")).hexdigest()

    changed: list[str] = []
    replaced_pwd = 0
    replaced_hash = 0

    for path in sorted(CONTENT_DIR.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        # 只替换文章开头两个 --- 之间的配置区（front matter），正文里示例代码中的
        # 占位符保持原样，避免把真实密码写进要发布的文章内容里。
        m = re.match(r"\A---\r?\n.*?\r?\n---(?=\r?\n|\Z)", text, flags=re.S)
        if not m:
            continue
        head = m.group(0)
        if PWD_TOKEN not in head and HASH_TOKEN not in head:
            continue
        n_pwd = head.count(PWD_TOKEN)
        n_hash = head.count(HASH_TOKEN)
        head = head.replace(PWD_TOKEN, pwd_yaml).replace(HASH_TOKEN, pwd_sha256)
        text = head + text[m.end():]
        path.write_text(text, encoding="utf-8", newline="\n")
        changed.append(str(path.relative_to(ROOT)))
        replaced_pwd += n_pwd
        replaced_hash += n_hash

    print(
        "[inject-secrets] 已替换：文章密码占位符 %d 处，分类哈希占位符 %d 处，涉及 %d 个文件"
        % (replaced_pwd, replaced_hash, len(changed))
    )
    for rel in changed:
        print("  - %s" % rel)

    if replaced_pwd == 0 and replaced_hash == 0:
        print("[inject-secrets] 提示：content/ 下没有找到占位符，请确认占位符拼写是否被改动。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
