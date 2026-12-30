---
title: "Shipping Isolated E2E, Pre-Install Audits, and Three Plugins for DeepSeek Harness"
titleZh: "为 DeepSeek Harness 构建三款生产插件与 14 包隔离测试工具链"
summary: "How three real DSH workspace plugins (split view, fork-aware recaps, and composer disambiguation) drove the design of a 4-layer, 14-package auditing, state-isolated E2E, and paired A/B benchmarking toolchain."
summaryZh: "从多会话分屏、分叉树回顾、输入框消歧三款真实 DSH 插件出发，沉淀出一套覆盖装前零执行安全验货、软件状态隔离 E2E 与交替配对 A/B 基准的四层 14 包工具链。"
date: 2026-12-28
category: "Developer Tooling"
categoryZh: "开发者工具链"
relatedUrl: "/dsh/"
relatedLabel: "DSH ecosystem overview"
relatedLabelZh: "DSH 插件生态总览"
ogImage: "https://metal-huang.github.io/dsh/og-card.png"
---

<div data-post-lang="en">

Building plugins for an active desktop and web AI harness quickly exposes two practical headaches: automated tests must never touch the developer's real `~/.dsh` profile, and users installing third-party plugins want a way to inspect an npm tarball before any `postinstall` script runs.

While building three production plugins for DeepSeek Harness (DSH), we extracted the shared verification and safety layer into a standalone 14-package monorepo.

## The three end-user plugins

- **`@metal-huang/dsh-workspace-split`**: resizable live multi-session grid (picker up to 5×6; default cap 10 cells, adjustable to 30 in Settings) where every tile runs a full composer, attachments, slash commands, in-tile permission approvals, and per-tile zoom persistence.
- **`dsh-session-recap`**: pure Node.js fork-aware session recaps mounted natively inside DSH 0.3+ `SessionPanel` (with an identical right-margin dock fallback on 0.2.2), sidebar fork-tree nesting, and branch auto-naming with zero Python dependencies.
- **`dsh-prompt-wit`** (Prompt Wit / 妙思): context-aware composer completion that disambiguates terse follow-up drafts in place with verbatim fact-fidelity checks and one-click revert without dirtying the main thread.

## The 4-layer, 14-package toolchain

[`dsh-plugin-toolchain`](/dsh/toolchain/) splits host usage from repository CI dependencies across four layers:

1. **L0 (`dsh-plugin-toolchain`)**: ultra-light pure-JS host entry inside DSH (`SkillProvider` + 5 read-only Agent tools, zero Playwright or browser dependencies).
2. **L1 (static & security checks)**: zero-execution tarball inspection (`dsh-plugin-publish-check`), compatibility checks, plugin diagnosis, cross-OS native preflight, and redacted repro bundles.
3. **L2 (`minimal` test tier)**: programmatic `DSH_HOME` state isolation (`dsh-isolated-env`), scriptable OpenAI-compatible mock LLM (`dsh-llm-mock`), browserless client unit testkit, built-in Node zstd log assertions, and plugin scaffolding.
4. **L3 (`e2e` tier)**: multi-lane Playwright E2E runner (`dsh-plugin-e2e`), UI action helpers, and `--interleaved` paired A/B latency benchmarking (`dsh-plugin-bench`).

## Reference pages

- [DeepSeek Harness Plugins & Toolchain Overview](/dsh/)
- [dsh-plugin-toolchain 4-Layer, 14-Package Architecture Guide](/dsh/toolchain/)

</div>

<div data-post-lang="zh" hidden>

给同时跑在桌面端和 Web 端的 AI Harness 写插件，很快就会碰到两个现实痛点：自动化测试绝对不能污染开发者本机真实的 `~/.dsh` 目录；用户安装第三方 npm 插件前，也需要一种不执行任何 `postinstall` 脚本就能先验货的安全方式。

在陆续开发并维护三款 DeepSeek Harness（DSH）生产级插件的过程中，我们把复用的测试隔离、离线安全审计与性能基准能力抽离成了独立的 14 包工具链。

## 三款终端用户插件

- **`@metal-huang/dsh-workspace-split`**：可拖拽缩放的多会话实时分屏网格（选择器最大 5×6，默认上限 10 格、可在设置调高至 30 格），每格自带完整输入框、附件、斜杠命令、格内权限审批与单格缩放持久化。
- **`dsh-session-recap`**：纯 Node.js 实现的分叉感知会话回顾，在 DSH 0.3+ 原生接入右侧 `SessionPanel`（0.2.2 自动同位降级），支持侧栏分叉树嵌套（可展开/折叠）与分支自动起名，零 Python 依赖。
- **`dsh-prompt-wit`**（妙思）：DSH 输入框上下文提示词补全与消歧，就地补全省略指代并做逐字事实保真校验，只读旁路不污染主会话且支持一键回退。

## 四层 14 包工程工具链

[`dsh-plugin-toolchain`](/dsh/toolchain/) 把宿主轻入口与仓库开发测试依赖明确解耦成四层：

1. **L0（`dsh-plugin-toolchain`）**：装入 DSH 宿主的纯 JS 极轻入口（原生 `SkillProvider` + 5 个纯只读 Agent 工具，不拉 Playwright 或浏览器）。
2. **L1（静态与安全检查）**：装前零执行 npm 包安全审计与发布契约校验（`dsh-plugin-publish-check`）、兼容性探测、插件不生效诊断、跨平台原生包预检与脱敏复现包采集。
3. **L2（`minimal` 纯 Node 测试档）**：临时 `DSH_HOME` 软件状态隔离（`dsh-isolated-env`）、可编程 OpenAI 兼容 Mock LLM（`dsh-llm-mock`）、客户端沙盒单测、内置 zstd 会话日志断言与插件脚手架。
4. **L3（`e2e` 浏览器与基准档）**：多通道 Playwright E2E 运行器（`dsh-plugin-e2e`）、UI 动作助手与 `--interleaved` 交替配对 A/B 延迟基准（`dsh-plugin-bench`）。

## 专题与架构参考页

- [DeepSeek Harness 开源插件生态总览](/dsh/)
- [dsh-plugin-toolchain 四层 14 包架构与选型指南](/dsh/toolchain/)

</div>
