import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ThemedText>Your debt summary is available in the Android development app.</ThemedText>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', padding: 24 } });
