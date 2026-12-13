import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { ActivityIndicator, Button, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileDetails } from '@/components/profile-details';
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
          <View style={styles.signedOut}>
            <ThemedText type="subtitle">Welcome to Band4band</ThemedText>
            <ThemedText themeColor="textSecondary">Sign in to manage shared expenses with your groups.</ThemedText>
            <GoogleSigninButton disabled={working} onPress={login} style={styles.googleButton} />
          </View>
        )}

        {user && (
          <AuthenticatedProfile key={user.uid} user={user} authWorking={working} onSignOut={logout} />
        )}

        {error && <ThemedText accessibilityRole="alert">{error}</ThemedText>}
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

      <Button title="Sign out" disabled={authWorking || saving} onPress={onSignOut} color={theme.error} />
      {error && <ThemedText accessibilityRole="alert">{error}</ThemedText>}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flexGrow: 1, padding: 24, paddingBottom: BottomTabInset + 24, gap: 32 },
  heading: { gap: 6 },
  signedOut: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  profileContent: { alignItems: 'center', gap: 24 },
  googleButton: { width: 220, height: 48 },
});
