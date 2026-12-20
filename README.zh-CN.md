<h1 align="center">MomoStory</h1>

<p align="center"><a href="README.md">한국어</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-CN.md">简体中文</a></p>

<h3 align="center">如果和喜欢的角色聊着聊着，就能走进故事里呢？</h3>

MomoStory 是一个面向二次元游戏玩家的非官方同人项目。你可以和角色聊天，再由 AI 把对话里的约定和烦恼写成带有选项、配乐和表情演出的故事。

> **目前仅支持《蔚蓝档案》。** 你可以通过 MomoTalk 与八名学生聊天，以老师的视角体验羁绊剧情。我们计划逐步支持更多二次元游戏。
>
> **免 API 密钥体验 · v1.5.4+** · 在教程中体验与星野的两段羁绊剧情。

<p align="center">
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.exe"><img alt="Windows · EXE" src="https://img.shields.io/badge/Windows%20·%20EXE-1769AA?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.apk"><img alt="Android · APK" src="https://img.shields.io/badge/Android%20·%20APK-16765D?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/verystrongdeveloper/momoStory?style=for-the-badge&label=Release"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=zh">项目主页</a> · <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest">全部下载与更新记录</a></p>

<p align="center">
  <a href="https://verystrongdeveloper.github.io/momoStory/?lang=zh#demo"><img src="website/media/demo/en-preview.jpg" alt="英语演示视频 · 30 秒" width="740"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=zh#demo"><strong>▶ 英语演示视频 · 30 秒</strong></a> · <a href="https://verystrongdeveloper.github.io/momoStory/media/demo/en.mp4">MP4</a></p>

<details>
<summary>查看应用截图</summary>

| 在 MomoTalk 中与学生聊天 | 体验由对话生成的羁绊剧情 |
| :---: | :---: |
| [![在 MomoTalk 中与学生聊天](docs/screenshots/character-chat.png)](docs/screenshots/character-chat.png) | [![体验由对话生成的羁绊剧情](docs/screenshots/bond-event.png)](docs/screenshots/bond-event.png) |

</details>

## 免 API 密钥体验

1. Windows 用户可直接运行上方的 EXE，或从发布页下载安装程序。Android 用户请安装 APK。
2. 在首次启动时的使用方法第一页点击 **「免 API 密钥体验」**。也可以通过 **设置 → 帮助 → 使用方法** 再次打开。
3. 和星野约好去海边，再选择回复。数海浪或捡贝壳，两种选择对应两段不同的羁绊剧情。

体验模式使用预设剧本，不会保存体验内容，也不会将其发送至 Gemini。

### 自由聊天与生成新剧情

1. 打开 [Google AI Studio](https://aistudio.google.com/apikey) → 创建自己的 Gemini API 密钥，粘贴到应用的**设置 → AI与对话**中并保存。
2. 选择一名学生，至少聊一个来回。试着问星野：“下个休息日一起去水族馆怎么样？”收到回复后，点击**羁绊剧情**，看看这次约定会带来怎样的故事。

> 聊天和剧情生成均使用 Gemini Helium。如需免费使用，请使用未启用结算的项目密钥。免费用量有限。
>
> Android可能需要允许安装来自此来源的应用。未签名的Windows版本可能触发SmartScreen警告。

## 蔚蓝档案 · 可以聊天的八名学生

<table align="center">
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d638_c2dc_b178.png" alt="星野" width="76"><br><b>星野</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d788_b098.png" alt="日奈" width="76"><br><b>日奈</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_b9c8_b9ac.png" alt="玛丽" width="76"><br><b>玛丽</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d6c4_bd80_d0a4.png" alt="吹雪" width="76"><br><b>吹雪</b></td></tr>
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf00_c774.png" alt="凯伊" width="76"><br><b>凯伊</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf54_c720_d0a4.png" alt="小雪" width="76"><br><b>小雪</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_c720_c6b0_ce74.png" alt="优香" width="76"><br><b>优香</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d0a4_cfc4.png" alt="桔梗" width="76"><br><b>桔梗</b></td></tr>
</table>

支持韩语、英语、日语和简体中文。切换语言后，新生成的对话和剧情会使用所选语言。

## 第一集结束后

- 在同一聊天室继续聊天，就能根据之前的经历生成下一集。
- 在故事库中编辑剧本，调整背景、表情、音乐和音效，再回放场景。
- 将聊天与剧情导出为横屏（16:9）或竖屏（9:16）MP4 视频。视频中的选项会自动推进。

> 后续聊天可能会再次将附件图片发送给 Gemini。只要聊天室发送过图片，该房间的故事就无法发布到社区档案馆。

如果喜欢这个项目，欢迎在 GitHub 上点亮 **Star ⭐**，也可以[告诉我们你希望加入哪些游戏和角色](https://github.com/verystrongdeveloper/momoStory/issues)。

<details>
<summary><strong>开发者指南 · 源码运行、构建与项目结构</strong></summary>

## 开始使用

### 环境要求

- Node.js 22.x（22.13.0或更高的22.x版本，与发布CI使用的主版本一致）
- npm
- 仅自由聊天和生成新剧情需要自己的 Gemini API 密钥。

### 安装与运行

```bash
git clone https://github.com/verystrongdeveloper/momoStory.git
cd momoStory
npm ci
npm ci --prefix server
npm run web
```

可选择浏览器、Android模拟器或Expo Go运行。

Expo Go可用于预览部分功能，但Android原生视频保存需要开发构建或正式发布的APK。构建Windows版本需要Rust及Windows C++构建工具；构建Android版本需要JDK 17或更高版本及Android SDK。

### 发布构建

```bash
# Windows可执行程序和安装程序
npm run desktop

# 已签名的Android APK
npm run android:apk
```

Android发布构建需要配置您自己的发布签名密钥环境变量。推送版本标签（`v*`）后，GitHub Actions会自动执行发布流程。

签名与发布步骤请参阅[发布检查清单](docs/RELEASE.md)（英语）。[视频导出](docs/video-export.md)和[生成语言](docs/generation-language.md)的详细文档目前以韩语提供。

## 项目结构

```text
app/                 Expo Router页面
components/          聊天、剧情播放器与布局界面
constants/           角色及多媒体资源映射
hooks/               BGM、布局与脚本处理
services/            AI请求、应用设置与视频导出
shared/prompts/      聊天和剧情生成的共用提示词
storage/             设置、API密钥及资料库存储
server/              Express API（Web开发的默认调用路径）
src-tauri/           Windows桌面程序
.github/workflows/   Windows与Android自动发布流程
```

## 技术栈

- React Native · Expo · Expo Router · TypeScript
- Tauri · Rust（Windows桌面程序）
- Gemini API
- GitHub Actions（Windows EXE / Android APK发布）

[社区配置](docs/community-setup.md)

</details>

## 声明与权利

MomoStory是**非官方、非营利同人二次创作项目**。《蔚蓝档案》及相关角色、图片、音乐等内容的权利归各自权利人所有。本项目与Nexon或Nexon Games不存在关联。禁止商业使用。
