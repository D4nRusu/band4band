import { useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable,
  ScrollView, StyleSheet, TextInput, View,
} from 'react-native';

import { ErrorMessage } from '@/components/error-message';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { GroupInput } from '@/lib/groups-api';

type CreateGroupModalProps = {
  creating: boolean;
  error: string | null;
  onCreate: (input: GroupInput) => Promise<boolean>;
  onClose: () => void;
};

export function CreateGroupModal({ creating, error, onCreate, onClose }: CreateGroupModalProps) {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputStyle = [
    styles.input,
    { color: theme.text, borderColor: theme.backgroundSelected, backgroundColor: theme.backgroundElement },
  ];
  const nameLength = Array.from(name).length;
  const descriptionLength = Array.from(description).length;
  const displayedError = validationError ?? error;

  async function submit() {
    const input = { name: name.trim(), description: description.trim() };

    if (Array.from(input.name).length < 1 || Array.from(input.name).length > 100) {
      setValidationError('Enter a group name of 1–100 characters.');
      return;
    }

    if (Array.from(input.description).length > 1000) {
      setValidationError('Keep the description within 1,000 characters.');
      return;
    }

    setValidationError(null);

    if (await onCreate(input)) onClose();
  }

  function close() {
    if (!creating) onClose();
  }

  return (
    <Modal transparent animationType="fade" onRequestClose={close}>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[styles.dialog, { backgroundColor: theme.modalBackground }]} accessibilityViewIsModal>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <View style={styles.header}>
              <View style={[styles.headerIcon, { backgroundColor: theme.chartBar }]}>
                <ThemedText style={styles.headerPlus}>+</ThemedText>
              </View>
              <View style={styles.headerCopy}>
                <ThemedText type="subtitle" accessibilityRole="header">Create a group</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Bring people together and keep shared expenses organized.
                </ThemedText>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close create group"
                disabled={creating}
                onPress={close}
                hitSlop={8}
                style={({ pressed }) => [
                  styles.closeButton,
                  { backgroundColor: theme.backgroundElement },
                  pressed && styles.pressed,
                ]}>
                <ThemedText style={styles.closeText}>×</ThemedText>
              </Pressable>
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <ThemedText type="smallBold">Group name</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">{nameLength}/100</ThemedText>
              </View>
              <TextInput
                accessibilityLabel="Group name"
                value={name}
                onChangeText={(value) => { setName(value); setValidationError(null); }}
                placeholder="e.g. Weekend trip"
                placeholderTextColor={theme.textSecondary}
                style={inputStyle}
                autoFocus
                returnKeyType="next"
                editable={!creating}
              />
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <ThemedText type="smallBold">Description</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">Optional</ThemedText>
              </View>
              <TextInput
                accessibilityLabel="Group description"
                value={description}
                onChangeText={(value) => { setDescription(value); setValidationError(null); }}
                placeholder="What is this group for?"
                placeholderTextColor={theme.textSecondary}
                style={[inputStyle, styles.description]}
                multiline
                textAlignVertical="top"
                editable={!creating}
              />
              {descriptionLength > 0 && (
                <ThemedText type="small" themeColor="textSecondary" style={styles.characterCount}>
                  {descriptionLength}/1000
                </ThemedText>
              )}
            </View>

            {displayedError && <ErrorMessage message={displayedError} />}

            {creating && <ActivityIndicator accessibilityLabel="Creating group" />}

            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                disabled={creating}
                onPress={close}
                style={({ pressed }) => [
                  styles.actionButton,
                  styles.cancelButton,
                  { borderColor: theme.backgroundSelected },
                  pressed && styles.pressed,
                  creating && styles.disabled,
                ]}>
                <ThemedText type="smallBold">Cancel</ThemedText>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                disabled={creating}
                onPress={() => void submit()}
                style={({ pressed }) => [
                  styles.actionButton,
                  styles.createButton,
                  { backgroundColor: theme.chartBar },
                  pressed && styles.pressed,
                  creating && styles.disabled,
                ]}>
                <ThemedText type="smallBold" style={styles.createText}>
                  {creating ? 'Creating…' : 'Create group'}
                </ThemedText>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0, 0, 0, 0.58)' },
  dialog: { width: '100%', maxWidth: 520, maxHeight: '92%', alignSelf: 'center', borderRadius: 26, overflow: 'hidden' },
  content: { padding: 24, gap: 22 },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  headerIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  headerPlus: { color: '#ffffff', fontSize: 30, lineHeight: 34, fontWeight: '300' },
  headerCopy: { flex: 1, gap: 3 },
  closeButton: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 26, lineHeight: 28, fontWeight: '300' },
  field: { gap: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  input: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 15, paddingVertical: 14, fontSize: 16 },
  description: { minHeight: 112 },
  characterCount: { textAlign: 'right' },
  actions: { flexDirection: 'row', gap: 12, paddingTop: 2 },
  actionButton: { minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cancelButton: { flex: 1, borderWidth: 1 },
  createButton: { flex: 1.5 },
  createText: { color: '#ffffff' },
  pressed: { opacity: 0.72 },
  disabled: { opacity: 0.5 },
});
