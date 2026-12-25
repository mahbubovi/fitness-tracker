import { useState } from 'react';
import { View, Text } from 'react-native';
import { s, C, METRICS, Chip, Progress } from './ui';
import { dayKey, total } from './date';

export default function Dashboard({ items }) {
  const [metric, setMetric] = useState('steps');
  const days = [6, 5, 4, 3, 2, 1, 0].map((n) => dayKey(n));
  const values = days.map((d) => total(items, d, metric));
  const max = Math.max(METRICS[metric].goal, ...values);

  return (
    <>
      <View style={s.card}>
        <Text style={s.title}>Today</Text>
        {Object.entries(METRICS).map(([k, m]) => (
          <Progress key={k} label={m.label} goal={m.goal} value={total(items, dayKey(), k)} />
        ))}
      </View>
      <View style={s.card}>
        <Text style={s.title}>Last 7 days</Text>
        <View style={s.row}>
          {Object.keys(METRICS).map((k) => (
            <Chip key={k} title={k} active={k === metric} onPress={() => setMetric(k)} />
          ))}
        </View>
        <View style={s.chart}>
          {values.map((v, i) => (
            <View key={days[i]} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
              <Text style={[s.label, { fontSize: 10 }]}>{v}</Text>
              <View style={{ width: '100%', height: (v / max) * 110, backgroundColor: C.accent, borderRadius: 4 }} />
              <Text style={[s.label, { fontSize: 10 }]}>{days[i].slice(8)}</Text>
            </View>
          ))}
        </View>
        <Text style={s.label}>Weekly total: {values.reduce((a, b) => a + b, 0)}</Text>
      </View>
    </>
  );
}
