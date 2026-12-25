import { Pressable, Text, View, StyleSheet } from 'react-native';

export const C = { bg: '#F0F5F4', ink: '#0F3D3E', card: '#fff', accent: '#FF6B4A', soft: '#5F7A7A', line: '#DCE7E5' };
export const METRICS = {
  steps: { label: 'Steps', goal: 8000 },
  minutes: { label: 'Workout minutes', goal: 30 },
  calories: { label: 'Calories burned', goal: 400 },
};

export function Chip({ title, active, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[s.chip, active && { backgroundColor: C.ink }]}>
      <Text style={{ color: active ? '#fff' : C.ink, fontWeight: '600' }}>{title}</Text>
    </Pressable>
  );
}

export function Progress({ label, value, goal }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}: {value} / {goal}</Text>
      <View style={s.track}>
        <View style={[s.fill, { width: `${Math.min(100, (value / goal) * 100)}%` }]} />
      </View>
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  body: { padding: 20, gap: 14, width: '100%', maxWidth: 520, alignSelf: 'center' },
  h1: { fontSize: 28, fontWeight: '800', color: C.ink },
  card: { backgroundColor: C.card, borderRadius: 16, padding: 16, gap: 12 },
  title: { fontSize: 18, fontWeight: '700', color: C.ink },
  label: { color: C.soft },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: C.line },
  track: { height: 12, borderRadius: 6, backgroundColor: C.line, overflow: 'hidden' },
  fill: { height: 12, backgroundColor: C.accent },
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 10, padding: 12, color: C.ink },
  button: { backgroundColor: C.accent, borderRadius: 10, padding: 14, alignItems: 'center' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', height: 150, gap: 6 },
});
