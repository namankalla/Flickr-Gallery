import React, { useEffect, useCallback, useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  Text,
  Linking,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Platform } from 'react-native';
import { useGalleryStore } from '@/src/store/useGalleryStore';
import { flickrApi } from '@/src/api/flickr';
import { cacheUtils, CachedImage } from '@/src/utils/cache';
import { ImageCard } from '@/src/components/ImageCard';
import { Image as ImageIcon } from 'lucide-react-native';
import { useThemeStore, themeColors } from '@/src/store/useThemeStore';
import { SideNav } from '@/src/components/SideNav';

export const HomeScreen: React.FC = () => {
  const { images, isLoading, isRefreshing, setImages, setLoading, setRefreshing } =
    useGalleryStore();
  const addImages = useGalleryStore((s) => s.addImages);
  const mode = useThemeStore((s) => s.mode);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const colors = themeColors(mode);
  const isFetchingMoreRef = useRef(false);
  const pageRef = useRef(1);
  const [navOpen, setNavOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const canLoadMoreRef = useRef(false);
  const isRevealingRef = useRef(false);

  const loadData = useCallback(async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const cachedImages = await cacheUtils.getImageUrls();

      if (cachedImages.length > 0 && !isRefresh) {
        setImages(cachedImages);
        setLoading(false);
      }

      // Use API 1 (REST getRecent) with pagination
      pageRef.current = 1;
      const firstPage = await flickrApi.fetchPagedImages(pageRef.current, 20);
      if (firstPage && firstPage.length > 0) {
        // Save if changed vs cache
        const isSame = cacheUtils.compareData(cachedImages, firstPage);
        if (!isSame || cachedImages.length === 0) {
          await cacheUtils.saveImageUrls(firstPage);
        }
        setImages(firstPage);
        setVisibleCount(Math.min(6, firstPage.length));
        pageRef.current += 1;
      } else {
        // On web, skip public feed fallback to avoid CORS; keep current images
        if (Platform.OS !== 'web') {
          const freshImages = await flickrApi.fetchRecentImages();
          const isSame = cacheUtils.compareData(cachedImages, freshImages);
          if (!isSame || cachedImages.length === 0) {
            await cacheUtils.saveImageUrls(freshImages);
          }
          setImages(freshImages);
          setVisibleCount(Math.min(6, freshImages.length));
        }
      }
    } catch (error) {
      const cachedImages = await cacheUtils.getImageUrls();
      if (cachedImages.length > 0) {
        setImages(cachedImages);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
      // Disable load-more triggers until user scrolls
      canLoadMoreRef.current = false;
    }
  }, [setImages, setLoading, setRefreshing]);

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = () => {
    loadData(true);
  };

  const loadMore = async () => {
    if (isFetchingMoreRef.current) return;
    isFetchingMoreRef.current = true;
    try {
      const next = await flickrApi.fetchPagedImages(pageRef.current, 20);
      if (next && next.length > 0) {
        addImages(next);
        pageRef.current += 1;
      }
    } catch (e) {
      // ignore load more errors silently
    } finally {
      isFetchingMoreRef.current = false;
    }
  };

  const handleEndReached = async () => {
    if (!canLoadMoreRef.current || isRevealingRef.current) return;
    isRevealingRef.current = true;
    try {
      // Reveal by 3
      let nextCount = visibleCount;
      if (visibleCount < images.length) {
        nextCount = Math.min(visibleCount + 3, images.length);
        setVisibleCount(nextCount);
      }
      // Prefetch next page when close to the end of buffer
      if (images.length - nextCount <= 4) {
        await loadMore();
      }
    } finally {
      isRevealingRef.current = false;
    }
  };

  const handleImagePress = (image: CachedImage) => {
    Alert.alert(
      image.title,
      `By: ${image.author}\n\nOpen in browser?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(image.link) },
      ]
    );
  };

  const renderItem = ({ item }: { item: CachedImage }) => (
    <ImageCard image={item} onPress={() => handleImagePress(item)} />
  );

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <ImageIcon size={64} color="#ccc" />
          <Text style={styles.emptyText}>Loading images...</Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <ImageIcon size={64} color="#ccc" />
        <Text style={styles.emptyText}>No images available</Text>
        <Text style={styles.emptySubtext}>Pull down to refresh</Text>
      </View>
    );
  };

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
        <Text style={[styles.headerTitle, { color: colors.text, flex: 1, textAlign: 'center' }]}>Flickr Gallery</Text>
        <TouchableOpacity
          onPress={toggleTheme}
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
      <FlatList
        data={images.slice(0, visibleCount)}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={1}
        contentContainerStyle={[styles.listContent, { paddingHorizontal: 12 }]}
        ListEmptyComponent={renderEmpty}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={8}
        onMomentumScrollBegin={() => {
          canLoadMoreRef.current = true;
        }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={mode === 'dark' ? '#bbb' : '#666'}
          />
        }
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.4}
      />
      <SideNav open={navOpen} onClose={() => setNavOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 30,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  
  listContent: {
    padding: 4,
    flexGrow: 1,
    paddingBottom: 30,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
});
