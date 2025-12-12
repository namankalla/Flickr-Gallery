import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useThemeStore, themeColors } from '@/src/store/useThemeStore';

interface SideNavProps {
  open: boolean;
  onClose: () => void;
}

const WIDTH = Math.min(280, Math.floor(Dimensions.get('window').width * 0.8));

export const SideNav: React.FC<SideNavProps> = ({ open, onClose }) => {
  const mode = useThemeStore((s) => s.mode);
  const colors = themeColors(mode);
  const translateX = React.useRef(new Animated.Value(-WIDTH)).current;
  const opacity = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (open) {
      Animated.parallel([
        Animated.timing(translateX, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, { toValue: -WIDTH, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[styles.backdrop, { opacity }]}
      >
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onClose} />
      </Animated.View>

      {/* Drawer */}
      <Animated.View
        style={[
          styles.drawer,
          {
            transform: [{ translateX }],
            width: WIDTH,
            backgroundColor: colors.background,
            borderRightColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Menu</Text>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={[styles.item, { borderColor: colors.border }]}
            onPress={() => {
              onClose();
              router.replace('/(drawer)');
            }}
          >
            <Text style={[styles.itemText, { color: colors.text }]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.item, { borderColor: colors.border }]}
            onPress={() => {
              onClose();
              router.replace('/(drawer)/profile');
            }}
          >
            <Text style={[styles.itemText, { color: colors.text }]}>Profile</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={[styles.item, { borderColor: colors.border }]}
          onPress={() => {
            onClose();
            router.replace('/');
          }}
        >
          <Text style={[styles.itemText, { color: colors.text }]}>Sign Out</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRightWidth: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  item: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
