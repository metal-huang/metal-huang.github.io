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

- **Signal A (Byte-identical output repeat)**: per-signature (`tool` + canonical JSON input; `shell` ignores only top-level narrative `description`, never rewriting `command`) streak that increments only when output is byte-identical, regardless of interleaved calls. Soft steer at 3; `doom_loop` permission ask after 6 (before the 7th emission).
- **Signal B (Multi-line zero-gain novelty)**: global line-level novelty on multi-line outputs (≥ 3 non-blank/non-separator lines after normalizing numbers, durations, timestamps, and hex IDs) against a bounded 10k 16-char line-hash store (tightened to 1,000 on run end, oldest-half FIFO eviction). Soft steer at 3 and 5, surgical ask after 8 (before the 9th emission, corroborated by `A ≥ 3`), and circuit breaker ask after 12 (before the 13th emission).
- **Signal C (Equivalent-failure streak)**: per-signature normalized failure-equivalence streak (including repeated identical argument-validation rejections) accumulated across the current and previous two user-turn model-output segments (3-segment sliding window). Soft steer at 4; `doom_loop` permission ask after 6 (before the 7th emission). Cleared immediately on same-signature success or workspace file changes (`filesChanged()` also resets Signal B's streak and Signal D's cycle window).
- **Signal D (Short-output periodic cycle)**: detects periodic cycles (period 2–16, ≥ 3 complete periods, ≥ 2 distinct output hashes) across 0–2 line short outputs, even when inputs change. Soft synthetic warning only; never hard-blocks or trips the circuit.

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

- **信号 A（同输出重复）**：按签名（工具 + 规范化入参；`shell` 仅忽略顶层叙述性 `description`，不改写 `command`）独立累计，且仅当成功输出逐字节相同时递增，穿插其他工具不重置。第 3 次触发软提醒，累计满 6 次后（第 7 次发射前）触发 `doom_loop` 权限询问。
- **信号 B（多行输出无新增信息）**：面向多行输出（剔除空白与分隔行后 ≥ 3 行，比对前归一化数字、时长、时间戳与十六进制 ID）检查全局行级新颖度，对照有界 1 万条 16 字符行哈希库（执行结束收紧至 1,000 条，满额半量 FIFO 淘汰）。第 3、5 次软提醒，满 8 次且 `A ≥ 3` 后（第 9 次发射前）精准询问，满 12 次后（第 13 次发射前）触发熔断询问。
- **信号 C（等价报错累计）**：按签名累计归一化等价报错（含重复的相同参数校验失败），跨越当前及前两个用户轮次的模型输出段（3 段滑动窗口）。第 4 次软提醒，满 6 次后（第 7 次发射前）触发权限询问；同签名成功或工作区文件改动（`filesChanged()`，同时清零信号 B 连续计数与信号 D 周期窗）立即清零。
- **信号 D（短输出周期循环）**：面向 0–2 行短输出捕获多步周期交替（周期 2–16、至少 3 个完整周期且含 ≥ 2 种不同输出哈希），即便入参持续变化也能识别；仅发软提醒，永不硬拦截或触发熔断。

## 完整交互式报告与 14 家源码横向对比

本次事故的 199 次逐条回放、49 例社区死循环样本统计以及 14 家主流 Agent Harness 的源码级对比，均保留为独立交互式专题页：

- [OpenCode 工具调用死循环事故与检测报告](/opencode/doom-loop-report/)
- [14 家 Agent Harness 死循环检测源码级对比](/opencode/doom-loop-report/prior-art.html)
- [opencode-doom-loop-detector GitHub 仓库](https://github.com/metal-huang/opencode-doom-loop-detector) 与 [npm 包](https://www.npmjs.com/package/opencode-doom-loop-detector)

</div>
