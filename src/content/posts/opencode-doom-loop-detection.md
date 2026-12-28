---
title: "Analyzing a 199-Call Agent Tool-Call Loop in OpenCode"
titleZh: "拆解一例 199 次 OpenCode 工具调用死循环事故与四路检测设计"
summary: "Why simple exact-duplicate checks missed a 199-call real-world loop, how four orthogonal signals (A/B/C/D) catch it early, and links to the full interactive replay and 14-harness prior-art comparison."
summaryZh: "为什么单一的「完全相同重复调用」检查漏掉了 199 次真实死循环，A/B/C/D 四路正交检测信号如何尽早拦截，并附完整交互式回放报告与 14 家主流 Agent Harness 源码横向对比。"
date: 2026-12-28
category: "Systems & Verification"
categoryZh: "系统与验证"
relatedUrl: "/opencode/doom-loop-report/"
relatedLabel: "Open interactive report"
relatedLabelZh: "打开交互式事故报告"
ogImage: "https://metal-huang.github.io/opencode/doom-loop-report/og-card.png"
---

<div data-post-lang="en">

When an autonomous coding agent gets stuck in a tool-call loop, it rarely repeats the exact same JSON payload three times in a row. In a real OpenCode session captured and analyzed call-by-call, the agent burned through **199 tool calls** while alternating between slightly different shell probes, repeated reads of the same files, and zero actual workspace edits.

## Why naive duplicate detection fails

Built-in loop guards typically compare only the last `N` consecutive `(tool, exactArgs)` tuples. Real failure modes bypass that check easily:

- **Alternating cycles (A-B-A-B)**: switching back and forth between two commands resets a consecutive-equality counter on every step.
- **No-progress read storms**: reading or grepping dozens of files across turns without changing a single file on disk.
- **Transient-argument drift**: changing a flag, offset, or line range slightly while repeating the same failing probe.

## Four orthogonal detection signals (A/B/C/D)

To stop loops reliably without false positives on legitimate long debugging sessions, [`opencode-doom-loop-detector`](https://github.com/metal-huang/opencode-doom-loop-detector) (and upstream [PR #61328](https://github.com/anomalyco/opencode/pull/61328)) separates detection into four explicit signals:

- **Signal A (Exact repeat)**: consecutive identical tool calls with normalized arguments.
- **Signal B (Periodic cycle)**: short repeating patterns such as `A -> B -> A -> B` across a sliding window.
- **Signal C (Zero-edit read/search plateau)**: sustained read/search activity spanning multiple turns with zero file modifications (`filesChanged()` resets the counter cleanly).
- **Signal D (Error/empty-result stall)**: repeated failing or empty tool responses on the same target.

## Full interactive replay and 14-harness review

All raw replay timelines, community corpus findings (49 external loop reports), and source-level comparisons across 14 agent harnesses are published as standalone interactive pages:

- [OpenCode Tool-Call Loop Incident & Detection Report](/opencode/doom-loop-report/)
- [14-Harness Prior-Art Source Comparison](/opencode/doom-loop-report/prior-art.html)
- [opencode-doom-loop-detector on GitHub](https://github.com/metal-huang/opencode-doom-loop-detector) and [npm](https://www.npmjs.com/package/opencode-doom-loop-detector)

</div>

<div data-post-lang="zh" hidden>

编程 Agent 陷入工具调用死循环时，现实里很少老老实实连续三次发出完全相同的 JSON 参数。在一例完整录制并逐次拆解的 OpenCode 真实会话中，Agent 一共空转了 **199 次工具调用**：一边在略微不同的探测命令之间来回横跳，一边反复读取相同文件，而工作区磁盘上没有产生任何有效修改。

## 为什么朴素的「完全相同重复」检测会漏报

多数内置死循环守卫只比较最近连续 `N` 次 `(tool, exactArgs)` 是否完全一致，现实里的卡死形态可以轻松绕过：

- **交替振荡（A-B-A-B）**：在两条命令之间来回切换，每一步都会把连续相同计数器清零。
- **无进展只读风暴**：跨多轮不断 `read` / `grep` 相同区域，但工作区始终没有任何文件改动。
- **参数微调漂移**：每次只改一点行号、偏移或选项，本质仍在重复同一条失败探测。

## 四路正交检测信号（A / B / C / D）

为了在不误杀正常长程排障的前提下尽早截停卡死，[`opencode-doom-loop-detector`](https://github.com/metal-huang/opencode-doom-loop-detector)（以及上游 [PR #61328](https://github.com/anomalyco/opencode/pull/61328)）将检测拆成四路独立信号：

- **信号 A（精确重复）**：参数归一化后连续重复同一工具调用。
- **信号 B（周期振荡）**：在滑动窗口内捕获 `A -> B -> A -> B` 这类短周期循环。
- **信号 C（无改动平台期）**：跨轮次持续只读探测而工作区零修改（一旦检测到文件改动即清零）。
- **信号 D（失败/空结果空转）**：围绕同一目标反复触发报错或空返回。

## 完整交互式报告与 14 家源码横向对比

本次事故的 199 次逐条回放、49 例社区死循环样本统计以及 14 家主流 Agent Harness 的源码级对比，均保留为独立交互式专题页：

- [OpenCode 工具调用死循环事故与检测报告](/opencode/doom-loop-report/)
- [14 家 Agent Harness 死循环检测源码级对比](/opencode/doom-loop-report/prior-art.html)
- [opencode-doom-loop-detector GitHub 仓库](https://github.com/metal-huang/opencode-doom-loop-detector) 与 [npm 包](https://www.npmjs.com/package/opencode-doom-loop-detector)

</div>
