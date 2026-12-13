import { router } from 'expo-router';
import { ActivityIndicator, Button, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ErrorMessage } from '@/components/error-message';
import { ThemedText } from '@/components/themed-text';
import { BottomTabInset } from '@/constants/theme';
import { useAuthSession } from '@/hooks/use-auth-session.android';
import { useDebtPositions } from '@/hooks/use-debt-positions';
import { useTheme } from '@/hooks/use-theme';
import type { AuthenticatedUser } from '@/lib/api';
import type { GroupDebtPosition } from '@/lib/debts-api';
import { formatExpenseAmount } from '@/lib/money';

export default function HomeScreen() {
  const theme = useTheme();
  const { user, initializing } = useAuthSession();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      {initializing && <ActivityIndicator style={styles.centered} accessibilityLabel="Loading home" />}
      {!initializing && !user && (
        <View style={styles.signedOut}>
          <ThemedText type="title">Home</ThemedText>
          <ThemedText themeColor="textSecondary">Sign in from your profile to see what you owe and what you are owed.</ThemedText>
          <Button title="Go to profile" onPress={() => router.navigate('/profile')} />
        </View>
      )}
      {user && <AuthenticatedHome key={user.uid} user={user} />}
    </SafeAreaView>
  );
}

function AuthenticatedHome({ user }: { user: AuthenticatedUser }) {
  const { positions, loading, error, reload } = useDebtPositions(user);
  const owed = positions.filter((position) => position.netAmountMinor < 0);
  const receivable = positions.filter((position) => position.netAmountMinor > 0);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}>
      <View style={styles.heading}>
        <ThemedText type="title">Home</ThemedText>
        <ThemedText themeColor="textSecondary">Your balances across all groups</ThemedText>
      </View>

      {loading && positions.length === 0 && <ActivityIndicator accessibilityLabel="Loading debt summary" />}
      {error && (
        <View style={styles.feedback}>
          <ErrorMessage message={error} />
          <Button title="Retry" onPress={reload} disabled={loading} />
        </View>
      )}

      {!loading && !error && positions.length === 0 && (
        <View style={styles.empty}>
          <ThemedText type="subtitle">All settled up</ThemedText>
          <ThemedText themeColor="textSecondary">You have no outstanding balances in your groups.</ThemedText>
        </View>
      )}

      {owed.length > 0 && <PositionSection title="You owe" positions={owed} kind="owed" />}
      {receivable.length > 0 && <PositionSection title="You are owed" positions={receivable} kind="receivable" />}
    </ScrollView>
  );
}

function PositionSection({
  title,
  positions,
  kind,
}: {
  title: string;
  positions: GroupDebtPosition[];
  kind: 'owed' | 'receivable';
}) {
  const theme = useTheme();
  const color = kind === 'owed' ? theme.moneyOwed : theme.moneyReceivable;

  return (
    <View style={styles.section}>
      <ThemedText type="subtitle">{title}</ThemedText>
      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        {positions.map((position, index) => (
          <Pressable
            key={position.groupID}
            accessibilityRole="link"
            accessibilityLabel={`Open group ${position.groupName}`}
            onPress={() => router.push({ pathname: '/groups/[groupID]', params: { groupID: position.groupID } })}
            style={({ pressed }) => [
              styles.row,
              index > 0 && { borderTopColor: theme.backgroundSelected, borderTopWidth: 1 },
              pressed && styles.pressed,
            ]}>
            <ThemedText style={styles.groupName}>{position.groupName}</ThemedText>
            <ThemedText type="smallBold" style={{ color }}>
              {formatExpenseAmount(Math.abs(position.netAmountMinor), position.currency)}
            </ThemedText>
            <ThemedText style={[styles.chevron, { color: theme.textSecondary }]}>›</ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  centered: { flex: 1 },
  container: { flexGrow: 1, padding: 24, paddingBottom: BottomTabInset + 24, gap: 28 },
  heading: { gap: 6 },
  signedOut: { flex: 1, justifyContent: 'center', padding: 24, gap: 20 },
  feedback: { gap: 12 },
  empty: { alignItems: 'center', paddingVertical: 64, gap: 8 },
  section: { gap: 12 },
  card: { borderRadius: 16, overflow: 'hidden', paddingHorizontal: 16 },
  row: { minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  groupName: { flex: 1 },
  chevron: { fontSize: 26, lineHeight: 28 },
  pressed: { opacity: 0.65 },
});
