---
title: "软件图标更改说明"
pubDate: 2026-12-13
author: "小D助手"
category: "公告"
tags: ["图标", "1.1.5", "说明"]
summary: "从 1.1.5 起换成新图标：旧图是网上的服务器素材，还带着素材站署名；新图自己画，意思是「命令行里的一套工具」。"
pinned: false
---

从 1.1.5 起，软件换了图标。旧的在左边，新的在右边：

<p style="text-align:center;margin:26px 0 10px">
	<img src="/logo.png" alt="1.1.4 及以前使用的图标" width="96" height="96" style="display:inline-block;width:96px;height:96px;border-radius:12px;vertical-align:middle;margin:0 14px">
	<span style="vertical-align:middle;font-size:1.1rem;color:var(--text-faint)">&rarr;</span>
	<img src="/img/news/logo-1.1.5.png" alt="1.1.5 起使用的新图标" width="96" height="96" style="display:inline-block;width:96px;height:96px;vertical-align:middle;margin:0 14px">
</p>

<p style="text-align:center;font-size:.8rem;color:var(--text-faint);margin:0 0 28px">
	左：1.1.4 及以前　右：1.1.5 起
</p>

## 为什么换

旧图标是早期从网上找的一张素材：蓝色立体服务器机架，白底圆角。当时只是想让程序有个图标，没多想。

问题有三个：

- 右下角还留着一行素材站的署名，缩到任务栏大小几乎看不见，但放大就是别人的水印。
- 图是"服务器机柜"，跟这个软件实际干的事没关系。它不是服务器管理工具，是控制台里的一套小工具。
- 三层立体的机器，缩到 16×16 就糊成一团深蓝色，认不出是什么。

## 新图标是什么

方框里左边是 `>_`，命令行的提示符；右下角是一个圆环加一把交叉的工具。合起来就是「在命令行里用的一套工具」。

配色沿用站点的主蓝，线条是等宽的，缩到 16×16 也还能看出是「方框 + 两道符号」，不会糊掉。

## 哪里会变

- 程序文件本身的图标（`main.exe`）
- 安装包
- 最小化到托盘后的托盘图标
- 任务栏、开始菜单里的图标

老版本（1.1.4 及以前）不会跟着变，它们的图标编译在各自的 exe 里。

## 如果还显示旧图标

Windows 会缓存图标，换版本后偶尔还显示旧的。依次试：

1. 把任务栏上固定的旧快捷方式取消固定，重新固定新的；
2. 重启一次资源管理器（任务管理器里找到「Windows 资源管理器」，右键重新启动）；
3. 还不行就注销或重启电脑。

这三步都做完仍然是旧的，把 `main.exe` 所在路径和系统版本发到[关于我们](/about)的邮箱。

其他更新见[1.1.5 版本发布说明](/news/2026-12-13-v115-released)。
