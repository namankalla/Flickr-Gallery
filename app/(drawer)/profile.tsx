import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { useThemeStore, themeColors } from '@/src/store/useThemeStore';
import { SideNav } from '@/src/components/SideNav';

export default function ProfileScreen() {
  const mode = useThemeStore((s) => s.mode);
  const toggle = useThemeStore((s) => s.toggle);
  const colors = themeColors(mode);
  const [navOpen, setNavOpen] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}> 
        <TouchableOpacity
          onPress={() => setNavOpen(true)}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            marginRight: 8,
          }}
          activeOpacity={0.8}
        >
          <Text style={{ color: colors.text, fontWeight: '900', fontSize: 28 }}>≡</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text, flex: 1, textAlign: 'center' }]}>Profile</Text>
        <TouchableOpacity
          onPress={toggle}
          style={{
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            marginLeft: 8,
          }}
          activeOpacity={0.8}
        >
          <Text style={{ color: colors.text, fontWeight: '700' }}>
            {mode === 'dark' ? 'White' : 'Black'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.avatar}
        />
        <Text style={[styles.name, { color: colors.text }]}>Demo User</Text>
        <Text style={[styles.sub, { color: colors.subtext }]}>@demo</Text>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={[styles.button, { borderColor: colors.border, backgroundColor: colors.card }]}
          activeOpacity={0.8}
        >
          <Text style={{ color: colors.text, fontWeight: '700' }}>Sign Out</Text>
        </TouchableOpacity>
      </View>
      <SideNav open={navOpen} onClose={() => setNavOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 24, fontWeight: '800' },
  content: { alignItems: 'center', padding: 30 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  name: { fontSize: 20, fontWeight: '700' },
  sub: { fontSize: 14, marginBottom: 16 },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
});
