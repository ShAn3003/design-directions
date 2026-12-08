# design-directions

一个网页设计 Skill，支持 Codex、Claude Code、Cursor 等能加载 Agent Skills 的客户端。先从风格菜单选方向，再用同一份需求做出可以点、可以比较的网页预览。选定后，Skill 把设计规范写入项目的 `DESIGN.md`，供实现和后续修改使用。

[给 AI Agent 的安装指令](#给-ai-agent-的安装指令)

## 演示

[官网演示总览](https://design-directions.20033003.xyz/) · [GitHub Pages 镜像](https://shan3003.github.io/design-directions-demos/)

### Fieldwork · 城市漫步活动页

一场仓库区建筑导览。四个版本使用同一张照片、同一份活动资料和同一个报名预览。

![Fieldwork 的四种视觉方向，依次为暖纸杂志、珊瑚编辑部、黑白网格和彩色海报](demos/fieldwork/comparison.webp)

**[在线体验 Fieldwork](https://design-directions.20033003.xyz/demos/fieldwork/)** · [对比页源码](demos/fieldwork/index.html) · [手机截图](demos/fieldwork/mobile.webp) · [示例选定的暖纸杂志方向](demos/fieldwork/a.html) · [设计规范](demos/fieldwork/DESIGN.md)

### Tempo · 专注计时器

四个版本共用计时逻辑。可以切换专注和休息、暂停或继续、重置，并查看当日完成的专注时长。

![Tempo 的四种视觉方向，依次为深色精密、安静文档、技术面板和薄荷活力](demos/tempo/comparison.webp)

**[在线体验 Tempo](https://design-directions.20033003.xyz/demos/tempo/)** · [对比页源码](demos/tempo/index.html) · [手机截图](demos/tempo/mobile.webp) · [示例选定的深色精密方向](demos/tempo/a.html) · [设计规范](demos/tempo/DESIGN.md)

### 在本机运行

在克隆后的仓库根目录运行以下命令。对比页支持切换桌面和手机宽度，也可以单独打开任意版本。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

[本机 Fieldwork](http://127.0.0.1:8000/demos/fieldwork/) · [本机 Tempo](http://127.0.0.1:8000/demos/tempo/)

## 安装

### 用 Skills CLI 安装

在项目根目录运行，按提示选择要安装到哪些客户端。当前版本的 Skills CLI 需要 Node.js 22.20 或以上。

```sh
npx skills add ShAn3003/design-directions --skill design-directions
```

也可以用 `-a` 指定客户端。需要跨项目使用时加 `-g` 安装到个人目录。

```sh
npx skills add ShAn3003/design-directions --skill design-directions -a codex -a claude-code -a cursor
```

### 手动安装

项目目录以项目根目录或工作区为起点。个人目录以用户主目录为起点。表中给出手动安装路径和 Skills CLI 的 `-a` 参数。Skills CLI 可能使用客户端兼容的目录或软链接。

| 客户端 | `-a` 参数 | 项目目录 | 个人目录 |
| --- | --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills) | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| [Cursor](https://cursor.com/docs/context/skills) | `cursor` | `.cursor/skills/` | `~/.cursor/skills/` |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) | `github-copilot` | `.github/skills/` | `~/.copilot/skills/` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `gemini-cli` | `.gemini/skills/` | `~/.gemini/skills/` |
| [OpenCode](https://opencode.ai/docs/skills/) | `opencode` | `.opencode/skills/` | `~/.config/opencode/skills/` |
| [Windsurf / Devin](https://docs.windsurf.com/windsurf/cascade/skills) | `windsurf` / `devin` | `.agents/skills/` | `~/.agents/skills/` |
| [Cline](https://docs.cline.bot/features/skills) | `cline` | `.cline/skills/` | `~/.cline/skills/` |
| [Kiro](https://kiro.dev/docs/skills/) | `kiro-cli` | `.kiro/skills/` | `~/.kiro/skills/` |
| [Antigravity](https://antigravity.google/docs/skills) | `antigravity` / `antigravity-cli` | `.agents/skills/` | `~/.gemini/config/skills/` |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | `qwen-code` | `.qwen/skills/` | `~/.qwen/skills/` |
| [TRAE](https://docs.trae.ai/ide/skills) | `trae` / `trae-cn` | `.trae/skills/` | `~/.trae/skills/` |
| [OpenClaw](https://docs.openclaw.ai/tools/skills) | `openclaw` | `skills/` | `~/.openclaw/skills/` |

从表里选一个目录，把整个仓库克隆到它的 `design-directions` 子目录。以下以 Codex 项目安装为例。

```sh
skills_dir=".agents/skills"
mkdir -p "$skills_dir"
git clone https://github.com/ShAn3003/design-directions.git "$skills_dir/design-directions"
test -f "$skills_dir/design-directions/SKILL.md"
```

Gemini CLI 也支持原生命令 `gemini skills install https://github.com/ShAn3003/design-directions.git --scope workspace`。Kiro CLI 自定义 Agent 需要在其配置的 `resources` 中添加相应的 `skill://` 路径。

取设计规范需要 Node.js 18 或以上。生成预览截图需要本机安装 Chrome 或 Chromium。个人风格偏好可记录在 `~/.config/design-directions/choices.md`。

[Skills CLI 命令参考](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) · [完整客户端列表](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)

### 给 AI Agent 的安装指令

如果你是 AI Agent，且用户请求安装 `design-directions`，请按以下步骤执行。

1. 识别当前客户端，按上表选择用户要求的安装范围。有项目且未指定范围时，安装到当前项目。其他客户端按其文档确定 Skill 目录。
2. 检查客户端是否已识别同名 Skill，并查看目标目录。已有安装时，先核对来源和本地改动，再按用户要求决定是否更新。
3. 有终端和写入权限时，用上面的方式安装完整 Skill。验证目标目录里有 `SKILL.md`、`references/` 和 `scripts/`。如果客户端提供技能列表，用它确认已识别。
4. 告知安装位置和调用方式。Codex 用 `$design-directions`，Claude Code 用 `/design-directions`。其他客户端可以在对话里明确要求使用 `design-directions`。如果无法写入目标目录，给出对应命令和运行位置。

## 试一句

> 用 $design-directions 给我的社区讲座做一页活动介绍。页面要有时间、地点、讲者和报名入口。先给我挑几个风格方向。

Skill 会列出带来源的候选方向，为选中的几项生成桌面和手机预览，再把你选定的方案写入 `DESIGN.md`。已有设计规范的项目可以直接按规范实现。

[完整工作流程](SKILL.md) · [风格菜单与上游来源](references/menu.md)
