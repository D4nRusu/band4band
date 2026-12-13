import { Button, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

type UsernameFormProps = {
  username: string;
  error: string | null;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: () => Promise<void>;
};

export function UsernameForm({ username, error, disabled, onChange, onSubmit }: UsernameFormProps) {
  const theme = useTheme();

  function submit() {
    if (!disabled) void onSubmit();
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
      <View style={styles.heading}>
        <ThemedText type="smallBold">Complete your profile</ThemedText>
        <ThemedText themeColor="textSecondary">Choose a unique username so friends can find you.</ThemedText>
      </View>
      <TextInput
        accessibilityLabel="Username"
        value={username}
        onChangeText={onChange}
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={30}
        editable={!disabled}
        placeholder="Username"
        placeholderTextColor={theme.textSecondary}
        style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected, backgroundColor: theme.background }]}
        onSubmitEditing={submit}
      />
      <ThemedText type="small" themeColor="textSecondary">3–30 letters, numbers, or underscores. Saved in lowercase.</ThemedText>
      {error && <ThemedText accessibilityRole="alert" style={{ color: theme.error }}>{error}</ThemedText>}
      <Button title="Save username" disabled={disabled} onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', borderRadius: 20, padding: 18, gap: 14 },
  heading: { gap: 4 },
  input: { width: '100%', borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, fontSize: 16 },
});
