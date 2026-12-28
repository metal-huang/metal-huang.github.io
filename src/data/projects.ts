export interface ProjectLink {
  label: string
  labelZh?: string
  href: string
}

export interface ProjectItem {
  id: string
  name: string
  href: string
  category: 'dsh' | 'opencode' | 'tools'
  categoryLabel: string
  categoryLabelZh: string
  role: string
  roleZh: string
  summary: string
  summaryZh: string
  installCmd?: string
  featured?: boolean
  links: ProjectLink[]
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dsh-plugin-toolchain',
    name: 'dsh-plugin-toolchain',
    href: '/dsh/toolchain/',
    category: 'dsh',
    categoryLabel: 'DeepSeek Harness',
    categoryLabelZh: 'DeepSeek Harness',
    role: '4 layers, 14 npm packages',
    roleZh: '四层架构，14 个 npm 包',
    summary:
      'Engineering, zero-execution npm tarball security auditing, software state-isolated Playwright E2E testing, and paired interleaved A/B latency benchmarking toolchain for DeepSeek Harness (DSH) plugins.',
    summaryZh:
      '面向 DeepSeek Harness（DSH）插件的四层 14 包工程工具链：覆盖装前零执行 npm 包安全验货、不触碰真实 ~/.dsh 的状态隔离 Playwright E2E 测试，以及交替配对 A/B 延迟基准。',
    installCmd: 'dsh plugin add dsh-plugin-toolchain',
    featured: true,
    links: [
      { label: 'Architecture guide', labelZh: '14 包架构指南', href: '/dsh/toolchain/' },
      { label: 'DSH overview', labelZh: 'DSH 生态总览', href: '/dsh/' },
      { label: 'GitHub', href: 'https://github.com/metal-huang/dsh-plugin-toolchain' },
      { label: 'npm', href: 'https://www.npmjs.com/package/dsh-plugin-toolchain' },
    ],
  },
  {
    id: 'dsh-workspace-split',
    name: 'dsh-workspace-split',
    href: 'https://github.com/metal-huang/dsh-workspace-split',
    category: 'dsh',
    categoryLabel: 'DeepSeek Harness',
    categoryLabelZh: 'DeepSeek Harness',
    role: 'Multi-session live split grid',
    roleZh: '多会话实时分屏网格',
    summary:
      'Run up to 5x6 live DeepSeek Harness sessions side by side in one resizable window. Every tile carries a full composer, attachments, slash commands, in-tile permission approvals, project pinning, and persistent zoom.',
    summaryZh:
      '在同一窗口内并排运行最高 5x6 个实时 DSH 会话。每个格子自带完整输入框、图片与文件附件、斜杠命令、格内权限审批、按项目钉住以及持久化单格缩放。',
    installCmd: 'dsh plugin add @metal-huang/dsh-workspace-split',
    featured: true,
    links: [
      { label: 'DSH overview', labelZh: '生态介绍', href: '/dsh/' },
      { label: 'GitHub', href: 'https://github.com/metal-huang/dsh-workspace-split' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@metal-huang/dsh-workspace-split' },
    ],
  },
  {
    id: 'dsh-session-recap',
    name: 'dsh-session-recap',
    href: 'https://github.com/metal-huang/dsh-session-recap',
    category: 'dsh',
    categoryLabel: 'DeepSeek Harness',
    categoryLabelZh: 'DeepSeek Harness',
    role: 'Fork-aware recaps, pure Node.js',
    roleZh: '分叉感知回顾，纯 Node.js',
    summary:
      'Read-only fork-aware session recaps mounted natively inside DSH 0.3+ SessionPanel (with standalone fallback on 0.2.2), sidebar fork-tree nesting, and automatic naming for diverged branches with zero Python dependencies.',
    summaryZh:
      '面向 DSH 分叉工作流的只读回顾插件：原生挂载至 DSH 0.3+ SessionPanel（0.2.2 自动同位降级），支持侧栏分叉树折叠与分支自动起名，纯 Node.js 零 Python 依赖。',
    installCmd: 'dsh plugin add dsh-session-recap',
    featured: false,
    links: [
      { label: 'DSH overview', labelZh: '生态介绍', href: '/dsh/' },
      { label: 'GitHub', href: 'https://github.com/metal-huang/dsh-session-recap' },
      { label: 'npm', href: 'https://www.npmjs.com/package/dsh-session-recap' },
    ],
  },
  {
    id: 'dsh-prompt-wit',
    name: 'dsh-prompt-wit',
    href: 'https://github.com/metal-huang/dsh-prompt-wit',
    category: 'dsh',
    categoryLabel: 'DeepSeek Harness',
    categoryLabelZh: 'DeepSeek Harness',
    role: 'Composer prompt disambiguation',
    roleZh: '输入框上下文提示词消歧',
    summary:
      'Context-aware prompt completion (Prompt Wit / 妙思) inside the DSH composer. Disambiguates terse follow-up drafts in place with fact-fidelity checks, two-step intent distillation, and one-click revert without dirtying the session.',
    summaryZh:
      'DSH 输入框内的上下文提示词补全（妙思）：结合当前会话就地消解省略指代，强制逐字保留路径、版本号与标识符，只读旁路生成且支持一键回退。',
    installCmd: 'dsh plugin add dsh-prompt-wit',
    featured: false,
    links: [
      { label: 'DSH overview', labelZh: '生态介绍', href: '/dsh/' },
      { label: 'GitHub', href: 'https://github.com/metal-huang/dsh-prompt-wit' },
      { label: 'npm', href: 'https://www.npmjs.com/package/dsh-prompt-wit' },
    ],
  },
  {
    id: 'opencode-doom-loop-detector',
    name: 'opencode-doom-loop-detector',
    href: '/opencode/doom-loop-report/',
    category: 'opencode',
    categoryLabel: 'OpenCode',
    categoryLabelZh: 'OpenCode',
    role: '4-signal loop detector + incident report',
    roleZh: '四路死循环检测插件与事故报告',
    summary:
      'Four-signal tool-call loop detection plugin (Signals A/B/C/D) for OpenCode v2, paired with a call-by-call 199-call real incident replay and a 14-harness prior-art source comparison.',
    summaryZh:
      '面向 OpenCode v2 的 A/B/C/D 四路工具调用死循环检测插件，配套一例 199 次真实死循环逐次复盘报告与 14 家主流 Agent Harness 源码级横向对比。',
    featured: true,
    links: [
      { label: 'Interactive report', labelZh: '交互式事故报告', href: '/opencode/doom-loop-report/' },
      { label: '14-harness prior art', labelZh: '14 家横向对比', href: '/opencode/doom-loop-report/prior-art.html' },
      { label: 'GitHub', href: 'https://github.com/metal-huang/opencode-doom-loop-detector' },
      { label: 'npm', href: 'https://www.npmjs.com/package/opencode-doom-loop-detector' },
    ],
  },
]
