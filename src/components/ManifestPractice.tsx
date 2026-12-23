import { Check } from 'lucide-react-native';
import { LayoutAnimation, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { GrowthDay, MANIFEST_STEPS, manifestCount } from '../growth';
import { useGrowth } from '../growthStore';
import { Theme } from '../theme';
import { Appear, PressScale } from './Motion';

// Manifest in Action as a daily practice: one small action per step to tick,
// and a line to write under each, saved in the day's growth data.

export function ManifestPractice({ theme, date }: { theme: Theme; date: string }) {
  const { getDay, updateDay } = useGrowth();
  const day: GrowthDay = getDay(date);
  const checked = day.manifest ?? {};
  const total = manifestCount(day);

  const toggle = (key: string) => {
    if (Platform.OS !== 'web') LayoutAnimation.configureNext(LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'));
    updateDay(date, { manifest: { ...checked, [key]: !checked[key] } });
  };

  return (
    <View>
      <View style={styles.head}>
        <View style={[styles.track, { backgroundColor: theme.empty }]}>
          <View
            style={[styles.fill, { width: `${(total / MANIFEST_STEPS.length) * 100}%`, backgroundColor: theme.accent }]}
          />
        </View>
        <Text style={[styles.total, { color: total === MANIFEST_STEPS.length ? theme.accent : theme.muted }]}>
          {total} / {MANIFEST_STEPS.length}
        </Text>
      </View>
      {MANIFEST_STEPS.map((s, i) => {
        const on = !!checked[s.key];
        return (
          <View key={s.key} style={[styles.step, i > 0 && { borderTopColor: theme.border, borderTopWidth: 1 }]}>
            <PressScale onPress={() => toggle(s.key)} style={styles.item}>
              <View
                style={[styles.box, { borderColor: theme.accent, backgroundColor: on ? theme.accent : 'transparent' }]}
              >
                {on ? (
                  <Appear>
                    <Check size={15} color="#fff" strokeWidth={3} />
                  </Appear>
                ) : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.stepName, { color: on ? theme.accent : theme.muted }]}>
                  第 {i + 1} 步 · {s.step}
                </Text>
                <Text style={[styles.label, { color: on ? theme.muted : theme.text }]}>{s.practice}</Text>
              </View>
            </PressScale>
            <TextInput
              style={[styles.input, { backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }]}
              value={day.notes[s.key] ?? ''}
              onChangeText={(v) => updateDay(date, { notes: { ...day.notes, [s.key]: v } })}
              placeholder={s.prompt}
              placeholderTextColor={theme.muted}
              multiline
              textAlignVertical="top"
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  total: { fontSize: 13, fontWeight: '700', fontVariant: ['tabular-nums'] },
  step: { paddingVertical: 10 },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingBottom: 8 },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepName: { fontSize: 12, fontWeight: '700', marginBottom: 1 },
  label: { fontSize: 15, lineHeight: 22 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, fontSize: 15, lineHeight: 22, minHeight: 44, marginLeft: 32 },
});
