---
title: "SmartRead: Progressive Markdown Reading Without Vector Databases"
titleZh: "SmartRead：零向量库的结构化渐进式 Markdown 文档阅读器"
summary: "Why dumping 30 KB specs into an agent context window wastes budget, how SmartRead slices Markdown live along its heading tree with hard UTF-8 byte ceilings, and how one zero-dependency npm package serves both CLI and MCP."
summaryZh: "为什么把几十 KB 的规格文档整篇塞进上下文窗口得不偿失，SmartRead 如何按标题树现切（反向 RAG）并执行硬字节预算，以及同一个 smart-read 命令入口同时承接 CLI、MCP 与 Agent Skill 的设计取舍。"
date: 2026-12-28
category: "CLI & Developer Tools"
categoryZh: "CLI 与开发工具"
relatedUrl: "https://github.com/metal-huang/smart-read"
relatedLabel: "GitHub repository"
relatedLabelZh: "GitHub 源码仓库"
ogImage: "https://metal-huang.github.io/posts/smart-read/og-card.png"
---

<div data-post-lang="en">

When an AI coding agent opens a 1,000-line PRD, RFC, or reference manual, two bad defaults usually happen: either the client dumps the entire file into the context window (burning thousands of tokens on irrelevant sections), or it falls back to a heavy vector-database RAG stack that loses exact line numbers and drifts out of sync with local edits.

[`smart-read`](https://github.com/metal-huang/smart-read) takes the middle path, what we call **reverse RAG**: slice the live Markdown file along its actual heading tree at read time, with zero vector database, zero network calls, zero on-disk index cache, and zero runtime dependencies in the bundled npm package.

## Three progressive actions, one command entry

Both the terminal CLI (`smart-read`) and the MCP stdio server (`npx -y smart-read serve`) execute the exact same parser and renderer:

1. **Outline (`smart_read_outline` / `smart-read file.md`)**: returns a line-numbered heading tree annotated with `{start-end children size_bytes}`, noise-filtered body `[tags]` (automatically dropping code-heavy tokens), scalar frontmatter fields, and a break-even `reading_guide`.
2. **Section drill-down (`smart_read_section` / `smart-read file.md "Heading"` or `--line N`)**: fetches only the target section with its breadcrumb and direct children. Large flat sections split cleanly on paragraph boundaries and attach a `paragraph_map` clue menu for jumping via `start_from_line`. In MCP mode, `doc_version` enforces optimistic concurrency so stale line references are caught immediately.
3. **Single-file search (`smart_read_search` / `smart-read file.md --search "query"`)**: ranks hits using BM25 (with CJK bigrams and unigrams) plus `+required`, `-excluded`, `title:`/`body:`/`tag:` field scopes, and per-line regex with static catastrophic-backtracking guards.

## Hard byte budgets over token guesswork

Instead of guessing tokenizer counts that differ across models, `smart-read` enforces deterministic UTF-8 byte and Unicode code-point ceilings:

- `.md` / `.markdown` only, with magic-number sniffing to reject disguised binaries, and a 2 MiB file ceiling checked via `stat` before reading.
- Whole response capped at 40 KB; per-section body capped at 18,000 UTF-8 bytes or 6,000 Unicode code points.
- Zero-dependency encoding cascade (UTF-8 / UTF-16 BOM, strict UTF-8, GB18030 fallback; UTF-32 explicitly refused to prevent garbled output).

## Quick install

```bash
# Claude Code MCP
claude mcp add smartread --scope user -- npx -y smart-read serve

# Global terminal CLI
npm install -g smart-read

# Agent Skill (on-demand CLI, zero permanent MCP schema overhead)
npx skills add metal-huang/smart-read
```

Full tool contract, budget tables, and source code live at [github.com/metal-huang/smart-read](https://github.com/metal-huang/smart-read) and [npmjs.com/package/smart-read](https://www.npmjs.com/package/smart-read).

</div>

<div data-post-lang="zh" hidden>

当编程 Agent 面对一份上千行的 PRD、RFC 或参考手册时，常见的两种默认做法都有明显缺陷：要么整篇塞进上下文窗口（大量 Token 浪费在无关章节上），要么引入沉重的向量库 RAG 链路——不仅部署复杂，还容易丢失真实行号并与本地最新修改脱节。

[`smart-read`](https://github.com/metal-huang/smart-read) 选择了折中而直接的「**反向 RAG**」路线：在读取当下直接沿 Markdown 标题树现切，无向量数据库、无网络请求、无落盘索引缓存，打包分发产物零运行时依赖。

## 三个渐进动作，一套内核

终端 CLI（`smart-read`）与 MCP stdio 服务（`npx -y smart-read serve`）共用同一套解析与正文渲染内核（CLI 输出纯文本正文，MCP 返回结构化结果）：

1. **先看目录（`smart_read_outline` / `smart-read file.md`）**：返回带 `{起-止行号 子节数 字节数}` 与正文补充线索词 `[tags]` 的标题树（自动过滤高代码占比噪声词），附带标量 frontmatter 与是否值得整读的 `reading_guide`。
2. **按需下钻（`smart_read_section` / `smart-read file.md "章节标题"` 或 `--line N`）**：只取目标章节正文、面包屑路径与直接子节；遇到超长平铺章节时按自然段切分并附带 `paragraph_map` 线索菜单供 `start_from_line` 跳转；MCP 模式下通过 `doc_version` 乐观锁防止文件改动后的过期行号错读。
3. **单文件定位（`smart_read_search` / `smart-read file.md --search "关键词"`）**：基于 BM25（支持中文双字与单字分词）排序，支持 `+必含`、`-排除`、`title:`/`body:`/`tag:` 字段限定，以及带静态回溯守卫的逐行正则检索。

## 硬字节预算，而非估算 Token

不同模型的分词器口径随时变化，`smart-read` 直接守住确定性的 UTF-8 字节与 Unicode 码位上限：

- 仅接收 `.md` / `.markdown`（魔数嗅探拦截伪装二进制），读取前先 `stat` 校验单文件上限 2 MiB。
- 单次响应上限 40 KB，单节正文守在 18,000 UTF-8 字节或 6,000 Unicode 码位以内。
- 零依赖编码探测链（UTF-8 / UTF-16 BOM → 严格 UTF-8 → GB18030 回退，显式拒绝 UTF-32 防乱码）。

## 快速接入

```bash
# Claude Code 一键接入 MCP
claude mcp add smartread --scope user -- npx -y smart-read serve

# 全局终端 CLI 安装
npm install -g smart-read

# Agent Skill（免常驻 MCP schema 开销，按需经终端调用）
npx skills add metal-huang/smart-read
```

完整工具契约、预算参数与源码见 [github.com/metal-huang/smart-read](https://github.com/metal-huang/smart-read) 与 [npmjs.com/package/smart-read](https://www.npmjs.com/package/smart-read)。

</div>
