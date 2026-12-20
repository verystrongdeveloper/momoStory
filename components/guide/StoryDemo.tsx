import React, { useRef, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CharacterAvatar from '@/components/CharacterAvatar';
import EventPlayer from '@/components/event/EventPlayer';
import { displayCharacterName } from '@/constants/characters';
import { useI18n } from '@/i18n';
import { demos, demoScript, type DemoPath } from './demoContent';

type Stage = 'invite' | 'reply' | 'ready' | 'story' | 'finished';

export default function StoryDemo({ onClose, onSetup }: { onClose: () => void; onSetup: () => void }) {
  const { language, t } = useI18n();
  const copy = demos[language];
  const name = displayCharacterName('호시노', language);
  const [stage, setStage] = useState<Stage>('invite');
  const [path, setPath] = useState<DemoPath>('waves');
  const episode = copy.episodes[path];
  const scroll = useRef<ScrollView>(null);
  const safe = useSafeAreaInsets();
  const playing = stage === 'story';
  const back = () => playing ? setStage('ready') : onClose();
  const button = (label: string, action: () => void, primary = false) => (
    <TouchableOpacity accessibilityRole="button" onPress={action} style={[s.button, primary && s.primary]}>
      <Text style={[s.action, primary && s.white]}>{label}</Text>
    </TouchableOpacity>
  );
  const pair = (sent: string, reply: string) => (
    <>
      <Text style={[s.bubble, s.sent]}>{sent}</Text>
      <View style={s.row}>
        <CharacterAvatar characterName="호시노" style={s.avatar} />
        <View style={s.received}>
          <Text style={s.name}>{name}</Text>
          <Text style={[s.bubble, s.reply]}>{reply}</Text>
        </View>
      </View>
    </>
  );

  return (
    <Modal visible animationType="fade" onRequestClose={back} supportedOrientations={['portrait','landscape']}>
      <View style={{ flex: 1, paddingTop: safe.top, paddingBottom: safe.bottom, paddingLeft: safe.left, paddingRight: safe.right, backgroundColor: playing ? '#000' : '#f6f8fb' }}>
        {playing ? (
          <EventPlayer script={demoScript(language, name, path)} onExit={done => setStage(done ? 'finished' : 'ready')} />
        ) : (
          <View style={s.panel}>
            <View style={s.header}>
              <Text style={s.title}>{name} · {copy.label}</Text>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel={t('close')} style={s.close} onPress={onClose}>
                <Ionicons name="close" size={26} color="#35465b" />
              </TouchableOpacity>
            </View>
            <ScrollView ref={scroll} contentContainerStyle={s.body} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}>
              <Text style={s.hint}>{copy.hint}</Text>
              {stage !== 'invite' && pair(copy.invite, copy.greeting)}
              {(stage === 'ready' || stage === 'finished') && pair(episode.reply, episode.response)}
              <View style={s.actions}>
                {stage === 'invite' && <CharacterAvatar characterName="호시노" style={s.portrait} />}
                {stage === 'invite' && <Text style={s.prompt}>{copy.start}</Text>}
                {stage === 'reply' && <Text style={s.prompt}>{copy.choose}</Text>}
                {stage === 'invite' && button(copy.invite, () => setStage('reply'), true)}
                {stage === 'reply' && (['waves','shells'] as const).map(id => (
                  <React.Fragment key={id}>{button(copy.episodes[id].reply, () => { setPath(id); setStage('ready'); })}</React.Fragment>
                ))}
                {stage === 'ready' && button(copy.play, () => setStage('story'), true)}
                {stage === 'finished' && <>
                  <Text style={s.prompt}>{copy.finish}</Text>
                  <Text style={s.hint}>{copy.next}</Text>
                  {button(copy.setup, onSetup, true)}
                </>}
                {(stage === 'ready' || stage === 'finished') && button(copy.replay, () => setStage('reply'))}
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  panel: { flex: 1, alignSelf: 'center', width: '100%', maxWidth: 680, backgroundColor: 'white' },
  header: { flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 6, paddingVertical: 5, backgroundColor: '#ffedf2' },
  title: { flex: 1, fontSize: 18, fontWeight: '700', color: '#243044' },
  close: { width: 46, height: 46, justifyContent: 'center', alignItems: 'center' },
  body: { padding: 20, gap: 16, flexGrow: 1 },
  hint: { color: '#576579', fontSize: 15, textAlign: 'center', lineHeight: 22 },
  row: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  received: { flexShrink: 1, gap: 5 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ffedf2' },
  portrait: { width: 108, height: 108, borderRadius: 54, backgroundColor: '#ffedf2', alignSelf: 'center', marginBottom: 12 },
  name: { color: '#35465b', fontWeight: '600' },
  bubble: { paddingHorizontal: 15, paddingVertical: 11, borderRadius: 16, fontSize: 16, lineHeight: 23 },
  sent: { alignSelf: 'flex-end', backgroundColor: '#dcf8c6', borderTopRightRadius: 3, maxWidth: '85%' },
  reply: { backgroundColor: '#44546a', color: '#fff', borderTopLeftRadius: 3 },
  actions: { marginVertical: 'auto', paddingVertical: 16, gap: 12 },
  button: { borderRadius: 14, backgroundColor: '#fff0f4', padding: 15 },
  primary: { backgroundColor: '#bc3a64' },
  action: { color: '#963253', textAlign: 'center', fontSize: 16, fontWeight: '700' },
  white: { color: '#fff' },
  prompt: { color: '#33445b', fontSize: 17, fontWeight: '700', textAlign: 'center' },
});
