const $ = selector => document.querySelector(selector);
const ids = ['hoshino','hina','yuuka','mari','kikyou','koyuki','kei','fubuki'];
const languages = ['ko','en','ja','zh'];
const copy = {
  need:["자유 대화와 새 스토리 생성에는 본인의 Gemini API 키가 필요해요. 키를 발급받아 설정 → AI 및 대화에 저장하세요.","Free-form chat and new stories require your own Gemini API key. Save it in Settings → AI & conversations.","自由な会話と新しい物語の生成には、ご自身のGemini APIキーが必要です。設定 → AIと会話で保存してください。","自由聊天和生成新剧情需要自己的 Gemini API 密钥。请在设置 → AI与对话中保存密钥。"],
  custom:["직접 이야기를 만들려면","Create your own story","自分の物語を作るには","创作自己的故事"],
  demo:["한국어 시연 영상 · 30초","English demo · 30 sec","日本語デモ動画 · 30秒","英语演示视频 · 30 秒"],
  watch:["시연 영상","Demo","デモ動画","演示视频"],
  preview:['기능 소개','Preview','機能紹介','功能介绍'],
  guide:['시작하기','Get started','始め方','开始使用'],
  support:["현재는 블루 아카이브만 지원합니다","Currently supports Blue Archive only","現在はブルーアーカイブのみ対応","目前仅支持《蔚蓝档案》"],
  first:["좋아하는 캐릭터와","Chat with a character,","推しとの会話から","与喜欢的角色聊天"],
  second:["함께 만드는 이야기","play your story","始まる物語","让对话变成故事"],
  intro:["대화 속 작은 약속이 선택지가 있는 이야기로 이어져요.\n다른 서브컬처 게임도 차근차근 추가할 예정이에요.","Turn a promise from your chat into a story with choices. We plan to bring characters from more games to MomoStory.","チャットで交わした約束が、選択肢のある物語に。今後はほかのゲームのキャラクターにも対応する予定です。","把聊天中的约定写成可以自己选择走向的故事。我们计划陆续加入更多二次元游戏的角色。"],
  win:['Windows 다운로드','Windows EXE','Windows 版','Windows 版'],
  apk:['Android 다운로드','Android APK','Android 版','Android 版'],
  key:["API 키 없이 체험하기","Try without an API key","APIキーなしで体験","免 API 密钥体验"],
  names:['호시노 히나 유우카 마리 키쿄 코유키 케이 후부키','Hoshino Hina Yuuka Mari Kikyou Koyuki Kei Fubuki','ホシノ ヒナ ユウカ マリー キキョウ コユキ ケイ フブキ','星野 日奈 优香 玛丽 桔梗 小雪 凯伊 吹雪'],
  lines:[
    ['으헤~ 선생, 오늘은 어디 갈까?','선생님, 오늘은 조금 쉬어도 돼?','선생님, 영수증은 챙기셨죠?','선생님, 잠깐 산책하실래요?','선생, 잠시 시간 좀 내줄래?','니하하! 선생님, 좋은 생각이 났어요!','선생님, 오늘은 뭘 배울까요?','선생님, 도넛 하나 먹을래?'],
    ['Hehe~ Where to today, Sensei?','Can we take a break, Sensei?','You kept the receipts, right?','Care for a walk, Sensei?','Have a minute, Sensei?','Nihaha! I have an idea!','What shall we learn today?','Want a donut, Sensei?'],
    ['うへ〜、先生、今日はどこ行く？','先生、少し休んでもいい？','先生、領収書はありますよね？','先生、お散歩しませんか？','先生、少し時間をくれる？','ニハハ！いいこと思いつきました！','先生、今日は何を学びますか？','先生、ドーナツ食べる？'],
    ['诶嘿～老师，今天去哪儿？','老师，今天能稍微休息一下吗？','老师，收据都留着吧？','老师，要一起散步吗？','老师，有空吗？','啊哈哈！我有个好主意！','老师，今天学什么呢？','老师，来个甜甜圈吗？']
  ],
  story:['채팅 한 줄이 한 편의 이야기로','See what happens after the chat','会話の続きは、物語の中で','聊完之后，故事才刚开始'],
  chat:['모모톡','MomoTalk','モモトーク','MomoTalk'],
  event:['인연 스토리','Relationship story','絆ストーリー','羁绊剧情'],
  captions:[
    ['학생과 메시지를 한 번 주고받으면 언제든 인연 스토리를 시작할 수 있어요.','배경과 음악이 흐르는 장면에서 선생님의 대답을 고르세요. 같은 방에서 다음 이야기도 이어갈 수 있어요.'],
    ['Exchange a message with a student to unlock story generation.','Choose your reply as Sensei. Keep chatting in the same room to continue the story.'],
    ['生徒とメッセージを1往復すると絆ストーリーを作れます。','先生の返事を選びましょう。同じルームで次のエピソードも作れます。'],
    ['和学生聊一个来回，就可以生成羁绊剧情。','选择老师的回答。回到同一个聊天室，还能继续下一集。']
  ],
  install:['앱 다운로드','Download the app','アプリを入手','下载应用'],
  one:['Windows에서는 EXE를 실행하고 Android에서는 APK를 설치하세요.','Run the EXE on Windows or install the APK on Android.','Windows では EXE を実行し、Android では APK をインストールします。','在 Windows 运行 EXE，或在 Android 安装 APK。'],
  api:['Gemini API 키 발급 ↗','Get a Gemini API key ↗','API キーを取得 ↗','获取 API 密钥 ↗'],
  two:["첫 실행 시 사용 방법 첫 페이지에서 ‘API 키 없이 체험하기’를 누르세요. 설정 → 안내 → 사용 방법에서도 다시 열 수 있어요.","Select “Try without an API key” on the first tutorial page. Find it again under Settings → Help → How to use.","「使い方」の最初のページで「APIキーなしで体験」を選びます。設定 → ガイド → 使い方からも開けます。","在使用方法第一页点击「免 API 密钥体验」。也可通过设置 → 帮助 → 使用方法再次打开。"],
  hello:["호시노와 바다로","Join Hoshino at the beach","ホシノと海へ","和星野去海边"],
  three:["호시노와 바다에 가기로 약속하고 답장을 골라 보세요. 파도를 세거나 조개껍데기를 찾는 두 가지 인연 스토리를 즐길 수 있어요.","Make plans with Hoshino and pick a reply. Count waves or hunt for seashells in two different beach stories.","ホシノと海へ行く約束をして、返事を選びましょう。波を数える話と貝殻を探す話の2つの絆ストーリーを楽しめます。","和星野约好去海边，再选择回复。数海浪或捡贝壳，两种选择对应两段不同的羁绊剧情。"],
  questions:['자주 묻는 질문','Frequently asked questions','よくある質問','常见问题'],
  faq:[
    [["체험에 API 키가 필요한가요?","첫 실행 시 사용 방법 첫 페이지에서 ‘API 키 없이 체험하기’를 누르세요. 설정 → 안내 → 사용 방법에서도 다시 열 수 있어요. 체험은 미리 준비된 대본으로 진행되며, 체험 내용을 저장하거나 Gemini에 전송하지 않습니다."],['무료로 사용할 수 있나요?','앱은 무료입니다. Gemini Helium 무료 한도를 이용하려면 결제가 연결되지 않은 프로젝트의 API 키를 사용하세요. 유료 프로젝트에는 요금이 발생할 수 있어요.'],['어떤 언어를 지원하나요?','한국어, 영어, 일본어, 중국어 간체를 지원해요. 언어를 바꾸면 새 대화와 스토리부터 적용돼요.'],['대화와 이미지는 어디에 저장되나요?','기기에 저장되며, 답변과 스토리 생성에 필요한 대화 내용은 Gemini에 전송돼요. 첨부 이미지는 후속 대화에서도 전송될 수 있어요. 이미지가 전송된 방의 스토리는 아카이브에 공개할 수 없어요.'],['내 이야기를 영상으로 저장할 수 있나요?','라이브러리에서 대본을 편집하고 가로 또는 세로 MP4로 내보낼 수 있어요. 영상에서는 선택지가 자동으로 진행돼요.']],
    [["Does the demo need an API key?","Select “Try without an API key” on the first tutorial page. Find it again under Settings → Help → How to use. The demo uses scripted dialogue. It does not save the conversation or send it to Gemini."],['Is it free?','The app is free. Use a key from a project without billing for the Gemini Helium free tier. Usage limits apply. Paid projects may incur charges.'],['Which languages are available?','Korean, English, Japanese and Simplified Chinese. Changes apply to new messages and stories.'],['Where do my chats and images go?','Chats are stored on your device. Relevant content goes to Gemini for generation, including previous images in follow-up chats. Rooms with sent images cannot publish stories to the archive.'],['Can I save a video?','Edit your script in the library and export portrait or landscape MP4 videos. Choices advance automatically.']],
    [["体験にAPIキーは必要ですか？","「使い方」の最初のページで「APIキーなしで体験」を選びます。設定 → ガイド → 使い方からも開けます。 体験版では用意された台本を使用します。体験内容は保存されず、Geminiにも送信されません。"],['無料で使えますか？','アプリは無料です。Gemini Helium の無料枠には上限があります。課金が有効なプロジェクトのキーでは料金が発生する場合があります。'],['対応言語は？','韓国語、英語、日本語、簡体字中国語です。変更は新しい会話とストーリーに適用されます。'],['会話や画像の保存先は？','端末に保存され、生成に必要な内容は Gemini に送信されます。過去の添付画像が再送される場合があります。画像を送ったルームの物語はアーカイブに公開できません。'],['動画にできますか？','ライブラリで台本を編集し、縦・横の MP4 に書き出せます。選択肢は自動で進みます。']],
    [["体验模式需要 API 密钥吗？","在使用方法第一页点击「免 API 密钥体验」。也可通过设置 → 帮助 → 使用方法再次打开。 体验模式使用预设剧本，不会保存体验内容，也不会将其发送至 Gemini。"],['可以免费使用吗？','应用免费。Gemini Helium 的免费用量有限。使用已启用结算的项目密钥可能产生费用。'],['支持哪些语言？','支持韩语、英语、日语和简体中文。切换后仅影响新生成的聊天与故事。'],['聊天和图片保存在哪里？','保存在本机。生成所需内容会发送至 Gemini，之前的图片也可能再次发送。有图片发送记录的聊天室无法公开发布故事。'],['可以导出视频吗？','可以在故事库编辑剧本并导出横屏或竖屏 MP4 视频。视频中的选项会自动推进。']]
  ],
  legal:['MomoStory는 비공식 비영리 팬 프로젝트입니다. 넥슨 및 넥슨게임즈와 관련이 없으며, 원작과 관련 에셋의 권리는 각 권리자에게 있습니다.','An unofficial, non-commercial fan project. Unaffiliated with Nexon or Nexon Games. All original assets belong to their respective owners.','MomoStoryは非公式・非営利ファンプロジェクトです。Nexon・Nexon Games とは関係ありません。原作の権利は各権利者に帰属します。','MomoStory 是非官方非营利同人项目，与 Nexon 及 Nexon Games 无关。原作及相关素材归各权利人所有。']
};
let lang = 0, student = 0, tab = 0;
const students = ids.map((id,i)=>{
  const button = document.createElement('button');
  button.innerHTML = '<img alt="" src="media/'+id+'.png"><span></span>';
  button.onclick = ()=>showStudent(i);
  $('.picker').append(button);
  return button;
});
function showStudent(i){
  student=i;
  const names=copy.names[lang].split(' ');
  students.forEach((b,j)=>{
    b.lastChild.textContent=names[j];
    b.setAttribute('aria-pressed',String(i===j));
  });
  $('#student').src='media/'+ids[i]+'.webp';
  $('#student').alt=$('#speaker').textContent=names[i];
  $('#line').textContent=copy.lines[lang][i];
}
const tabs=[...document.querySelectorAll('.tabs button')];
function preview(i){
  tab=i;
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  $('figure img').src=$('figure a').href='media/'+(i?'bond-event':'character-chat')+'.webp';
  $('figure img').alt=tabs[i].textContent;
  $('figcaption').textContent=copy.captions[lang][i];
}
tabs.forEach((b,i)=>b.onclick=()=>preview(i));
function localize(code){
  lang=Math.max(0,languages.indexOf(code));
  document.documentElement.lang=lang===3?'zh-Hans':languages[lang];
  $('select').value=languages[lang];
  document.title='MomoStory — '+copy.first[lang]+' '+copy.second[lang];
  document.querySelectorAll('[data-t]').forEach(node=>node.innerText=copy[node.dataset.t][lang]);
  $('#answers').replaceChildren(...copy.faq[lang].map(([q,a])=>{
    const d=document.createElement('details');
    d.innerHTML='<summary></summary><p></p>';
    d.firstChild.textContent=q;
    d.lastChild.textContent=a;
    return d;
  }));
  const video = $('#demo video');
  const demoLang = lang === 3 ? 'en' : languages[lang];
  const path = 'media/demo/' + demoLang;
  video.setAttribute('aria-label',copy.demo[lang]);
  if (video.lang !== demoLang) {
    video.pause();
    video.lang = demoLang;
    video.poster = path + '.jpg';
    video.src = path + '.mp4';
    $('.mp4').href = video.src;
    $('.mp4').download = 'MomoStory-' + demoLang.toUpperCase() + '.mp4';
  }
  showStudent(student);
  preview(tab);
}
const url=new URL(location.href);
localize(url.searchParams.get('lang')||'ko');
$('select').onchange=e=>{
  localize(e.target.value);
  const current=new URL(location.href);
  current.searchParams.set('lang',e.target.value);
  history.replaceState(null,'',current);
};
