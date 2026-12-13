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
    <View style={styles.container}>
      {showPhoto ? (
        <Image
          source={{ uri: profile.photoURL }}
          style={styles.avatar}
          accessibilityLabel="Google profile picture"
          onError={() => setPhotoFailed(true)}
        />
      ) : (
        <View
          style={[styles.avatar, styles.defaultAvatar, { backgroundColor: theme.backgroundElement }]}
          accessible
          accessibilityLabel="Default profile avatar">
          <ThemedText type="subtitle">{initial}</ThemedText>
        </View>
      )}

      <ThemedText type="subtitle">{displayName}</ThemedText>
      {profile.profileComplete && <ThemedText selectable themeColor="textSecondary">@{profile.username}</ThemedText>}
      <ThemedText selectable>{profile.email || 'No email available'}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        Member since {new Date(profile.createdAt).toLocaleDateString()}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  defaultAvatar: { justifyContent: 'center', alignItems: 'center' },
});
