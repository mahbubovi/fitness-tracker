import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { s, C, Chip } from './ui';
import { dayKey } from './date';

const TYPES = ['Walk', 'Run', 'Cycling', 'Gym', 'Yoga'];
const EMPTY = { minutes: '', calories: '', steps: '' };

export default function LogForm({ onAdd }) {
  const [type, setType] = useState('Walk');
  const [ago, setAgo] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const numbers = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, Number(v || 0)]));
    const values = Object.values(numbers);
    if (!values.every((n) => Number.isInteger(n) && n >= 0 && n <= 100000) || !values.some((n) => n > 0)) {
      return setMessage('Enter whole numbers up to 100000, with at least one above 0.');
    }
    setBusy(true);
    const ok = await onAdd({ type, day: dayKey(ago), ...numbers });
    setBusy(false);
    if (ok) setForm(EMPTY);
    setMessage(ok ? 'Activity saved.' : 'Could not save. Check your connection and try again.');
  };

  return (
    <View style={s.card}>
      <Text style={s.title}>Log activity</Text>
      <View style={s.row}>
        {TYPES.map((t) => <Chip key={t} title={t} active={t === type} onPress={() => setType(t)} />)}
      </View>
      <View style={s.row}>
        <Chip title="Today" active={ago === 0} onPress={() => setAgo(0)} />
        <Chip title="Yesterday" active={ago === 1} onPress={() => setAgo(1)} />
      </View>
      {Object.keys(EMPTY).map((k) => (
        <TextInput key={k} style={s.input} placeholder={k} placeholderTextColor={C.soft}
          keyboardType="number-pad" value={form[k]} onChangeText={(v) => setForm({ ...form, [k]: v })} />
      ))}
      <Pressable accessibilityRole="button" style={s.button} disabled={busy} onPress={submit}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>{busy ? 'Saving…' : 'Save activity'}</Text>
      </Pressable>
      {!!message && <Text style={s.label}>{message}</Text>}
    </View>
  );
}
