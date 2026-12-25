import { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Dashboard from './src/Dashboard';
import LogForm from './src/LogForm';
import { getActivities, addActivity, removeActivity } from './src/api';
import { s, Chip } from './src/ui';

export default function App() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState('Dashboard');
  const [error, setError] = useState('');

  const load = () => {
    setError('');
    getActivities().then(setItems).catch(() => setError('Could not load your activities.'));
  };
  useEffect(load, []);

  const add = async (item) => {
    try {
      const saved = await addActivity(item);
      setItems((list) => [saved, ...list].sort((a, b) => b.day.localeCompare(a.day)));
      return true;
    } catch {
      return false;
    }
  };
  const remove = async (id) => {
    try {
      await removeActivity(id);
      setItems((list) => list.filter((a) => a.id !== id));
    } catch {
      setError('Could not delete. Try again.');
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        <ScrollView contentContainerStyle={s.body}>
          <Text style={s.h1}>Fit Tracker</Text>
          <View style={s.row}>
            {['Dashboard', 'Log', 'History'].map((t) => (
              <Chip key={t} title={t} active={t === tab} onPress={() => setTab(t)} />
            ))}
          </View>
          {!!error && <><Text style={s.label}>{error}</Text><Chip title="Reload" onPress={load} /></>}
          {tab === 'Dashboard' && <Dashboard items={items} />}
          {tab === 'Log' && <LogForm onAdd={add} />}
          {tab === 'History' && (items.length === 0
            ? <Text style={s.label}>No activities yet. Add one from the Log tab.</Text>
            : items.map((a) => (
              <View key={a.id} style={s.card}>
                <Text style={s.title}>{a.type}, {a.day}</Text>
                <Text style={s.label}>{a.minutes} min, {a.calories} kcal, {a.steps} steps</Text>
                <View style={s.row}><Chip title="Delete" onPress={() => remove(a.id)} /></View>
              </View>
            )))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
