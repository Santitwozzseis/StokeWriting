import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Switch, Text, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Eye,
  Flame,
  Grid2X2,
  Headphones,
  Info,
  Lightbulb,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Timer,
  Volume2,
} from 'lucide-react-native';
import { CanvasPad } from '@/components/CanvasPad';

type ModeId = 'guided' | 'encode' | 'dictation' | 'sandbox';
type ScriptId = 'zh' | 'ja' | 'ko';

const palette = {
  ink: '#142733',
  muted: '#84918F',
  paper: '#FBFAF7',
  mint: '#EAF5F0',
  teal: '#1B8A80',
  tealDark: '#12665F',
  coral: '#E86F5D',
  line: '#E7E9E4',
};

const modes: Array<{ id: ModeId; label: string; detail: string; icon: typeof PenLine }> = [
  { id: 'guided', label: 'Guided', detail: 'Trace & learn', icon: PenLine },
  { id: 'encode', label: 'Encode', detail: 'Recall & write', icon: Lightbulb },
  { id: 'dictation', label: 'Listen', detail: 'Audio dictation', icon: Headphones },
  { id: 'sandbox', label: 'Sandbox', detail: 'Free practice', icon: Grid2X2 },
];

const scripts: Array<{ id: ScriptId; label: string; sublabel: string }> = [
  { id: 'zh', label: '中文', sublabel: 'Simplified' },
  { id: 'ja', label: '日本語', sublabel: 'Japanese' },
  { id: 'ko', label: '한국어', sublabel: 'Hanja' },
];

const modeContent: Record<ModeId, { eyebrow: string; title: string; copy: string; action: string }> = {
  guided: {
    eyebrow: 'CURRENT LESSON',
    title: 'Learn the shape of 学',
    copy: 'Trace each stroke in order and build a confident first memory.',
    action: 'Start guided practice',
  },
  encode: {
    eyebrow: 'ACTIVE RECALL',
    title: 'Write from meaning',
    copy: 'Turn the reading and definition into 学习 without seeing the answer.',
    action: 'Begin recall challenge',
  },
  dictation: {
    eyebrow: 'LISTEN & WRITE',
    title: 'Catch the sound',
    copy: 'Listen for the word, then write what you hear from memory.',
    action: 'Play pronunciation',
  },
  sandbox: {
    eyebrow: 'OPEN CANVAS',
    title: 'Make space to explore',
    copy: 'Experiment with radicals, forms, and characters without grading.',
    action: 'Open scratchpad',
  },
};

export default function PracticeScreen() {
  const [mode, setMode] = useState<ModeId>('guided');
  const [script, setScript] = useState<ScriptId>('zh');
  const [showGuide, setShowGuide] = useState(true);
  const [showStrokeNumbers, setShowStrokeNumbers] = useState(true);
  const [audioOn, setAudioOn] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const content = modeContent[mode];
  const isSandbox = mode === 'sandbox';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.brand}>KAIRO</Text>
            <Text style={styles.brandCaption}>CJK writing studio</Text>
          </View>
          <Pressable style={styles.streakPill}>
            <Flame size={16} color={palette.coral} fill={palette.coral} />
            <Text style={styles.streakText}>7 day streak</Text>
          </Pressable>
        </View>

        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.greetingName}>Ready for a small win?</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>M</Text></View>
        </View>

        <LinearGradient colors={['#113B43', '#1C6864']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.progressCard}>
          <View style={styles.progressOrbOne} />
          <View style={styles.progressOrbTwo} />
          <View style={styles.progressTopLine}>
            <View>
              <Text style={styles.progressEyebrow}>TODAY'S PRACTICE</Text>
              <Text style={styles.progressTitle}>A little every day.</Text>
            </View>
            <View style={styles.progressIcon}><Sparkles size={18} color="#CFEDE2" /></View>
          </View>
          <View style={styles.progressBottomLine}>
            <View style={styles.progressTrack}><View style={styles.progressFill} /></View>
            <Text style={styles.progressPercent}>42%</Text>
          </View>
          <Text style={styles.progressCaption}>12 of 28 minutes complete</Text>
        </LinearGradient>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Choose a practice</Text>
            <Text style={styles.sectionCaption}>Keep your momentum going</Text>
          </View>
          <Pressable style={styles.settingsButton}><Settings2 size={18} color={palette.ink} /></Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.modeList}>
          {modes.map((item) => {
            const Icon = item.icon;
            const selected = item.id === mode;
            return (
              <Pressable key={item.id} onPress={() => setMode(item.id)} style={[styles.modeCard, selected && styles.modeCardSelected]}>
                <View style={[styles.modeIcon, selected && styles.modeIconSelected]}><Icon size={18} color={selected ? '#FFFFFF' : palette.teal} strokeWidth={2.2} /></View>
                <Text style={[styles.modeLabel, selected && styles.modeLabelSelected]}>{item.label}</Text>
                <Text style={[styles.modeDetail, selected && styles.modeDetailSelected]}>{item.detail}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.scriptSection}>
          <Text style={styles.overline}>PRACTICE LANGUAGE</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scriptList}>
            {scripts.map((item) => {
              const selected = item.id === script;
              return (
                <Pressable key={item.id} onPress={() => setScript(item.id)} style={[styles.scriptChip, selected && styles.scriptChipSelected]}>
                  <Text style={[styles.scriptLabel, selected && styles.scriptLabelSelected]}>{item.label}</Text>
                  <Text style={[styles.scriptSublabel, selected && styles.scriptSublabelSelected]}>{item.sublabel}</Text>
                  {selected ? <Check size={14} color={palette.teal} strokeWidth={3} /> : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.lessonCard}>
          <View style={styles.lessonHeader}>
            <View style={styles.lessonBadge}><Text style={styles.lessonBadgeText}>{content.eyebrow}</Text></View>
            <Text style={styles.lessonMeta}>Lesson 03 · 4 min</Text>
          </View>
          <Text style={styles.lessonTitle}>{content.title}</Text>
          <Text style={styles.lessonCopy}>{content.copy}</Text>
          {mode === 'encode' ? (
            <View style={styles.promptBox}>
              <Text style={styles.promptReading}>xuéxí</Text>
              <Text style={styles.promptMeaning}>to study · to learn</Text>
              <View style={styles.promptHint}><Lightbulb size={14} color={palette.coral} /><Text style={styles.promptHintText}>Two characters</Text></View>
            </View>
          ) : mode === 'dictation' ? (
            <View style={styles.audioPrompt}>
              <Pressable onPress={() => setIsPlaying(!isPlaying)} style={styles.playButton}>{isPlaying ? <Pause size={20} color="#FFFFFF" fill="#FFFFFF" /> : <Play size={20} color="#FFFFFF" fill="#FFFFFF" />}</Pressable>
              <View style={styles.audioPromptCopy}><Text style={styles.audioPromptTitle}>Listen for 学习</Text><Text style={styles.audioPromptSub}>Mandarin · normal speed</Text></View>
              <Timer size={18} color={palette.teal} />
            </View>
          ) : null}
          <View style={styles.lessonActionRow}>
            <Pressable style={styles.primaryAction}><Text style={styles.primaryActionText}>{content.action}</Text><ArrowRight size={17} color="#FFFFFF" /></Pressable>
            <Pressable style={styles.infoButton}><Info size={18} color={palette.muted} /></Pressable>
          </View>
        </View>

        <View style={styles.canvasSectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>{isSandbox ? 'Scratchpad' : 'Your canvas'}</Text>
            <Text style={styles.sectionCaption}>{isSandbox ? 'No grading, just explore' : 'Stroke order is your superpower'}</Text>
          </View>
          <View style={styles.livePill}><View style={styles.liveDot} /><Text style={styles.liveText}>LIVE</Text></View>
        </View>

        <View style={styles.slotRow}>
          {['学', '习'].map((character, index) => (
            <Pressable key={character} style={[styles.slot, index === Math.min(strokeCount, 1) && styles.slotActive]}>
              <Text style={styles.slotNumber}>{index + 1}</Text>
              <Text style={styles.slotCharacter}>{index === 0 && strokeCount > 1 ? character : index === 1 && strokeCount > 3 ? character : ''}</Text>
              {index === 0 && strokeCount > 1 ? <Check size={14} color={palette.teal} /> : null}
            </Pressable>
          ))}
          <Text style={styles.slotHint}>2 slots</Text>
        </View>

        <CanvasPad
          ghostCharacter={script === 'ko' ? '學' : script === 'ja' ? '学' : '学'}
          showGhost={showGuide && !isSandbox}
          activeStep={strokeCount + 1}
          totalStrokes={8}
          onStrokeComplete={() => setStrokeCount((count) => Math.min(count + 1, 8))}
        />

        <View style={styles.controlsCard}>
          <View style={styles.controlRow}>
            <View style={styles.controlLabel}><Eye size={17} color={palette.teal} /><Text style={styles.controlText}>Guide outline</Text></View>
            <Switch value={showGuide} onValueChange={setShowGuide} trackColor={{ false: '#D5DDDA', true: '#A7D7C9' }} thumbColor={showGuide ? palette.teal : '#FFFFFF'} />
          </View>
          <View style={styles.controlDivider} />
          <View style={styles.controlRow}>
            <View style={styles.controlLabel}><Grid2X2 size={17} color={palette.teal} /><Text style={styles.controlText}>Stroke numbers</Text></View>
            <Switch value={showStrokeNumbers} onValueChange={setShowStrokeNumbers} trackColor={{ false: '#D5DDDA', true: '#A7D7C9' }} thumbColor={showStrokeNumbers ? palette.teal : '#FFFFFF'} />
          </View>
          <View style={styles.controlDivider} />
          <View style={styles.controlRow}>
            <View style={styles.controlLabel}><Volume2 size={17} color={palette.teal} /><Text style={styles.controlText}>Stroke audio</Text></View>
            <Switch value={audioOn} onValueChange={setAudioOn} trackColor={{ false: '#D5DDDA', true: '#A7D7C9' }} thumbColor={audioOn ? palette.teal : '#FFFFFF'} />
          </View>
        </View>

        <View style={styles.snapshotCard}>
          <View style={styles.snapshotIcon}><BookOpen size={18} color={palette.teal} /></View>
          <View style={styles.snapshotCopy}><Text style={styles.snapshotTitle}>Your practice snapshot</Text><Text style={styles.snapshotText}>Keep going to unlock your first review card.</Text></View>
          <ChevronRight size={18} color="#A7B3AF" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.paper },
  page: { paddingHorizontal: 20, paddingBottom: 36 },
  topBar: { paddingTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: palette.ink, fontSize: 20, fontWeight: '900', letterSpacing: 3.4 },
  brandCaption: { color: palette.muted, fontSize: 10, marginTop: 1, letterSpacing: 0.7 },
  streakPill: { flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: '#FFF1EC', paddingHorizontal: 11, paddingVertical: 8, borderRadius: 18 },
  streakText: { color: '#A75649', fontSize: 12, fontWeight: '800' },
  greetingRow: { marginTop: 25, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  greeting: { color: palette.muted, fontSize: 14, fontWeight: '600' },
  greetingName: { color: palette.ink, fontSize: 23, fontWeight: '800', marginTop: 4, letterSpacing: -0.4 },
  avatar: { height: 44, width: 44, borderRadius: 22, backgroundColor: '#DDEDE5', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  avatarText: { color: palette.tealDark, fontSize: 17, fontWeight: '900' },
  progressCard: { marginTop: 22, padding: 19, minHeight: 142, borderRadius: 24, overflow: 'hidden' },
  progressOrbOne: { position: 'absolute', width: 170, height: 170, borderRadius: 90, right: -76, top: -70, backgroundColor: 'rgba(255,255,255,0.07)' },
  progressOrbTwo: { position: 'absolute', width: 110, height: 110, borderRadius: 60, right: 55, bottom: -76, backgroundColor: 'rgba(255,255,255,0.05)' },
  progressTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  progressEyebrow: { color: '#A9D4C7', fontSize: 10, fontWeight: '900', letterSpacing: 1.4 },
  progressTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginTop: 5 },
  progressIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  progressBottomLine: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 25 },
  progressTrack: { flex: 1, height: 7, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' },
  progressFill: { width: '42%', height: '100%', borderRadius: 10, backgroundColor: '#F4C8A8' },
  progressPercent: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  progressCaption: { color: '#B9DCD1', fontSize: 11, marginTop: 8 },
  sectionHeader: { marginTop: 28, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: palette.ink, fontSize: 18, fontWeight: '800' },
  sectionCaption: { color: palette.muted, fontSize: 12, marginTop: 4 },
  settingsButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#F0F1ED', alignItems: 'center', justifyContent: 'center' },
  modeList: { gap: 10, paddingTop: 16, paddingBottom: 4 },
  modeCard: { width: 104, minHeight: 108, padding: 12, borderRadius: 18, backgroundColor: '#F1F2EF', borderWidth: 1, borderColor: '#F1F2EF' },
  modeCardSelected: { backgroundColor: palette.teal, borderColor: palette.teal },
  modeIcon: { width: 31, height: 31, borderRadius: 11, backgroundColor: '#DCEEE7', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  modeIconSelected: { backgroundColor: 'rgba(255,255,255,0.17)' },
  modeLabel: { color: palette.ink, fontSize: 14, fontWeight: '800' },
  modeLabelSelected: { color: '#FFFFFF' },
  modeDetail: { color: palette.muted, fontSize: 10, marginTop: 4, lineHeight: 14 },
  modeDetailSelected: { color: '#B8DED2' },
  scriptSection: { marginTop: 26 },
  overline: { color: palette.muted, fontSize: 10, fontWeight: '900', letterSpacing: 1.3 },
  scriptList: { gap: 8, paddingTop: 12 },
  scriptChip: { minWidth: 102, paddingHorizontal: 12, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 14, borderWidth: 1, borderColor: palette.line, backgroundColor: '#FFFFFF' },
  scriptChipSelected: { borderColor: '#B7DDD0', backgroundColor: palette.mint },
  scriptLabel: { color: palette.ink, fontSize: 14, fontWeight: '800' },
  scriptLabelSelected: { color: palette.tealDark },
  scriptSublabel: { color: palette.muted, fontSize: 10, flexShrink: 1 },
  scriptSublabelSelected: { color: '#5B8D80' },
  lessonCard: { marginTop: 23, padding: 18, backgroundColor: '#FFFFFF', borderRadius: 24, borderWidth: 1, borderColor: palette.line },
  lessonHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lessonBadge: { backgroundColor: '#FFF0EA', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8 },
  lessonBadgeText: { color: '#B65C4F', fontSize: 9, fontWeight: '900', letterSpacing: 0.9 },
  lessonMeta: { color: palette.muted, fontSize: 11, fontWeight: '600' },
  lessonTitle: { color: palette.ink, fontSize: 23, lineHeight: 28, fontWeight: '800', marginTop: 17, letterSpacing: -0.4 },
  lessonCopy: { color: '#687976', fontSize: 13, lineHeight: 20, marginTop: 7 },
  promptBox: { marginTop: 16, padding: 14, borderRadius: 16, backgroundColor: '#F2F7F3' },
  promptReading: { color: palette.tealDark, fontSize: 25, fontWeight: '800' },
  promptMeaning: { color: '#73857F', fontSize: 12, marginTop: 3 },
  promptHint: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 11 },
  promptHintText: { color: '#A56D5C', fontSize: 11, fontWeight: '700' },
  audioPrompt: { marginTop: 16, padding: 11, borderRadius: 16, backgroundColor: '#F2F7F3', flexDirection: 'row', alignItems: 'center', gap: 11 },
  playButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.teal },
  audioPromptCopy: { flex: 1 },
  audioPromptTitle: { color: palette.ink, fontSize: 13, fontWeight: '800' },
  audioPromptSub: { color: palette.muted, fontSize: 11, marginTop: 3 },
  lessonActionRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 18 },
  primaryAction: { flex: 1, height: 46, borderRadius: 14, backgroundColor: palette.ink, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 9 },
  primaryActionText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  infoButton: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#F1F2EF', alignItems: 'center', justifyContent: 'center' },
  canvasSectionHeader: { marginTop: 29, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 12, backgroundColor: '#EAF5F0' },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.teal },
  liveText: { color: palette.tealDark, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  slotRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 15, marginBottom: 13 },
  slot: { width: 55, height: 55, borderRadius: 15, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: palette.line, alignItems: 'center', justifyContent: 'center' },
  slotActive: { borderWidth: 2, borderColor: palette.teal, backgroundColor: '#F1FAF6' },
  slotNumber: { position: 'absolute', top: 5, left: 8, color: '#A9B6B0', fontSize: 9, fontWeight: '800' },
  slotCharacter: { color: palette.tealDark, fontSize: 23, fontWeight: '700' },
  slotHint: { color: palette.muted, fontSize: 11, marginLeft: 2 },
  controlsCard: { marginTop: 14, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: palette.line },
  controlRow: { minHeight: 53, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  controlLabel: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  controlText: { color: palette.ink, fontSize: 13, fontWeight: '700' },
  controlDivider: { height: 1, backgroundColor: '#EFF0EC' },
  snapshotCard: { marginTop: 15, marginBottom: 7, padding: 14, borderRadius: 18, backgroundColor: '#EFF6F2', flexDirection: 'row', alignItems: 'center', gap: 11 },
  snapshotIcon: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#D8EDE4', alignItems: 'center', justifyContent: 'center' },
  snapshotCopy: { flex: 1 },
  snapshotTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  snapshotText: { color: '#78908A', fontSize: 11, marginTop: 3 },
});
