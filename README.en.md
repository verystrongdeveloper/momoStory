<h1 align="center">MomoStory</h1>

<p align="center"><a href="README.md">한국어</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-CN.md">简体中文</a></p>

<h3 align="center">What if your chat with a favorite character became a playable story?</h3>

MomoStory is an unofficial fan project for fans of anime-style games. Chat with a character and let AI turn a promise or a running joke into a scene with music, expressions and dialogue choices.

> **Currently supports Blue Archive only.** Chat with eight students in MomoTalk and play their relationship stories as Sensei. We plan to add support for more games over time.
>
> **Try without an API key · v1.5.4+** · Play two scripted stories with Hoshino in the tutorial.

<p align="center">
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.exe"><img alt="Windows · EXE" src="https://img.shields.io/badge/Windows%20·%20EXE-1769AA?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.apk"><img alt="Android · APK" src="https://img.shields.io/badge/Android%20·%20APK-16765D?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/verystrongdeveloper/momoStory?style=for-the-badge&label=Release"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=en">Visit the website</a> · <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest">All downloads and release notes</a></p>

<p align="center">
  <a href="https://verystrongdeveloper.github.io/momoStory/?lang=en#demo"><img src="website/media/demo/en-preview.jpg" alt="English demo · 30 sec" width="740"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=en#demo"><strong>▶ English demo · 30 sec</strong></a> · <a href="https://verystrongdeveloper.github.io/momoStory/media/demo/en.mp4">MP4</a></p>

<details>
<summary>View app screenshots</summary>

| Chat with a student in MomoTalk | Play the relationship story that follows |
| :---: | :---: |
| [![Chat with a student in MomoTalk](docs/screenshots/character-chat.png)](docs/screenshots/character-chat.png) | [![Play the relationship story that follows](docs/screenshots/bond-event.png)](docs/screenshots/bond-event.png) |

</details>

## Try without an API key

1. On Windows, run the EXE above or get the installer from Releases. On Android, install the APK.
2. On the first page of the tutorial, select **Try without an API key**. Reopen it anytime under **Settings → Help → How to use**.
3. Make plans with Hoshino and pick a reply. Count waves or hunt for seashells in two different beach stories.

The demo uses scripted dialogue. It does not save the conversation or send it to Gemini.

### Chat freely and generate new stories

1. Open [Google AI Studio](https://aistudio.google.com/apikey) → Create your own Gemini API key, then paste it into **Settings → AI & conversations** and save it.
2. Pick a student and exchange at least one message. Try asking Hoshino, “Want to go to the aquarium on our next day off?” After she replies, start a **relationship story** to see where the plan takes you.

> Chat and story generation use Gemini Helium. For free access, use a key from a project without billing. Free usage limits apply.
>
> Android may require permission to install apps from this source. Unsigned Windows builds may trigger a SmartScreen warning.

## Blue Archive · Meet the eight students

<table align="center">
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d638_c2dc_b178.png" alt="Hoshino" width="76"><br><b>Hoshino</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d788_b098.png" alt="Hina" width="76"><br><b>Hina</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_b9c8_b9ac.png" alt="Mari" width="76"><br><b>Mari</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d6c4_bd80_d0a4.png" alt="Fubuki" width="76"><br><b>Fubuki</b></td></tr>
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf00_c774.png" alt="Kei" width="76"><br><b>Kei</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf54_c720_d0a4.png" alt="Koyuki" width="76"><br><b>Koyuki</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_c720_c6b0_ce74.png" alt="Yuuka" width="76"><br><b>Yuuka</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d0a4_cfc4.png" alt="Kikyou" width="76"><br><b>Kikyou</b></td></tr>
</table>

Switch between Korean, English, Japanese and Simplified Chinese. The change applies to newly generated dialogue and stories.

## After the first episode

- Keep chatting in the same room to generate another episode that builds on earlier events.
- Edit the script in your library, change the background, expressions, music or sound effects, then replay the scene.
- Export chats and stories as landscape (16:9) or portrait (9:16) MP4 videos. Choices advance automatically in videos.

> Attached images may be sent to Gemini again in follow-up messages. Stories from rooms where you have sent images cannot be published to the community archive.

Enjoyed your story? Give MomoStory a **Star ⭐** or [tell us which game and character you’d like to see next](https://github.com/verystrongdeveloper/momoStory/issues).

<details>
<summary><strong>For developers · Run from source, build and explore the code</strong></summary>

## Getting started

### Requirements

- Node.js 22.x, version 22.13.0 or later in that release line (matching release CI)
- npm
- A personal Gemini API key is only needed for free-form chat and new story generation.

### Install and run

```bash
git clone https://github.com/verystrongdeveloper/momoStory.git
cd momoStory
npm ci
npm ci --prefix server
npm run web
```

Choose a browser, Android emulator, or Expo Go to try the app.

Expo Go can preview some features, but native Android video saving requires a development build or the released APK. Windows builds require Rust and Windows C++ build tools. Android builds require JDK 17 or later and the Android SDK.

### Release builds

```bash
# Windows executable and installer
npm run desktop

# Signed Android APK
npm run android:apk
```

Android release builds require the environment variables for your private release signing key. Pushing a version tag (`v*`) triggers the GitHub Actions release workflow.

See the [release checklist](docs/RELEASE.md) for signing and publishing. Additional documentation: [video export](docs/video-export.md) and [generation language](docs/generation-language.md) (these two guides are currently in Korean).

## Project structure

```text
app/                 Expo Router screens
components/          Chat, story player, and layout UI
constants/           Character and multimedia asset mappings
hooks/               BGM, layout, and script processing
services/            AI requests, app settings, and video export
shared/prompts/      Shared chat and story generation prompts
storage/             Settings, API keys, and saved library content
server/              Express API (default route for web development)
src-tauri/           Windows desktop package
.github/workflows/   Windows and Android release automation
```

## Tech stack

- React Native · Expo · Expo Router · TypeScript
- Tauri · Rust (Windows desktop package)
- Gemini API
- GitHub Actions (Windows EXE / Android APK releases)

[Community setup](docs/community-setup.md)

</details>

## Disclaimer and rights

MomoStory is an **unofficial, non-commercial fan project**. Blue Archive and its characters, images, music, and other related materials belong to their respective rights holders. This project is not affiliated with Nexon or Nexon Games. Commercial use is prohibited.
