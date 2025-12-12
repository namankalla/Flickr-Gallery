import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useThemeStore, themeColors } from '@/src/store/useThemeStore';

export default function CoverScreen() {
  const router = useRouter();
  const mode = useThemeStore((s) => s.mode);
  const colors = themeColors(mode);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={[styles.title, { color: colors.text }]}>Flickr Gallery</Text>
      <Text style={[styles.subtitle, { color: colors.subtext }]}>Explore stunning public photos</Text>
      <TouchableOpacity
        onPress={() => router.replace('/(drawer)')}
        style={[styles.button, { backgroundColor: colors.card, borderColor: colors.border }]}
        activeOpacity={0.8}
      >
        <Text style={[styles.buttonText, { color: colors.text }]}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
  },
  button: {
    marginTop: 32,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
