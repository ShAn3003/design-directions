# design-directions

给 Codex 和 Claude Code 的网页设计 Skill。先从风格菜单选方向，再用同一份需求做出可以点、可以比较的网页预览。选定后，Skill 把设计规范写入项目的 `DESIGN.md`，供实现和后续修改使用。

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

任选一个客户端目录，将仓库克隆到该目录下的 `design-directions`。

| 客户端 | Skill 目录 |
| --- | --- |
| Codex（个人） | `~/.codex/skills/` |
| Claude Code（个人） | `~/.claude/skills/` |
| Claude Code（项目） | `.claude/skills/` |

以 Codex 为例。

```sh
mkdir -p ~/.codex/skills
git clone https://github.com/ShAn3003/design-directions.git ~/.codex/skills/design-directions
```

取设计规范需要 Node.js 18 或以上。生成预览截图需要本机安装 Chrome 或 Chromium。个人风格偏好可记录在本机的 `~/.config/design-directions/choices.md`。

## 试一句

> 用 $design-directions 给我的社区讲座做一页活动介绍。页面要有时间、地点、讲者和报名入口。先给我挑几个风格方向。

Skill 会列出带来源的候选方向，为选中的几项生成桌面和手机预览，再把你选定的方案写入 `DESIGN.md`。已有设计规范的项目可以直接按规范实现。

[完整工作流程](SKILL.md) · [风格菜单与上游来源](references/menu.md)
