import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>RealEstateCRM Mobile</Text>
      <Text style={styles.subtitle}>
        Open-source real estate CRM with WhatsApp support
      </Text>
      <View style={styles.row}>
        <Button title="Search Properties" onPress={() => {}} />
        <Button title="My Leads (CRM)" onPress={() => {}} />
      </View>
      <View style={styles.row}>
        <Button title="WhatsApp Chat" onPress={() => {}} />
        <Button title="Schedule Visit" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 32,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
});