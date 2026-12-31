// ============================================================
//  ★★★ 全站信息总控文件 ★★★
//
//  这是整个网站最重要、也是你以后最常改的文件。
//  产品名、版本号、下载地址、联系方式、功能列表、导航菜单……
//  全部集中在这里，改一处，全站所有页面同步生效。
//
//  你几乎不需要去动 .astro 文件。先把这里改完，网站就是你的了。
// ============================================================

/* ------------------------------------------------------------
   一、产品基本信息
   ------------------------------------------------------------ */
export const site = {
	// ★ 要改：浏览器标签页上显示的标题
	title: 'SERVICES FOR Windows',

	// ★ 要改：一句话简介。用于首页大标题下方、以及分享到微信/QQ 时的描述
	tagline: '一个为 Windows 服务的快速工具箱',

	// ★ 要改：SEO 描述，会出现在搜索引擎的搜索结果摘要里。建议 80 字以内
	description:
		'SERVICES FOR Windows 是由加法工作室推出的 Windows 综合服务工具箱，集成时间工具、文件差异比较、MD5 计算等多种实用功能；内置 SFWL启动器，一键启动和下载你的专属MC游戏*；',

	// 简介末尾那个 * 对应的脚注，显示在首页首屏简介正下方。
	// 没有就留空字符串，页面上整行不渲染。
	descriptionNote:
		'*：SFWL启动器仅为用户下载官方MC游戏，“专属”一词只可以辅助用户下载和装配个性化模组。',

	// ★ 要改：搜索引擎关键词，逗号分隔
	keywords: 'SERVICES FOR Windows, Windows, 工具箱, 官网, 服务, 快捷方式, 进制转换',

	// ★ 要改：当前最新版本号。下载页、更新日志页都会读这个值。
	//   发新版本时记得同步改这里，同时去 src/content/changelog/ 加一篇日志
	version: '1.2.0',

	// 版本状态：'正式版' / '测试版' / '预览版'。显示在版本号旁边
	versionStage: '正式版',

	// 发布日期，格式 YYYY-MM-DD。
	// 这里用的是 GitHub 上 release 的实际发布日期，保持一致
	releaseDate: '2026-12-27',

	// ★ 要改：网站图标路径。文件放在 public/ 目录下，
	//   路径写的时候不带 public，比如 public/favicon.svg 就写 /favicon.svg
	favicon: '/favicon.ico',

	// ★ 可选：分享到微信 / QQ 时显示的缩略图，建议 1200x630 的图片。
	//   图片放进 public/img/ 后，这里写 '/img/share-cover.png'。
	//   留空字符串则不做设置（分享时不带缩略图，但不影响其它功能）。
	ogImage: '',
};

/* ------------------------------------------------------------
   二、下载与链接
   ------------------------------------------------------------ */
export const links = {
	// ★ 要改：GitHub 仓库地址
	github: 'https://github.com/z-92jf/SERVICES-FOR-Windows',

	// ★ 要改：安装包所在的仓库（用来拼 Releases 地址）
	repo: 'https://github.com/z-92jf/SERVICES-FOR-Windows',

	// ★ 要改：直接下载链接（下载页「立即下载」、首页「下载最新版」都读这里）。
	//
	//   ⚠ 2026-12-26 起 GitHub Release 下载入口临时关闭（仓库整理、准备开源），
	//     这里改走 Cloudflare 全国分发站（dl.sfw.us.ci）。
	//     重新开放后把这里换回 GitHub 直链（releases/latest/download/...）。
	//
	//   ⚠ 文件名是写死的：每次发版如果 exe 改了名字（比如带上新版本号），
	//     这里必须跟着改，否则点击就是 404。
	download:
		'https://github.com/z-92jf/SERVICES-FOR-Windows/releases/latest/download/Setup.SERVICES.FOR.Windows.1.2.0.exe',

	// Releases 列表页，让用户能看历史版本
	releases: 'https://github.com/z-92jf/SERVICES-FOR-Windows/releases',

	// Issues 反馈页
	issues: 'https://github.com/z-92jf/SERVICES-FOR-Windows/issues',

	// ★ 要改：旧版官网（保留着当备份，不需要就删掉这一行）
	legacySite: 'https://z-92jf.github.io/',
};

/* ------------------------------------------------------------
   四·四、第三方下载镜像 + 文件校验值
   ------------------------------------------------------------ */

// 第三方托管下载站的域名（Cloudflare Pages，仓库是 SFW-Web-download）。
//
// 它的根目录里直接放着安装包和免安装包，所以直链就是「域名 + 文件名」，
// 不需要任何路径前缀。这样下载弹窗可以按「用户点的是哪个按钮」自动拼出
// 对应文件的镜像地址，不用再单独维护一张表。
//
// ⚠ 还没部署前先把这里留空字符串：弹窗里的 Cloudflare 通道会自动
//   显示成「即将上线」且不可点，等部署好填上域名就能用。
export const downloadMirror = 'https://dl.sfw.us.ci';

/* ------------------------------------------------------------
   四·五、系统依赖补丁（Windows 7 / 8.1 专用）
   ------------------------------------------------------------ */
//
// 程序用 UCRT 工具链编译。Windows 10 / 11 自带 Universal C Runtime，
// Win7 SP1 / 8.1 没有，缺了会报「计算机中丢失 api-ms-win-crt-runtime-l1-1-0.dll」，
// 所以要在这里单独提供补丁。
//
// 这些包和安装包放在同一个 Cloudflare 下载站根目录，直链同样是
// 「域名 + 文件名」。没有 GitHub 通道：微软官方下载中心的直链经常变，
// 自己镜像一份更稳，也省得用户去找。
//
// required: true = 必装；false = 必装的安装失败时再试。
export interface DependencyFile {
	label: string;
	file: string;
	size: string;
	md5: string;
	sha256: string;
	required: boolean;
	desc: string;
}

export interface DependencyGroup {
	os: string;
	note: string;
	files: DependencyFile[];
}

export const runtimeDeps: DependencyGroup[] = [
	{
		os: 'Windows 7 SP1',
		note: '需要 64 位系统。先装必装的那个，装不上再试可选的，装完重启。',
		files: [
			{
				label: 'Universal C Runtime（KB2999226）',
				file: 'Windows6.1-KB2999226-x64.msu',
				size: '0.99 MB',
				md5: 'ad7f5c851f6387e424ab206effb21354',
				sha256: '43234d2986ca9b0de75d5183977964d161a8395c3396279ddfc9b20698e5bc34',
				required: true,
				desc: '解决提示缺少 api-ms-win-crt-*.dll 的问题。',
			},
			{
				label: 'Windows 7 更新（KB2533552）',
				file: 'Windows6.1-KB2533552-x64.msu',
				size: '9.23 MB',
				md5: '5e36c18d1b78f2003146dcd9528f8885',
				sha256: 'd8707355bffc38849a7ed6e0e93f7baf58442e85792c94b00c5e9289e2f0649e',
				required: false,
				desc: '上面那个装不上时再装这个，然后重新试一次。',
			},
		],
	},
	{
		os: 'Windows 8.1',
		note: '需要 64 位系统。装完重启。',
		files: [
			{
				label: 'Universal C Runtime（KB2999226）',
				file: 'Windows8.1-KB2999226-x64.msu',
				size: '0.96 MB',
				md5: 'd0728878f9c6799046b43aeece4f3aca',
				sha256: '9f707096c7d279ed4bc2a40ba695efac69c20406e0ca97e2b3e08443c6381d15',
				required: true,
				desc: '解决提示缺少 api-ms-win-crt-*.dll 的问题。',
			},
		],
	},
];

/* ------------------------------------------------------------
   三、联系方式
   ------------------------------------------------------------ */
export const contact = {
	// ★ 要改：以下邮箱换成你实际在用的。不需要的项直接删掉，
	//   页脚会自动跳过空值，不会留下一个空的「xxx：」
	join: 'z_92jf@hotmail.com', // 想加入团队，联系谁
	report: 'Zhq_jf@outlook.com', // 想投诉 / 反馈问题，联系谁
	comment: 'Zhq_jf@outlook.com', // 想发布评论，联系谁
};

/* ------------------------------------------------------------
   四、导航菜单
   ------------------------------------------------------------ */
// ★ 要改：顶部导航栏的菜单项。增删这里就能增删菜单。
//   href 写站内路径时以 / 开头，比如 /top、/download。
//   注意：欢迎页（路径 /）故意不在这个列表里——它是入口页，
//   不应该出现在官网内部导航中。
//   注意两点：
//   ① 欢迎页（/）不放进来，它是入口页。
//   ② /license 也故意不放进来 —— 许可证属于页脚和下载页的附注，
//      放在主导航里会让菜单显得冗杂。
export const navItems = [
	{ text: '首页', href: '/top' },
	{ text: '新闻', href: '/news' },
	{ text: '下载', href: '/download' },
	{ text: '更新日志', href: '/changelog' },
	{ text: '帮助', href: '/help' },
	{ text: '关于我们', href: '/about' },
];

// 页脚「导航」那一列用的清单。
// 这里覆盖站内**所有**页面，保证每个板块都能从页脚走到。
// 刚好 8 项，页脚那列排成两列后每列 4 个，很整齐。
export const footerNav = [
	{ text: '首页', href: '/top' },
	{ text: '新闻', href: '/news' },
	{ text: '下载', href: '/download' },
	{ text: '历史版本', href: '/history' },
	{ text: '更新日志', href: '/changelog' },
	{ text: '帮助', href: '/help' },
	{ text: '关于我们', href: '/about' },
	{ text: '许可证', href: '/license' },
];

/* ------------------------------------------------------------
   四·五、新闻板块（/news）
   ------------------------------------------------------------ */
// 「发布主题」的可选值 —— 这是新闻板块三个分类维度之一。
//
//   文章 frontmatter 里的 category 只能填这里的某一个 name，
//   填错的话 `npm run build` 会直接报错，并告诉你哪一篇写错了。
//   好处是不会出现「分类打错字 → 这篇文章从分组里消失」这种问题。
//
//   name 是页面上显示的中文名；slug 是网址里那一段。slug 一律用小写英文，
//   这样 /news/category/devlog/ 这种链接在任何环境下都不会出问题
//   （中文直接进网址会被编码成一长串 %E5%BC%80…，不好看也不好分享）。
//
// ★ 要改：想增删主题，改这个数组就行，顺序 = 列表页「主题」筛选器的显示顺序。
//
//   ⚠ 加了新主题之后，已经被旧文章用过的主题不要删 —— 否则那些文章会构建失败。
//     想停用某个主题又不想改旧文章，就把它留着，只是不再用即可。
export const newsCategories = [
	{ slug: 'news', name: '公告' },
	{ slug: 'new-version', name: '版本发布' },
	{ slug: 'devlog', name: '开发日志' },
	{ slug: 'activity', name: '活动' },
	{ slug: 'help', name: '教程' },
] as const;

export type NewsCategory = (typeof newsCategories)[number]['name'];

// 主题「中文名 ↔ 网址 slug」互转。
// 页面里统一用这两个函数，省得到处写 find()。
export function categorySlug(name: string): string {
	return newsCategories.find((c) => c.name === name)?.slug ?? name;
}

export function categoryName(slug: string): string {
	return newsCategories.find((c) => c.slug === slug)?.name ?? slug;
}

/* ------------------------------------------------------------
   五、首页功能卡片
   ------------------------------------------------------------ */
// ★ 要改：首页「核心功能」区的卡片。删掉一项首页就少一张卡。
//
//   icon   图标的文字标识，目前用不到外部图标库，
//          在组件里用一小段 SVG 表示。想换成自己的图标，
//          改 src/components/FeatureCard.astro 里的 svg 即可。
//   title  功能名
//   desc   一句话说明，建议 20~40 字
//   href   点击后跳去哪，没有就写 null（卡片会变成不可点击）
interface FeatureItem {
	icon: string;
	title: string;
	desc: string;
	href: string | null;
}

export const features: FeatureItem[] = [
	{
		icon: 'launcher',
		title: 'SFWL启动器',
		desc: 'SFWL离线用户直接启动，自动配置Java，联网搜索并在线下载，一键启动MC游戏，小白也能轻松上手；Modrinth模组轻松搭配，让游玩多一份乐趣。',
		href: null,
	},
	{
		icon: 'account',
		title: '账户系统',
		desc: '支持注册、登录与账户管理，数据保存在程序所在目录，换个方式启动也不会丢。',
		href: null,
	},
	{
		icon: 'game',
		title: '小游戏大厅',
		desc: '内置五子棋等小游戏，附带外部游戏启动器，工作之余放松一下。',
		href: null,
	},
	{
		icon: 'panel',
		title: 'Windows 多功能管理器',
		desc: '收录一百项常用系统功能的快捷入口，找设置不用再翻半天开始菜单。',
		href: null,
	},
	{
		icon: 'convert',
		title: '进制转换工具',
		desc: '十进制、二进制、八进制、十六进制之间任意互转，输入非法字符会给出明确提示。',
		href: null,
	},
	{
		icon: 'settings',
		title: '设置和初始化',
		desc: '可自定义程序启动方式、窗口大小等，支持一键初始化恢复默认设置。',
		href: null,
	},
	{
		icon: 'clock',
		title: '时间工具',
		desc: '提供时间校对、倒计时、时钟等功能，方便日常使用。',
		href: null,
	},
	{
		icon: 'earth',
		title: '多语言支持',
		desc: '程序内置两种语言支持，后续还会增加更多语种，方便不同地区用户使用。',
		href: null,
	},
	{
		icon: 'more',
		title: '更多功能等你探索',
		desc: 'Win工具箱附带更多的功能，快点下载使用吧！',
		href: null,
	},
];

/* ------------------------------------------------------------
   六、首页「界面预览」轮播
   ------------------------------------------------------------ */
// ★ 要改：数组里每一项就是轮播里的一屏。
//
//   图片放 public/img/（静态图）或 public/gif/（动图），
//   路径不写 public，比如 public/img/a.png 就写 '/img/a.png'。
//
//   title / desc 显示在图片【上方】，切换图片时会跟着一起变，
//   所以每条都要单独写清楚。顺序就是轮播的显示顺序。
//
//   数组留空 [] 时，整个区块会自动隐藏。
interface ScreenshotItem {
	/** 图片路径（相对 public 目录） */
	src: string;
	/** 替代文字：给读屏软件用，图片加载失败时也会显示 */
	alt: string;
	/** 图片上方的大标题 */
	title: string;
	/** 标题下面的一句话说明 */
	desc: string;
}

export const screenshots: ScreenshotItem[] = [
	{
		src: '/img/new-show1.png',
		alt: 'Minecraft 正式版列表',
		title: 'SFWL启动器',
		desc: '提供MC下载、Java补齐、游戏启动、模组装配功能，帮助玩家轻松管理、启动MC游戏。',
	},
	{
		src: '/img/new-show2.png',
		alt: 'Win工具箱主界面',
		title: 'Win工具箱',
		desc: '多功能管理器、进制转换、Base64、时间工具、MD5 校验等多种实用功能集成于一屏，清爽干净，功能齐全。',
	},
	{
		src: '/img/new-show3.png',
		alt: '设置中心',
		title: '设置中心',
		desc: '提供各种自定义设置和语言、用户交互方式，轻松上手和使用。',
	},
	{
		src: '/img/new-show4.png',
		alt: '系统信息 - 运行时环境',
		title: '系统信息查询（Win工具箱内功能）',
		desc: '提供多种类别的系统查询，涵盖硬件、软件、网络等信息，方便用户了解系统状态。',
	},
	{
		src: '/img/new-show5.png',
		alt: '时间工具 - 时钟',
		title: '时间工具（Win工具箱内功能）',
		desc: '内置正计时、倒计时、时钟、时间校对等多种实用功能。',
	},
];

/* ------------------------------------------------------------
   七、页脚版权信息
   ------------------------------------------------------------ */
export const footer = {
	// ★ 要改：版权归属显示的文字
	owner: '加法工作室',
	// ★ 要改：起始年份，页脚会显示成 2025-2026 这样
	since: 2025,
	// ★ 要改：备案号 / 额外声明，不需要就留空字符串
	extra: '',
};

/* ------------------------------------------------------------
   八、历史版本下载
   ------------------------------------------------------------ */
//  这份列表用来生成「下载」页底部的历史版本表格。
//  所有下载链接仍然指向 GitHub，只是把「有哪些版本、每个版本有哪些文件」
//  搬到了官网上，省得用户去 GitHub 的 Releases 页面等着加载。
//
//  ⚠ 最关键的一点：file 必须和 GitHub Releases 上挂的文件名一字不差。
//    大小写、横杠、点号都要对上，错一个字符点了就是 404。
//    每次发新版，去 GitHub 的 release 页面复制文件名最保险。
//
//  下载直链的拼法是：
//    https://github.com/z-92jf/SERVICES-FOR-Windows/releases/download/<标签>/<文件名>
//  tag 就是 GitHub 上那个 release 的标签名（你的仓库用的是中文标签，
//  代码里会自动做 URL 编码，你不用手动处理）。

export interface ReleaseAsset {
	/** 按钮上的文字，比如「安装版」「免安装包」 */
	label: string;
	/** GitHub Releases 上的文件名。必须完全一致 */
	file: string;
	/** 显示给用户看的大小，写错不影响下载，但会影响观感 */
	size: string;
	/**
	 * 这个文件的 MD5（32 位小写十六进制）。
	 * 显示在下载弹窗底部的「文件MD5值」里，让用户核对文件有没有下坏。
	 *
	 * ⚠ 必须是这个文件真实的 MD5，算错了用户会以为文件损坏。
	 *   算的办法（Windows 自带，不用装东西）：
	 *     PowerShell: Get-FileHash .\文件名 -Algorithm MD5
	 *   或者用软件自己的「5.MD5 校验工具」→ 1.计算文件 MD5。
	 */
	md5?: string;
	/** 这个文件的 SHA-256（64 位小写十六进制），比 MD5 更可靠 */
	sha256?: string;
}

export interface ReleaseItem {
	/** 版本号 */
	version: string;
	/** GitHub 上 release 的标签名（中文也没关系） */
	tag: string;
	/** 发布日期 */
	date: string;
	/** 正式版 / 测试版 / 预发布 */
	stage: string;
	/** 一句话说明这个版本更新了什么 */
	note: string;
	/** 这个版本提供的文件。空的表示还没有上传 */
	assets: ReleaseAsset[];
}

// ★ 要改：Releases 的基础地址。换了仓库要改这里
const RELEASE_BASE =
	'https://github.com/z-92jf/SERVICES-FOR-Windows/releases/download';

/**
 * 拼出某个版本某个文件的下载直链。
 *
 * ⚠ 2026-12-26 起 GitHub Release 下载入口临时关闭，历史版本也改走 Cloudflare 镜像：
 *   镜像站把全部版本平铺在根目录，地址是「域名 + 文件名」，不再带 tag。
 *   重新开放后改回 `${RELEASE_BASE}/${tag}/${file}`，两个参数就都用上了。
 */
export function releaseDownloadUrl(tag: string, file: string): string {
	return `${RELEASE_BASE}/${encodeURIComponent(tag)}/${encodeURIComponent(file)}`;
}

// ★ 要改：按「从新到旧」排列，最新的放最前面。
//
// ⚠ 文件名有个坑：exe 的命名规则每个版本都不一样 ——
//   1.1.0  Setup.SERVICES.FOR.Windows.V1.1.0-Win64.exe（点分隔、带 V、带 Win64）
//   1.1.1  Setup-SERVICES-FOR-Windows-V1.1.1.exe（横杠分隔、带 V、无 Win64）
//   1.1.2  Setup.SERVICES.FOR.Windows.1.1.2.exe（点分隔、无 V、无 Win64）
//   1.1.3  Setup.SERVICES.FOR.Windows.1.1.3.exe（与 1.1.2 同一套）
//   ⚠ tag 也不统一：1.1.1 是 "1.1.1"，1.1.2 / 1.1.3 是 "v1.1.2" / "v1.1.3"（多了个 v）。
//   ⚠ 免安装包的命名同样在变：1.1.2 是 "1.1.2.zip"，1.1.3 变成了
//     "SERVICES.FOR.Windows.1.1.3.zip"（多了产品名前缀）。
//   必须照抄 GitHub 上的实际名字，错一个字符点击就是 404。
//   建议以后固定一套命名规则，省得每次都要回去核对。
export const releases: ReleaseItem[] = [
	{
		version: '1.2.0',
		tag: 'v1.2.0',
		date: '2026-12-27',
		note: '以 GNU GPLv3 开源；MC 工具箱更名为 SFWL 启动器并扩充（版本隔离、全局设置、Modrinth 模组管理、Java 自动下载）；设置中心三层，主菜单精简到 1~6',
		stage: '正式版',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.1.2.0.exe',
				md5: '729a5deb1fa64518f7cec0a26221f6e0',
				sha256: 'de51f329d417705fa6434294694f505412337f4635bb76739977a0cf333a529f',
				size: '5.38 MB',
			},
			{
				label: '免安装包',
				file: 'SERVICES.FOR.Windows.1.2.0.zip',
				md5: '64ad0a685a0bd9dadbbe12d589ff7c6f',
				sha256: 'b9d187fc8500d0bf5bada073d1c5a367b185c6f90d8ae246b18ed7dcd61a1817',
				size: '5.79 MB',
			},
		],
	},
	{
		version: '1.1.5',
		tag: 'v1.1.5',
		date: '2026-12-13',
		note: '主菜单与工具箱改为居中边框分组，新增文本差异比对与 MC 工具箱，启动画面换成滑块动画，另修复四项问题',
		stage: '正式版',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.1.1.5.exe',
				md5: '8b9b11e4b1a3ca304ef2e3dd09949a70',
				sha256: '980c2b15410baeeec772bf202b2e867654bcc30a57d9fc45b2f8f1db4ef2bcb2',
				size: '5.40 MB',
			},
			{
				label: '免安装包',
				file: 'SERVICES.FOR.Wiindows.1.1.5.zip',
				size: '6.01 MB',
				md5: 'dbded435108bc422707b88c1736db036',
				sha256: 'bb41563e624651f842e4542a9cb711dff586dfc10656b89c13197a34d1962ad0',
			},
		],
	},
	{
		version: '1.1.4',
		tag: 'v1.1.4',
		date: '2026-11-22',
		note: '新增 MD5 校验、文本编码转换、单位换算、系统信息查询、正则测试五个工具；修复切窗口仍响应键盘、未登录用户名空白；运行库已内置',
		stage: '正式版',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.1.1.4.exe',
				md5: '9507d5a972abd07c26830408e286c416',
				sha256: '3fd708a6ce77100f9b02886d49e43c61f96250b6e939d5aa9d3242c0cf5124f1',
				size: '6.45 MB',
			},
			{ label: '免安装包', file: 'SERVICES.FOR.Windows.1.1.4.zip', size: '7.11 MB', md5: '27556c75091163997ab56293a8bb33a7', sha256: 'a9747f8e3d6b64f7ba2be6186c9912b680845736da1e375e763a8f67916f63e4' },
		],
	},
	{
		version: '1.1.3',
		tag: 'v1.1.3',
		date: '2026-11-16',
		note: '修复若干问题，增加时间工具和Base64工具等新功能',
		stage: '正式版',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.1.1.3.exe',
				md5: '1e2fb65a0c95c4ab11d3779b5b03407f',
				sha256: '9a243e362f4293c3d1c99bfa09782b240cc84b8e9cf22b9e09c38a77370eb837',
				size: '6.07 MB',
			},
			{ label: '免安装包', file: 'SERVICES.FOR.Windows.1.1.3.zip', size: '6.6 MB', md5: 'd532455414a789b43c3c698fc468c41a', sha256: '8cd9ad0ba6bf63b88915b1c8b3e43572a9a00002652dc62e994a103218b5b305' },
		],
	},
	{
		version: '1.1.2',
		tag: 'v1.1.2',
		date: '2026-11-06',
		stage: '正式版',
		note: '密码加密、账户管理三项、自动检查更新、主题设置',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.1.1.2.exe',
				md5: '9878b2042ab44913edc362e2f830e05e',
				sha256: 'b77b4b8c9314e4dd22d8f6ba5b21dcb8965289d29ef987429b7e32ccb9e117f1',
				size: '5.4 MB',
			},
			{ label: '免安装包', file: '1.1.2.zip', size: '5.8 MB', md5: '266259a8af92eb73a98e19670c5fc0ea', sha256: '94a4acca56ad2c0ea56eb15857adcfebb397fd0ec9ad0abc3e8adb7cfc9957ce' },
		],
	},
	{
		version: '1.1.1',
		tag: '1.1.1',
		date: '2026-10-03',
		stage: '正式版',
		note: '稳定性与可用性修复',
		assets: [
			{
				label: '安装版',
				file: 'Setup-SERVICES-FOR-Windows-V1.1.1.exe',
				md5: 'eebc31e981bf0193258edfcfab3c0e92',
				sha256: '5ce7aefc3128960e254199a9287f6b98fc36837b1824914b6e0ba946a7721c60',
				size: '5.7 MB',
			},
			{ label: '免安装包', file: '1.1.1.zip', size: '7.3 MB', md5: 'dba514a452cef1d1527442a52b9c2618', sha256: '01b436fa7a07a5d129238122af864e3cc3711c5a8a5e46e48f4a86556ed0a0f7' },
		],
	},
	{
		version: '1.1.0',
		tag: '正式版',
		date: '2026-06-20',
		stage: '正式版',
		note: '免回车操作、密码输入加密、新增账号管理',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.V1.1.0-Win64.exe',
				md5: 'fa3cedfb59cfb5aef44755df2233783b',
				sha256: '2434f028c62913d70ca3fad8b6fe33f1d00b901477f1343f248ca8bdc9616105',
				size: '7.4 MB',
			},
			{ label: '免安装包', file: '1.1.0-Win64.zip', size: '8.7 MB', md5: '27e93ab873f086b275107079096072b5', sha256: '89f9d4343b6ba6db68cfa43f57810944c267ced234bef06911fb62e5d7e9e873' },
		],
	},
	{
		version: '1.0.1',
		tag: 'Beta',
		date: '2026-05-14',
		stage: '测试版',
		note: '账户操作体验更新、新增访客登录',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.V1.0.1.Beta.exe',
				md5: '406b659a1f9979d2209f65d303778897',
				sha256: '522a4762dab4b49d9cc90ddb7db2381752fb4ae5baf714d810f42ab968db9701',
				size: '5.7 MB',
			},
			{ label: '免安装包', file: '1.0.1.Beta.zip', size: '6.7 MB', md5: '20c4d4c427f0f4926cabca445cfc529a', sha256: '235c38b3477e3bdf210898e8d5f00e3ae5dcb254413443ae0af645a491dfe233' },
		],
	},
	{
		version: '1.0.0',
		tag: '预发布',
		date: '2026-04-18',
		stage: '预发布',
		note: '首个公开版本',
		assets: [
			{
				label: '安装版',
				file: 'Setup.SERVICES.FOR.Windows.V1.0.0.exe',
				md5: '77036c8df1bb613fd1dbb3fb0ebec659',
				sha256: '70ab750c102a07e49e28ad5f9ef215256c639931ef7c730a39f6107c911171f0',
				size: '5.5 MB',
			},
			{ label: '免安装包', file: 'v1.0.0.zip', size: '7.2 MB', md5: '281d6d79db63a42bedc63446b393eed9', sha256: '31b9eaf46aafbe1876b939765be013b4c6c8a565385bbd0855b9c10e32fdeaf8' },
		],
	},
];
