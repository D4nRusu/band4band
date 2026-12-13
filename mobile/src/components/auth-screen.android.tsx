import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileDetails } from '@/components/profile-details';
import { ErrorMessage } from '@/components/error-message';
import { ThemedText } from '@/components/themed-text';
import { UsernameForm } from '@/components/username-form';
import { BottomTabInset } from '@/constants/theme';
import { useAuthSession } from '@/hooks/use-auth-session.android';
import { useTheme } from '@/hooks/use-theme';
import { useUserProfile } from '@/hooks/use-user-profile';
import type { AuthenticatedUser } from '@/lib/api';

export default function AuthScreen() {
  const theme = useTheme();
  const { user, initializing, working, error, login, logout } = useAuthSession();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.heading}>
          <ThemedText type="title">Profile</ThemedText>
          <ThemedText themeColor="textSecondary">Your Band4band account</ThemedText>
        </View>

        {!user && (initializing || working) && (
          <ActivityIndicator accessibilityLabel="Loading authentication" />
        )}

        {!initializing && !user && (
          <View style={[styles.signedOut, { backgroundColor: theme.backgroundElement }]}>
            <View style={[styles.brandMark, { backgroundColor: theme.chartBar }]}>
              <ThemedText type="subtitle" style={styles.brandInitial}>B</ThemedText>
            </View>
            <ThemedText type="subtitle">Welcome to Band4band</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.signedOutCopy}>
              Sign in to manage shared expenses with your groups.
            </ThemedText>
            <GoogleSigninButton disabled={working} onPress={login} style={styles.googleButton} />
          </View>
        )}

        {user && (
          <AuthenticatedProfile key={user.uid} user={user} authWorking={working} onSignOut={logout} />
        )}

        {error && <ErrorMessage message={error} />}
      </ScrollView>
    </SafeAreaView>
  );
}

type AuthenticatedProfileProps = {
  user: AuthenticatedUser;
  authWorking: boolean;
  onSignOut: () => Promise<void>;
};

function AuthenticatedProfile({ user, authWorking, onSignOut }: AuthenticatedProfileProps) {
  const theme = useTheme();
  const {
    profile, checking, saving, error,
    username, usernameError, changeUsername, saveUsername,
  } = useUserProfile(user);
  const busy = authWorking || checking || saving;

  return (
    <View style={styles.profileContent}>
      {busy && <ActivityIndicator accessibilityLabel="Loading authentication" />}

      {profile && <ProfileDetails profile={profile} />}

      {profile && !profile.profileComplete && (
        <UsernameForm
          username={username}
          error={usernameError}
          disabled={busy}
          onChange={changeUsername}
          onSubmit={saveUsername}
        />
      )}

      <View style={styles.accountSection}>
        <ThemedText type="smallBold" themeColor="textSecondary" style={styles.sectionLabel}>ACCOUNT</ThemedText>
        <Pressable
          accessibilityRole="button"
          disabled={authWorking || saving}
          onPress={() => void onSignOut()}
          style={({ pressed }) => [
            styles.signOutButton,
            { backgroundColor: theme.errorBackground, borderColor: theme.errorBorder },
            pressed && styles.pressed,
            (authWorking || saving) && styles.disabled,
          ]}>
          <ThemedText type="smallBold" style={{ color: theme.error }}>Sign out</ThemedText>
        </Pressable>
      </View>
      {error && <ErrorMessage message={error} />}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flexGrow: 1, padding: 24, paddingBottom: BottomTabInset + 24, gap: 32 },
  heading: { gap: 6 },
  signedOut: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 24, padding: 28, gap: 16 },
  signedOutCopy: { textAlign: 'center' },
  brandMark: { width: 72, height: 72, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  brandInitial: { color: '#ffffff' },
  profileContent: { gap: 24 },
  accountSection: { width: '100%', gap: 8 },
  sectionLabel: { paddingHorizontal: 4, letterSpacing: 0.8 },
  signOutButton: { width: '100%', minHeight: 52, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  disabled: { opacity: 0.5 },
  googleButton: { width: 220, height: 48 },
});
