import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CreateGroupModal } from '@/components/create-group-modal';
import { ErrorMessage } from '@/components/error-message';
import { GroupInvitations } from '@/components/group-invitations';
import { GroupCard } from '@/components/group-card';
import { ThemedText } from '@/components/themed-text';
import { BottomTabInset } from '@/constants/theme';
import { useAuthSession } from '@/hooks/use-auth-session.android';
import { useGroupInvitations } from '@/hooks/use-group-invitations';
import { useGroups } from '@/hooks/use-groups';
import { useTheme } from '@/hooks/use-theme';
import type { AuthenticatedUser } from '@/lib/api';
import type { Group } from '@/lib/groups-api';

export default function GroupsScreen() {
  const theme = useTheme();
  const { user, initializing } = useAuthSession();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <View style={styles.heading}>
        <ThemedText type="title" accessibilityRole="header">Groups</ThemedText>
        <ThemedText themeColor="textSecondary">Plan together, split fairly</ThemedText>
      </View>

      {initializing && <ActivityIndicator accessibilityLabel="Restoring session" />}
      {!initializing && !user && <ThemedText>Sign in from Profile to see your groups.</ThemedText>}
      {user && <UserGroups key={user.uid} user={user} />}
    </SafeAreaView>
  );
}

function UserGroups({ user }: { user: AuthenticatedUser & { uid: string } }) {
  const theme = useTheme();
  const {
    groups, loading, error, creating, createError,
    submitGroup, reload, clearCreateError,
  } = useGroups(user);
  const inbox = useGroupInvitations(user, reload);
  const [showCreate, setShowCreate] = useState(false);
  const busy = loading || creating || inbox.respondingID !== null;

  function openCreate() {
    clearCreateError();
    setShowCreate(true);
  }

  function closeCreate() {
    setShowCreate(false);
    reload();
  }

  function refreshAll() {
    reload();
    inbox.reload();
  }

  function openGroup(group: Group) {
    router.push({ pathname: '/groups/[groupID]', params: { groupID: group.id } });
  }

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create a new group"
        accessibilityState={{ disabled: busy }}
        disabled={busy}
        onPress={openCreate}
        style={({ pressed }) => [
          styles.createButton,
          { backgroundColor: theme.chartBar },
          pressed && styles.pressed,
          busy && styles.disabled,
        ]}>
        <View style={styles.createCopy}>
          <ThemedText type="smallBold" style={styles.createEyebrow}>NEW GROUP</ThemedText>
          <ThemedText style={styles.createTitle}>Create a group</ThemedText>
          <ThemedText type="small" style={styles.createDescription}>Start sharing expenses with friends</ThemedText>
        </View>
        <View style={styles.createIcon}>
          <ThemedText style={styles.plus}>+</ThemedText>
        </View>
      </Pressable>

      {error && (
        <View style={styles.feedback}>
          <ErrorMessage message={error} />
          <Button title="Retry" disabled={busy} onPress={refreshAll} />
        </View>
      )}

      <FlatList
        data={groups}
        keyExtractor={(group) => group.id}
        refreshing={loading || inbox.loading}
        onRefresh={refreshAll}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <GroupInvitations
            invitations={inbox.invitations}
            loading={inbox.loading}
            error={inbox.error}
            respondingID={inbox.respondingID}
            disabled={busy}
            onRespond={inbox.respond}
          />
        }
        ListEmptyComponent={<GroupsEmptyState loading={loading} hasError={error !== null} />}
        renderItem={({ item }) => (
          <GroupCard
            group={item}
            disabled={busy}
            onOpen={openGroup}
          />
        )}
      />

      {showCreate && (
        <CreateGroupModal creating={creating} error={createError} onCreate={submitGroup} onClose={closeCreate} />
      )}
    </>
  );
}

function GroupsEmptyState({ loading, hasError }: { loading: boolean; hasError: boolean }) {
  const theme = useTheme();
  if (loading) return <ActivityIndicator accessibilityLabel="Loading groups" />;

  if (hasError) return null;

  return (
    <View style={[styles.emptyState, { backgroundColor: theme.backgroundElement }]}>
      <ThemedText type="subtitle">No groups yet</ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.emptyCopy}>
        Create your first group to start tracking shared expenses.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 24, paddingTop: 24, gap: 24 },
  heading: { gap: 6 },
  createButton: { minHeight: 112, borderRadius: 22, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16 },
  createCopy: { flex: 1, gap: 3 },
  createEyebrow: { color: 'rgba(255,255,255,0.78)', letterSpacing: 0.8 },
  createTitle: { color: '#ffffff', fontSize: 22, lineHeight: 28, fontWeight: '700' },
  createDescription: { color: 'rgba(255,255,255,0.86)' },
  createIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  plus: { color: '#ffffff', fontSize: 32, lineHeight: 36, fontWeight: '300' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.55 },
  feedback: { gap: 12 },
  list: { flexGrow: 1, gap: 12, paddingBottom: BottomTabInset + 24 },
  emptyState: { borderRadius: 20, padding: 24, alignItems: 'center', gap: 8, marginTop: 12 },
  emptyCopy: { textAlign: 'center' },
});
