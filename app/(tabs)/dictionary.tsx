import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Languages,
  ListFilter,
  Mic,
  Plus,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react-native';

type LanguageFilter = 'All' | 'Chinese' | 'Japanese' | 'Korean';
type DictionaryEntry = {
  id: string;
  language: Exclude<LanguageFilter, 'All'>;
  headword: string;
  reading: string;
  meaning: string;
  tag: string;
  meta: string;
  tone?: string;
};

const palette = {
  ink: '#142733',
  muted: '#84918F',
  paper: '#FBFAF7',
  teal: '#1B8A80',
  tealDark: '#12665F',
  coral: '#E86F5D',
  line: '#E7E9E4',
};

const entries: DictionaryEntry[] = [
  { id: 'xuexi', language: 'Chinese', headword: '学习', reading: 'xuéxí', meaning: 'to study · to learn', tag: 'HSK 1', meta: 'Common · 2 characters' },
  { id: 'gakkou', language: 'Japanese', headword: '学校', reading: 'がっこう · gakkō', meaning: 'school', tag: 'JLPT N5', meta: 'Common · 2 kanji' },
  { id: 'hakseup', language: 'Korean', headword: '學習', reading: '학습 · hakseup', meaning: 'learning · study', tag: 'Hanja', meta: 'Hanja-first · 2 characters' },
  { id: 'shanghai', language: 'Chinese', headword: '上海', reading: 'Shànghǎi', meaning: 'Shanghai', tag: 'HSK 2', meta: 'Proper noun · 2 characters' },
];

const filters: LanguageFilter[] = ['All', 'Chinese', 'Japanese', 'Korean'];

export default function DictionaryScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<LanguageFilter>('All');
  const [saved, setSaved] = useState<string[]>(['hakseup']);
  const [showHandwriting, setShowHandwriting] = useState(false);

  const visibleEntries = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesFilter = filter === 'All' || entry.language === filter;
      const matchesQuery = !normalized || [entry.headword, entry.reading, entry.meaning, entry.language].join(' ').toLowerCase().includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const toggleSaved = (id: string) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>LOOK UP & DISCOVER</Text>
            <Text style={styles.title}>Dictionary</Text>
          </View>
          <Pressable style={styles.historyButton}><Clock3 size={18} color={palette.ink} /></Pressable>
        </View>

        <View style={styles.searchBox}>
          <Search size={20} color={palette.teal} strokeWidth={2.4} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search a word, reading, or meaning"
            placeholderTextColor="#9AA6A1"
            style={styles.searchInput}
            returnKeyType="search"
          />
          {query ? <Pressable onPress={() => setQuery('')}><X size={18} color={palette.muted} /></Pressable> : null}
          <Pressable onPress={() => setShowHandwriting(!showHandwriting)} style={[styles.searchAction, showHandwriting && styles.searchActionActive]}><Mic size={17} color={showHandwriting ? '#FFFFFF' : palette.teal} /></Pressable>
        </View>

        <View style={styles.quickTools}>
          <Pressable style={styles.quickTool}><Languages size={16} color={palette.teal} /><Text style={styles.quickToolText}>Radicals</Text><ChevronDown size={14} color={palette.muted} /></Pressable>
          <Pressable style={styles.quickTool}><ListFilter size={16} color={palette.teal} /><Text style={styles.quickToolText}>Filter</Text></Pressable>
          <Pressable style={styles.quickTool}><Sparkles size={16} color={palette.teal} /><Text style={styles.quickToolText}>Explore</Text></Pressable>
        </View>

        {showHandwriting ? (
          <View style={styles.handwritingCard}>
            <View style={styles.handwritingHeader}><View><Text style={styles.handwritingTitle}>Handwriting lookup</Text><Text style={styles.handwritingCopy}>Draw an unfamiliar character here.</Text></View><Pressable onPress={() => setShowHandwriting(false)}><X size={18} color={palette.muted} /></Pressable></View>
            <View style={styles.handwritingCanvas}><Text style={styles.handwritingGhost}>写</Text><View style={styles.handwritingCrossVertical} /><View style={styles.handwritingCrossHorizontal} /><Text style={styles.handwritingHint}>Draw inside the guide</Text></View>
            <Pressable style={styles.recognizeButton}><Text style={styles.recognizeText}>Recognize character</Text><ArrowUpRight size={16} color="#FFFFFF" /></Pressable>
          </View>
        ) : null}

        <View style={styles.sectionHeader}>
          <View><Text style={styles.sectionTitle}>{query ? 'Search results' : 'Start with a word'}</Text><Text style={styles.sectionCaption}>{query ? `${visibleEntries.length} matches across CJK` : 'One search, three writing systems'}</Text></View>
          <BookOpen size={20} color={palette.teal} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterList}>
          {filters.map((item) => <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterChipActive]}><Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text></Pressable>)}
        </ScrollView>

        {!query ? (
          <View style={styles.featureCard}>
            <View style={styles.featureTop}><View style={styles.featureBadge}><Text style={styles.featureBadgeText}>KOREAN HANJA-FIRST</Text></View><Languages size={18} color="#BEE4D7" /></View>
            <Text style={styles.featureHeadword}>學習</Text>
            <Text style={styles.featureReading}>학습 · hakseup</Text>
            <Text style={styles.featureMeaning}>learning · study</Text>
            <View style={styles.featureBottom}><Text style={styles.featureNote}>Hanja leads. Hangul guides.</Text><Pressable style={styles.featureArrow}><ArrowUpRight size={17} color={palette.tealDark} /></Pressable></View>
          </View>
        ) : null}

        <View style={styles.resultsList}>
          {visibleEntries.map((entry) => {
            const isSaved = saved.includes(entry.id);
            return (
              <View key={entry.id} style={styles.resultCard}>
                <View style={styles.resultTop}>
                  <View style={styles.languagePill}><View style={[styles.languageDot, entry.language === 'Japanese' && styles.japaneseDot, entry.language === 'Korean' && styles.koreanDot]} /><Text style={styles.languageText}>{entry.language}</Text></View>
                  <Text style={styles.resultMeta}>{entry.meta}</Text>
                </View>
                <View style={styles.wordRow}>
                  <View style={styles.wordCopy}><Text style={styles.headword}>{entry.headword}</Text><View style={styles.readingRow}><Text style={styles.reading}>{entry.reading}</Text><Pressable><Volume2 size={16} color={palette.teal} /></Pressable></View><Text style={styles.meaning}>{entry.meaning}</Text></View>
                  <View style={styles.tag}><Text style={styles.tagText}>{entry.tag}</Text></View>
                </View>
                <View style={styles.resultDivider} />
                <View style={styles.resultActions}><Pressable style={[styles.saveButton, isSaved && styles.saveButtonSaved]} onPress={() => toggleSaved(entry.id)}>{isSaved ? <Check size={16} color={palette.tealDark} strokeWidth={3} /> : <Plus size={17} color={palette.teal} />}<Text style={[styles.saveText, isSaved && styles.saveTextSaved]}>{isSaved ? 'In practice deck' : 'Add to practice deck'}</Text></Pressable><Pressable style={styles.detailButton}><Text style={styles.detailText}>Details</Text><ArrowUpRight size={15} color={palette.muted} /></Pressable></View>
              </View>
            );
          })}
          {!visibleEntries.length ? <View style={styles.emptyState}><Text style={styles.emptyTitle}>No matches yet</Text><Text style={styles.emptyText}>Try a different reading, character, or English meaning.</Text></View> : null}
        </View>

        <View style={styles.recentHeader}><Text style={styles.sectionTitle}>Recently viewed</Text><Text style={styles.seeAll}>See all</Text></View>
        <View style={styles.recentRow}><View style={styles.recentCard}><Text style={styles.recentCharacter}>人</Text><View><Text style={styles.recentReading}>rén</Text><Text style={styles.recentMeaning}>person · people</Text></View></View><View style={styles.recentCard}><Text style={styles.recentCharacter}>食</Text><View><Text style={styles.recentReading}>たべる</Text><Text style={styles.recentMeaning}>to eat</Text></View></View></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.paper },
  page: { paddingHorizontal: 20, paddingBottom: 40 },
  headerRow: { paddingTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: palette.teal, fontSize: 10, fontWeight: '900', letterSpacing: 1.4 },
  title: { color: palette.ink, fontSize: 31, fontWeight: '800', marginTop: 4, letterSpacing: -0.8 },
  historyButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F1ED', alignItems: 'center', justifyContent: 'center' },
  searchBox: { marginTop: 22, height: 56, paddingLeft: 16, paddingRight: 7, borderRadius: 18, borderWidth: 1, borderColor: '#CFE1D9', backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchInput: { flex: 1, color: palette.ink, fontSize: 13, paddingVertical: 0 },
  searchAction: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#EAF5F0', alignItems: 'center', justifyContent: 'center' },
  searchActionActive: { backgroundColor: palette.teal },
  quickTools: { flexDirection: 'row', gap: 8, marginTop: 12 },
  quickTool: { paddingHorizontal: 11, paddingVertical: 8, borderRadius: 12, backgroundColor: '#F0F2EF', flexDirection: 'row', alignItems: 'center', gap: 6 },
  quickToolText: { color: '#61716E', fontSize: 11, fontWeight: '700' },
  handwritingCard: { marginTop: 18, padding: 15, borderRadius: 22, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: palette.line },
  handwritingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  handwritingTitle: { color: palette.ink, fontSize: 16, fontWeight: '800' },
  handwritingCopy: { color: palette.muted, fontSize: 11, marginTop: 4 },
  handwritingCanvas: { marginTop: 13, height: 180, overflow: 'hidden', borderRadius: 16, backgroundColor: '#FFFDF9', alignItems: 'center', justifyContent: 'center' },
  handwritingGhost: { color: '#D6E5DF', fontSize: 120, lineHeight: 140 },
  handwritingCrossVertical: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: '#DCE8E2' },
  handwritingCrossHorizontal: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#DCE8E2' },
  handwritingHint: { position: 'absolute', bottom: 10, color: '#839590', fontSize: 11, backgroundColor: 'rgba(255,255,255,0.82)', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12 },
  recognizeButton: { height: 43, marginTop: 12, borderRadius: 13, backgroundColor: palette.ink, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  recognizeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  sectionHeader: { marginTop: 27, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: palette.ink, fontSize: 18, fontWeight: '800' },
  sectionCaption: { color: palette.muted, fontSize: 12, marginTop: 4 },
  filterList: { gap: 8, paddingTop: 15 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 14, borderWidth: 1, borderColor: palette.line, backgroundColor: '#FFFFFF' },
  filterChipActive: { borderColor: palette.teal, backgroundColor: palette.teal },
  filterText: { color: '#70807B', fontSize: 12, fontWeight: '700' },
  filterTextActive: { color: '#FFFFFF' },
  featureCard: { marginTop: 18, padding: 18, minHeight: 190, borderRadius: 24, overflow: 'hidden', backgroundColor: '#143D45' },
  featureTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  featureBadge: { paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.11)' },
  featureBadgeText: { color: '#BDE4D8', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  featureHeadword: { color: '#FFFFFF', fontSize: 54, lineHeight: 65, marginTop: 13, fontWeight: '500' },
  featureReading: { color: '#BDE4D8', fontSize: 14, fontWeight: '700', marginTop: 1 },
  featureMeaning: { color: '#D9E7E2', fontSize: 12, marginTop: 4 },
  featureBottom: { marginTop: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featureNote: { color: '#8EBDB0', fontSize: 11, fontWeight: '700' },
  featureArrow: { width: 31, height: 31, borderRadius: 16, backgroundColor: '#D3EDE2', alignItems: 'center', justifyContent: 'center' },
  resultsList: { gap: 12, marginTop: 14 },
  resultCard: { padding: 15, borderRadius: 21, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: palette.line },
  resultTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  languagePill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 10, backgroundColor: '#F0F5F2' },
  languageDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#E3A65F' },
  japaneseDot: { backgroundColor: '#DF7B77' },
  koreanDot: { backgroundColor: '#6F9FD1' },
  languageText: { color: '#687873', fontSize: 10, fontWeight: '800' },
  resultMeta: { color: '#A1ACA7', fontSize: 10 },
  wordRow: { marginTop: 13, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  wordCopy: { flex: 1 },
  headword: { color: palette.ink, fontSize: 31, lineHeight: 38, fontWeight: '600' },
  readingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  reading: { color: palette.tealDark, fontSize: 13, fontWeight: '700' },
  meaning: { color: '#71807D', fontSize: 12, marginTop: 7 },
  tag: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, backgroundColor: '#FFF0EA' },
  tagText: { color: '#B76859', fontSize: 9, fontWeight: '900' },
  resultDivider: { height: 1, backgroundColor: '#EFF1EE', marginTop: 14 },
  resultActions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 11 },
  saveButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 5 },
  saveButtonSaved: { backgroundColor: '#EAF5F0', paddingHorizontal: 8, borderRadius: 10 },
  saveText: { color: palette.teal, fontSize: 11, fontWeight: '800' },
  saveTextSaved: { color: palette.tealDark },
  detailButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  detailText: { color: palette.muted, fontSize: 11, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 32 },
  emptyTitle: { color: palette.ink, fontSize: 16, fontWeight: '800' },
  emptyText: { color: palette.muted, fontSize: 12, marginTop: 6, textAlign: 'center' },
  recentHeader: { marginTop: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seeAll: { color: palette.teal, fontSize: 12, fontWeight: '800' },
  recentRow: { flexDirection: 'row', gap: 10, marginTop: 13 },
  recentCard: { flex: 1, padding: 12, borderRadius: 17, backgroundColor: '#F1F2EF', flexDirection: 'row', alignItems: 'center', gap: 10 },
  recentCharacter: { color: palette.tealDark, fontSize: 25 },
  recentReading: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  recentMeaning: { color: palette.muted, fontSize: 10, marginTop: 3 },
});
