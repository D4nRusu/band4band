import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { UserProfile } from '@/lib/api';

export function ProfileDetails({ profile }: { profile: UserProfile }) {
  const theme = useTheme();
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = profile.photoURL.startsWith('https://') && !photoFailed;
  const displayName = profile.name || profile.username || 'Your profile';
  const initial = (profile.name || profile.username || '?').slice(0, 1).toUpperCase();

  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
      <View style={[styles.cover, { backgroundColor: theme.chartBar }]} />

      <View style={styles.content}>
        <View style={[styles.avatarFrame, { backgroundColor: theme.backgroundElement }]}>
          {showPhoto ? (
            <Image
              source={{ uri: profile.photoURL }}
              style={styles.avatar}
              accessibilityLabel="Google profile picture"
              onError={() => setPhotoFailed(true)}
            />
          ) : (
            <View
              style={[styles.avatar, styles.defaultAvatar, { backgroundColor: theme.backgroundSelected }]}
              accessible
              accessibilityLabel="Default profile avatar">
              <ThemedText type="subtitle">{initial}</ThemedText>
            </View>
          )}
        </View>

        <View style={styles.identity}>
          <ThemedText type="subtitle" style={styles.name}>{displayName}</ThemedText>
          {profile.profileComplete && (
            <View style={[styles.handleChip, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText selectable type="smallBold" themeColor="textSecondary">@{profile.username}</ThemedText>
            </View>
          )}
        </View>

        <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />

        <View style={styles.details}>
          <DetailRow label="Email" value={profile.email || 'No email available'} />
          <DetailRow label="Member since" value={new Date(profile.createdAt).toLocaleDateString()} />
        </View>
      </View>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <ThemedText type="small" themeColor="textSecondary">{label}</ThemedText>
      <ThemedText selectable style={styles.detailValue}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', borderRadius: 24, overflow: 'hidden' },
  cover: { height: 92, opacity: 0.9 },
  content: { paddingHorizontal: 20, paddingBottom: 22 },
  avatarFrame: { width: 104, height: 104, borderRadius: 52, padding: 5, marginTop: -52, alignSelf: 'center' },
  avatar: { width: 94, height: 94, borderRadius: 47 },
  defaultAvatar: { justifyContent: 'center', alignItems: 'center' },
  identity: { alignItems: 'center', gap: 8, marginTop: 12 },
  name: { textAlign: 'center' },
  handleChip: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  divider: { height: 1, marginVertical: 20 },
  details: { gap: 16 },
  detailRow: { gap: 3 },
  detailValue: { flexShrink: 1 },
});
