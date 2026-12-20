<h1 align="center">MomoStory</h1>

<p align="center"><a href="README.md">한국어</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-CN.md">简体中文</a></p>

<h3 align="center">좋아하는 캐릭터와 나눈 대화가 한 편의 이야기가 된다면?</h3>

MomoStory는 서브컬처 게임 캐릭터와 대화하고 그다음 이야기를 직접 플레이하는 비공식 팬 프로젝트입니다. AI가 대화 속 약속이나 고민을 바탕으로 선택지와 연출이 있는 에피소드를 만듭니다.

> **현재는 블루 아카이브만 지원합니다.** 학생 8명과 모모톡을 나누고 선생님의 시점에서 인연 스토리를 즐길 수 있습니다. 앞으로 다른 서브컬처 게임으로 지원 범위를 넓힐 예정입니다.
>
> **API 키 없이 체험하기 · v1.5.4+** · 튜토리얼에서 호시노와 두 가지 인연 스토리를 즐겨 보세요.

<p align="center">
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.exe"><img alt="Windows · EXE" src="https://img.shields.io/badge/Windows%20·%20EXE-1769AA?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest/download/MomoStory.apk"><img alt="Android · APK" src="https://img.shields.io/badge/Android%20·%20APK-16765D?style=for-the-badge"></a>
  <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/verystrongdeveloper/momoStory?style=for-the-badge&label=Release"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=ko">모모스토리 홈페이지</a> · <a href="https://github.com/verystrongdeveloper/momoStory/releases/latest">전체 다운로드 및 변경 기록</a></p>

<p align="center">
  <a href="https://verystrongdeveloper.github.io/momoStory/?lang=ko#demo"><img src="website/media/demo/ko-preview.jpg" alt="한국어 시연 영상 · 30초" width="740"></a>
</p>

<p align="center"><a href="https://verystrongdeveloper.github.io/momoStory/?lang=ko#demo"><strong>▶ 한국어 시연 영상 · 30초</strong></a> · <a href="https://verystrongdeveloper.github.io/momoStory/media/demo/ko.mp4">MP4</a></p>

<details>
<summary>앱 화면 자세히 보기</summary>

| 학생과 모모톡으로 대화하기 | 이어지는 인연 스토리 플레이하기 |
| :---: | :---: |
| [![학생과 모모톡으로 대화하기](docs/screenshots/character-chat.png)](docs/screenshots/character-chat.png) | [![이어지는 인연 스토리 플레이하기](docs/screenshots/bond-event.png)](docs/screenshots/bond-event.png) |

</details>

## API 키 없이 체험하기

1. Windows에서는 위의 EXE를 실행하거나 릴리즈에서 설치 파일을 받으세요. Android에서는 APK를 설치하세요.
2. 첫 실행 시 사용 방법 첫 페이지에서 **API 키 없이 체험하기**를 누르세요. 다시 열려면 **설정 → 안내 → 사용 방법**으로 이동하세요.
3. 호시노와 바다에 가기로 약속하고 답장을 골라 보세요. 파도를 세거나 조개껍데기를 찾는 두 가지 인연 스토리를 즐길 수 있어요.

체험은 미리 준비된 대본으로 진행되며, 체험 내용을 저장하거나 Gemini에 전송하지 않습니다.

### 자유 대화와 새 스토리 생성

1. [Google AI Studio](https://aistudio.google.com/apikey)에서 본인의 Gemini API 키를 발급받아 앱의 **설정 → AI 및 대화**에 붙여넣고 저장하세요.
2. 학생을 고르고 한 번 이상 대화를 주고받으세요. 예를 들어 호시노에게 “다음 휴일에 수족관 갈까?”라고 물어보세요. 답장이 오면 **인연 스토리**를 눌러 둘의 약속이 어떤 사건으로 이어지는지 확인하세요.

> 대화와 스토리 생성에 Gemini Helium을 사용합니다. 무료로 이용하려면 결제가 연결되지 않은 프로젝트의 키를 사용하세요. 무료 사용량에는 한도가 있습니다.
>
> Android 설치 시 출처를 알 수 없는 앱 설치 허용이 필요할 수 있습니다. Windows 파일은 코드 서명 전까지 SmartScreen 경고가 표시될 수 있습니다.

## 블루 아카이브 · 대화할 수 있는 학생 8명

<table align="center">
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d638_c2dc_b178.png" alt="호시노" width="76"><br><b>호시노</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d788_b098.png" alt="히나" width="76"><br><b>히나</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_b9c8_b9ac.png" alt="마리" width="76"><br><b>마리</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d6c4_bd80_d0a4.png" alt="후부키" width="76"><br><b>후부키</b></td></tr>
<tr><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf00_c774.png" alt="케이" width="76"><br><b>케이</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_cf54_c720_d0a4.png" alt="코유키" width="76"><br><b>코유키</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_c720_c6b0_ce74.png" alt="유우카" width="76"><br><b>유우카</b></td><td align="center" width="25%"><img src="android/app/src/main/res/drawable-nodpi/notification_avatar_d0a4_cfc4.png" alt="키쿄" width="76"><br><b>키쿄</b></td></tr>
</table>

한국어·영어·일본어·중국어 간체를 지원합니다. 언어 변경은 새로 생성하는 대화와 스토리부터 적용됩니다.

## 한 편을 끝내고 나면

- 같은 방에서 대화를 이어 가면 이전 사건을 반영한 다음 에피소드를 만들 수 있습니다.
- 라이브러리에서 대본을 수정하고 배경·표정·음악·효과음을 바꿔 장면을 다시 재생해 보세요.
- 채팅과 스토리를 가로형(16:9) 또는 세로형(9:16) MP4로 저장할 수 있습니다. 영상에서는 선택지가 자동으로 진행됩니다.

> 이미지를 첨부하면 이후 대화에도 해당 이미지가 Gemini로 전송될 수 있습니다. 이미지를 보낸 적이 있는 방의 스토리는 아카이브에 공개할 수 없습니다.

재밌게 플레이했다면 GitHub에서 **Star ⭐**로 응원해 주세요. [다음에 만나고 싶은 게임과 캐릭터를 알려 주세요](https://github.com/verystrongdeveloper/momoStory/issues).

<details>
<summary><strong>개발자용 · 소스 실행, 빌드 및 프로젝트 구조</strong></summary>

## 시작하기

### 요구 사항

- Node.js 22.x (22.13.0 이상, 릴리스 CI 기준)
- npm
- Gemini API 키는 자유 대화와 새 스토리 생성에만 필요합니다.

### 설치 및 실행

```bash
git clone https://github.com/verystrongdeveloper/momoStory.git
cd momoStory
npm ci
npm ci --prefix server
npm run web
```

브라우저·Android 에뮬레이터·Expo Go 중 원하는 환경에서 실행할 수 있습니다.

Expo Go에서는 일부 기능을 확인할 수 있지만, Android 네이티브 영상 저장은 개발 빌드 또는 배포 APK가 필요합니다. Windows 빌드에는 Rust와 Windows C++ 빌드 도구, Android 빌드에는 JDK 17 이상과 Android SDK가 필요합니다.

### 배포용 빌드

```bash
# Windows 실행 파일과 설치 파일
npm run desktop

# Android 서명 APK
npm run android:apk
```

Android 릴리스 빌드는 개인 릴리스 키 환경 변수가 필요합니다. GitHub Releases 배포는 태그(`v*`) 푸시 시 GitHub Actions가 자동으로 처리합니다.

서명 및 배포 절차는 [릴리스 안내](docs/RELEASE.md), 영상 추출은 [영상 추출 문서](docs/video-export.md), 생성 언어 동작은 [생성 언어 문서](docs/generation-language.md)를 참고하세요.

## 프로젝트 구조

```text
app/                 Expo Router 화면
components/          채팅 · 이벤트 플레이어 · 레이아웃 UI
constants/           캐릭터와 멀티미디어 에셋 매핑
hooks/               BGM · 레이아웃 · 이벤트 스크립트 처리
services/            AI 호출 · 앱 설정 · 영상 추출
shared/prompts/      채팅 · 스토리 생성 공통 프롬프트
storage/             설정 · API 키 · 라이브러리 저장
server/              Express API (웹 개발용 기본 경로)
src-tauri/           Windows 데스크톱 패키지
.github/workflows/   Windows·Android 릴리스 자동화
```

## 기술 스택

- React Native · Expo · Expo Router · TypeScript
- Tauri · Rust (Windows 데스크톱 패키지)
- Gemini API
- GitHub Actions (Windows EXE / Android APK 릴리스)

[커뮤니티 연결](docs/community-setup.md)

</details>

## 안내 및 권리

MomoStory는 **비공식·비영리 2차 창작 팬 프로젝트**입니다. 블루 아카이브 및 관련 캐릭터·이미지·음악 등의 권리는 각 권리자에게 있으며, 본 프로젝트는 넥슨 또는 넥슨게임즈와 관련이 없습니다. 상업적 이용을 금합니다.
