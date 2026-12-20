<h1 align="center">MomoStory</h1>

<p align="center"><a href="README.md">한국어</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-CN.md">简体中文</a></p>

<h3 align="center">推しとの会話が、あなただけの物語になったら？</h3>

MomoStoryは、ゲームのキャラクターとチャットし、その続きをプレイできる非公式ファンプロジェクトです。会話の中の約束や悩みをもとに、AIが選択肢や演出のあるエピソードを作ります。

> **現在はブルーアーカイブのみ対応。** モモトークで8人の生徒と会話し、先生の視点で絆ストーリーを楽しめます。今後はほかのゲームにも対応する予定です。
>
> **APIキーなしで体験 · v1.5.4+** · チュートリアルでホシノとの2つの絆ストーリーを楽しめます。

<p align="center">
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.exe"><img alt="Windows · EXE" src="https://img.shields.io/badge/Windows%20·%20EXE-1769AA?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.apk"><img alt="Android · APK" src="https://img.shields.io/badge/Android%20·%20APK-16765D?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/verystrongdeveloper/momoStory?style=for-the-badge&label=Release"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=ja">紹介サイト</a> · <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest">ダウンロード一覧・更新履歴</a></p>

<p align="center">
  <a href="https://verystrongdeveloper.github.io/momoStory/?lang=ja#demo"><img src="website/media/demo/ja-preview.jpg" alt="日本語デモ動画 · 30秒" width="740"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=ja#demo"><strong>▶ 日本語デモ動画 · 30秒</strong></a> · <a href="https://verystrongdeveloper.github.io/momoStory/media/demo/ja.mp4">MP4</a></p>

<details>
<summary>アプリ画面を見る</summary>

| モモトークで生徒と会話 | 会話の続きが絆ストーリーに |
| :---: | :---: |
| [![モモトークで生徒と会話](docs/screenshots/character-chat.png)](docs/screenshots/character-chat.png) | [![会話の続きが絆ストーリーに](docs/screenshots/bond-event.png)](docs/screenshots/bond-event.png) |

</details>

## APIキーなしで体験

1. Windowsでは上のEXEを実行するか、リリース一覧からインストーラーを入手します。AndroidではAPKをインストールします。
2. 初回起動時に「使い方」の最初のページで **「APIキーなしで体験」** を選びます。**設定 → ガイド → 使い方** からも開けます。
3. ホシノと海へ行く約束をして、返事を選びましょう。波を数える話と貝殻を探す話の2つの絆ストーリーを楽しめます。

体験版では用意された台本を使用します。体験内容は保存されず、Geminiにも送信されません。

### 自由な会話と新しい物語の生成

1. [Google AI Studio](https://aistudio.google.com/apikey)で自分のGemini APIキーを取得し、アプリの**設定 → AIと会話**に貼り付けて保存します。
2. 生徒を選んで、メッセージを1往復以上やり取りします。例えばホシノに「次の休み、水族館に行かない？」と聞いてみましょう。返信が届いたら**絆ストーリー**を始めて、約束の続きを楽しめます。

> 会話とストーリーの生成にはGemini Heliumを使用します。無料で利用するには、課金を設定していないプロジェクトのキーを使ってください。無料枠には上限があります。
>
> Androidでは、この提供元からのアプリのインストール許可が必要になる場合があります。未署名のWindowsビルドでは、SmartScreenの警告が表示される場合があります。

## ブルーアーカイブ · 会話できる8人の生徒

<table align="center">
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d638_c2dc_b178.png" alt="ホシノ" width="76"><br><b>ホシノ</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d788_b098.png" alt="ヒナ" width="76"><br><b>ヒナ</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_b9c8_b9ac.png" alt="マリー" width="76"><br><b>マリー</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d6c4_bd80_d0a4.png" alt="フブキ" width="76"><br><b>フブキ</b></td></tr>
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf00_c774.png" alt="ケイ" width="76"><br><b>ケイ</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf54_c720_d0a4.png" alt="コユキ" width="76"><br><b>コユキ</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_c720_c6b0_ce74.png" alt="ユウカ" width="76"><br><b>ユウカ</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d0a4_cfc4.png" alt="キキョウ" width="76"><br><b>キキョウ</b></td></tr>
</table>

韓国語・英語・日本語・簡体字中国語に対応。言語の変更は新しく生成する会話とストーリーに反映されます。

## エピソードを読み終えたら

- 同じルームで会話を続けると、これまでの出来事を踏まえた次のエピソードを生成できます。
- ライブラリで台本を編集し、背景・表情・BGM・効果音を変えて再生できます。
- チャットとストーリーを横長（16:9）または縦長（9:16）のMP4動画として保存できます。動画では選択肢が自動で進みます。

> 添付した画像は、その後の会話でもGeminiに送信されることがあります。一度でも画像を送ったルームのストーリーはアーカイブに公開できません。

楽しんでいただけたら、GitHubの **Star ⭐** で応援してください。[次に遊びたい作品や会いたいキャラクターを教えてください](https://github.com/verystrongdeveloper/momoStory/issues)。

<details>
<summary><strong>開発者向け · ソースからの起動、ビルド、構成</strong></summary>

## はじめに

### 必要なもの

- Node.js 22.x（22.13.0以上。リリースCIと同じメジャーバージョン）
- npm
- Gemini APIキーは自由な会話と新しい物語の生成にのみ必要です。

### インストールと起動

```bash
git clone https://github.com/verystrongdeveloper/momoStory.git
cd momoStory
npm ci
npm ci --prefix server
npm run web
```

ブラウザー、Androidエミュレーター、Expo Goから実行環境を選べます。

Expo Goでは一部の機能を確認できますが、Androidのネイティブ動画保存には開発ビルドまたは配布APKが必要です。WindowsビルドにはRustとWindows C++ビルドツール、AndroidビルドにはJDK 17以上とAndroid SDKが必要です。

### 配布用ビルド

```bash
# Windows実行ファイルとインストーラー
npm run desktop

# 署名付きAndroid APK
npm run android:apk
```

Androidのリリースビルドには、ご自身のリリース署名キーに関する環境変数が必要です。バージョンタグ（`v*`）をプッシュすると、GitHub Actionsがリリース処理を実行します。

署名・配布の手順は[リリースチェックリスト](docs/RELEASE.md)（英語）をご覧ください。[動画書き出し](docs/video-export.md)と[生成言語](docs/generation-language.md)の詳しい説明は、現在韓国語で提供しています。

## プロジェクト構成

```text
app/                 Expo Routerの画面
components/          チャット・ストーリープレイヤー・レイアウトUI
constants/           キャラクターとマルチメディア素材の対応表
hooks/               BGM・レイアウト・台本処理
services/            AI通信・アプリ設定・動画書き出し
shared/prompts/      チャットとストーリー生成の共通プロンプト
storage/             設定・APIキー・ライブラリの保存
server/              Express API（Web開発時の既定経路）
src-tauri/           Windowsデスクトップパッケージ
.github/workflows/   Windows・Androidリリースの自動化
```

## 使用技術

- React Native · Expo · Expo Router · TypeScript
- Tauri · Rust（Windowsデスクトップパッケージ）
- Gemini API
- GitHub Actions（Windows EXE / Android APKのリリース）

[コミュニティの設定](docs/community-setup.md)

</details>

## 注意事項・権利について

MomoStoryは、**非公式・非営利の二次創作ファンプロジェクト**です。『ブルーアーカイブ』および関連するキャラクター・画像・音楽などの権利は、それぞれの権利者に帰属します。本プロジェクトは、ネクソンおよびネクソンゲームズとは関係ありません。商用利用を禁止します。
