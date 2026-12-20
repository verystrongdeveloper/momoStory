import type { AppLanguage } from '@/storage/types';

export type DemoPath = 'waves' | 'shells';
type Episode = {
  reply: string;
  response: string;
  title: string;
  question: string;
  options: [string, string];
  action: string;
  ending: string;
};
type DemoContent = {
  launch: string;
  label: string;
  hint: string;
  start: string;
  invite: string;
  greeting: string;
  choose: string;
  play: string;
  replay: string;
  finish: string;
  next: string;
  setup: string;
  episodes: Record<DemoPath, Episode>;
};

export const demos: Record<AppLanguage, DemoContent> = {
  ko: {
    start: '호시노에게 첫 메시지를 보내 보세요',
    launch: 'API 키 없이 체험하기', label: '체험 모드',
    hint: '준비된 답장을 골라 호시노와 대화해 보세요. 체험 내용은 저장하거나 AI에 보내지 않아요.',
    invite: '바다 보러 갈래?', greeting: '으헤~ 수영은 귀찮은데…',
    choose: '어떻게 답할까요?', play: '인연 스토리 보기', replay: '다른 답장도 해보기',
    finish: '체험을 마쳤어요', next: '내 말로 대화하고 새로운 스토리를 만들려면 본인의 Gemini API 키를 설정하세요.', setup: 'Gemini API 키 설정',
    episodes: {
      waves: { reply: '그럼 파도나 같이 셀까?', response: '오, 그건 누워서도 되겠네~', title: '파도를 세는 법',
        question: '선생, 몇 개까지 세면 돼?', options: ['열까지만 세자.', '잠들 때까지?'], action: '하나… 둘… 세엣……', ending: '으헤~ 선생. 넷부터는 내일 세면 안 될까?' },
      shells: { reply: '조개껍데기 찾으러 가자.', response: '좋아~ 바다 소리가 나는 걸로 찾자고.', title: '주머니 속 바다',
        question: '선생, 이거 귀에 대 봐. 무슨 소리 들려?', options: ['파도 소리!', '누가 하품하는데?'], action: '후아암… 어라, 들켰나?', ending: '이건 선생 거야. 야근하다가 바다가 그리워지면 꺼내 봐~' },
    },
  },
  en: {
    start: 'Send Hoshino a message',
    launch: 'Try without an API key', label: 'Demo',
    hint: 'Pick a scripted reply to chat with Hoshino. This demo is never saved or sent to AI.',
    invite: 'Want to go to the beach?', greeting: 'Swimming? Sounds like work…',
    choose: 'Choose your reply', play: 'Play relationship story', replay: 'Try another reply',
    finish: 'Demo complete', next: 'Add your own Gemini API key to chat freely and generate new stories.', setup: 'Set up Gemini API key',
    episodes: {
      waves: { reply: 'Let’s count the waves.', response: 'I can do that lying down!', title: 'Counting Waves',
        question: 'Sensei, how many waves are we counting?', options: ['Let’s count to ten.', 'Until we fall asleep?'], action: 'One… two… three…', ending: 'Hey, Sensei… Can we save number four for tomorrow?' },
      shells: { reply: 'Let’s look for seashells.', response: 'Ooh, let’s find one that sounds like the ocean!', title: 'A Pocketful of Ocean',
        question: 'Hold this up to your ear, Sensei. What do you hear?', options: ['Waves!', 'Is someone yawning?'], action: 'Yaaawn… Oops. Was that me?', ending: 'Keep it, Sensei. Next time you’re working late and miss the sea, give it a listen.' },
    },
  },
  ja: {
    start: 'ホシノにメッセージを送ってみよう',
    launch: 'APIキーなしで体験', label: '体験モード',
    hint: '用意された返事を選んでホシノと話してみましょう。体験内容は保存されず、AIにも送信されません。',
    invite: '海、見に行かない？', greeting: 'うへ～、泳ぐのは面倒だなぁ…',
    choose: 'どう返事する？', play: '絆ストーリーを見る', replay: '別の返事を試す',
    finish: '体験はここまでです', next: '自由に会話して新しい物語を作るには、ご自身のGemini APIキーを設定してください。', setup: 'Gemini APIキーを設定',
    episodes: {
      waves: { reply: 'じゃあ、波を数えようか。', response: 'それなら寝ながらできるね～', title: '波の数え方',
        question: '先生、いくつまで数えるの？', options: ['十まで数えよう。', '眠くなるまで？'], action: 'いーち、にーい、さぁん……', ending: 'うへ～、先生。四からは明日でもいい？' },
      shells: { reply: '貝殻を探しに行こう。', response: '海の音がするやつを探そうか～', title: 'ポケットの中の海',
        question: '先生、これ、耳に当ててみて。何が聞こえる？', options: ['波の音！', '誰かのあくび？'], action: 'ふわぁ…あれ、バレた？', ending: 'これは先生にあげる。残業中に海が恋しくなったら聞いてね～' },
    },
  },
  zh: {
    start: '给星野发一条消息吧',
    launch: '免 API 密钥体验', label: '体验模式',
    hint: '选择预设回复，和星野聊聊天。体验内容不会保存，也不会发送给 AI。',
    invite: '想去看海吗？', greeting: '诶嘿～游泳好麻烦啊……',
    choose: '要怎么回复？', play: '查看羁绊剧情', replay: '试试其他回复',
    finish: '体验结束', next: '设置自己的 Gemini API 密钥后，就可以自由聊天并生成新故事。', setup: '设置 Gemini API 密钥',
    episodes: {
      waves: { reply: '那就一起数海浪吧。', response: '哦，躺着也能数呢～', title: '数海浪的方法',
        question: '老师，要数到几呀？', options: ['数到十吧。', '数到睡着？'], action: '一……二……三……', ending: '诶嘿～老师，第四个能不能留到明天再数？' },
      shells: { reply: '去捡贝壳吧。', response: '好呀～找一个能听见海浪声的吧。', title: '口袋里的海',
        question: '老师，把它贴在耳朵上。听见什么了？', options: ['海浪声！', '有人在打哈欠？'], action: '哈啊……哎呀，被发现了？', ending: '这个送给老师。加班时想看海了，就拿出来听听吧～' },
    },
  },
};

export function demoScript(language: AppLanguage, name: string, path: DemoPath) {
  const episode = demos[language].episodes[path];
  return [
    'title : ' + episode.title,
    name + ' : ' + episode.question + ' [bg : BG_BeachFrontSide.jpg, emotion : hoshino_smile.png, music : Aira.mp3]',
    'selection : (1)"' + episode.options[0] + '" (2)"' + episode.options[1] + '"',
    name + ' : ' + episode.action + ' [emotion : hoshino_yawn.png]',
    name + ' : ' + episode.ending + ' [emotion : hoshino_closed_eye_smile.png]',
    'endEvent',
  ].join('\n');
}
