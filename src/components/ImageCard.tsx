import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { CachedImage } from '@/src/utils/cache';
import { useThemeStore, themeColors } from '@/src/store/useThemeStore';

interface ImageCardProps {
  image: CachedImage;
  onPress: () => void;
}
export const ImageCard: React.FC<ImageCardProps> = ({ image, onPress }) => {
  const mode = useThemeStore((s) => s.mode);
  const colors = themeColors(mode);
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: image.url }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={[styles.overlay, { backgroundColor: colors.overlay }]}> 
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {image.title}
        </Text>
        <Text style={[styles.author, { color: mode === 'dark' ? '#CFCFCF' : '#666' }]} numberOfLines={1}>
          {image.author}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
  },
  image: {
    width: '100%',
    height: 240,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  author: {
    fontSize: 10,
  },
});
