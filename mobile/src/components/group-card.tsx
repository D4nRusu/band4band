import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { Group } from '@/lib/groups-api';

type GroupCardProps = {
  group: Group;
  disabled: boolean;
  onOpen: (group: Group) => void;
};

export function GroupCard({ group, disabled, onOpen }: GroupCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={() => onOpen(group)}
      disabled={disabled}
      accessibilityRole="link"
      accessibilityLabel={`Open group ${group.name}`}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}>
      <Image
        source={require('@/assets/images/group-placeholder.svg')}
        style={styles.image}
        contentFit="cover"
        accessible={false}
      />

      <View style={styles.details}>
        <ThemedText type="smallBold" style={styles.name} numberOfLines={2}>{group.name}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
          {group.description || 'Shared expenses'}
        </ThemedText>
      </View>

      <ThemedText style={[styles.chevron, { color: theme.textSecondary }]}>›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 92, borderRadius: 18, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', padding: 12, gap: 14 },
  image: { width: 68, height: 68, borderRadius: 14, backgroundColor: '#24434d' },
  details: { flex: 1, gap: 4 },
  name: { fontSize: 17, lineHeight: 23 },
  chevron: { fontSize: 30, lineHeight: 32, paddingHorizontal: 4 },
  pressed: { opacity: 0.8 },
});
