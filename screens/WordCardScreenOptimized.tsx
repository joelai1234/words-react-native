import { BottomNavBar } from '@/components/Navigation/BottomNavBar';
import { TopNavBar } from '@/components/Navigation/TopNavBar';
import { WordCard } from '@/components/WordCard';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/dimensions';
import { useWordCards } from '@/hooks/useWordCards';
import { useAudioPlayer } from 'expo-audio';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  View,
  ViewToken,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
  interpolate
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

export const WordCardScreenOptimized: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [starredCards, setStarredCards] = useState<Set<number>>(new Set());
  const flatListRef = useRef<FlatList>(null);
  const translateX = useSharedValue(0);
  const scale = useSharedValue(1);
  
  const { data, isLoading, error } = useWordCards();

  const currentAudioUrl = useMemo(() => {
    return data?.cards[currentIndex]?.audio_url || null;
  }, [data, currentIndex]);

  const audioPlayer = useAudioPlayer(currentAudioUrl ? { uri: currentAudioUrl } : null);
  
  // Preload next and previous audio
  const nextAudioUrl = useMemo(() => {
    if (!data) return null;
    const nextIndex = (currentIndex + 1) % data.cards.length;
    return data.cards[nextIndex]?.audio_url || null;
  }, [data, currentIndex]);
  
  const prevAudioUrl = useMemo(() => {
    if (!data) return null;
    const prevIndex = currentIndex === 0 ? data.cards.length - 1 : currentIndex - 1;
    return data.cards[prevIndex]?.audio_url || null;
  }, [data, currentIndex]);
  
  // Preload adjacent audio files
  useAudioPlayer(nextAudioUrl ? { uri: nextAudioUrl } : null);
  useAudioPlayer(prevAudioUrl ? { uri: prevAudioUrl } : null);

  const handlePlayAudio = useCallback(() => {
    if (currentAudioUrl && audioPlayer) {
      try {
        if (audioPlayer.seekTo) {
          audioPlayer.seekTo(0);
        }
        if (audioPlayer.play) {
          audioPlayer.play();
        }
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  }, [currentAudioUrl, audioPlayer]);

  useEffect(() => {
    handlePlayAudio();
  }, [currentIndex, handlePlayAudio]);

  const navigateToIndex = useCallback((newIndex: number) => {
    flatListRef.current?.scrollToIndex({ 
      index: newIndex, 
      animated: true,
      viewPosition: 0.5 
    });
    setCurrentIndex(newIndex);
  }, []);

  const handleSwipeEnd = useCallback((direction: 'left' | 'right') => {
    if (!data) return;
    
    let newIndex: number;
    if (direction === 'left') {
      // Next card
      newIndex = currentIndex < data.cards.length - 1 ? currentIndex + 1 : 0;
    } else {
      // Previous card
      newIndex = currentIndex > 0 ? currentIndex - 1 : data.cards.length - 1;
    }
    
    navigateToIndex(newIndex);
  }, [currentIndex, data, navigateToIndex]);

  // Pan gesture for swipe navigation
  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
      // Add subtle scale effect during swipe
      scale.value = interpolate(
        Math.abs(e.translationX),
        [0, SCREEN_WIDTH],
        [1, 0.95]
      );
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > SWIPE_THRESHOLD) {
        runOnJS(handleSwipeEnd)(e.translationX > 0 ? 'right' : 'left');
      }
      translateX.value = withSpring(0);
      scale.value = withSpring(1);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value * 0.3 }, // Subtle parallax effect
        { scale: scale.value }
      ],
    };
  });

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
    []
  );

  const viewabilityConfig = useMemo(
    () => ({
      itemVisiblePercentThreshold: 50,
      minimumViewTime: 100,
      waitForInteraction: false,
    }),
    []
  );

  const handlePrevious = useCallback(() => {
    if (!data) return;
    const newIndex = currentIndex > 0 ? currentIndex - 1 : data.cards.length - 1;
    navigateToIndex(newIndex);
  }, [currentIndex, data, navigateToIndex]);

  const handleNext = useCallback(() => {
    if (!data) return;
    const newIndex = currentIndex < data.cards.length - 1 ? currentIndex + 1 : 0;
    navigateToIndex(newIndex);
  }, [currentIndex, data, navigateToIndex]);

  const handleStar = useCallback(() => {
    if (!data) return;
    const currentCardId = data.cards[currentIndex].id;
    setStarredCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentCardId)) {
        newSet.delete(currentCardId);
      } else {
        newSet.add(currentCardId);
      }
      return newSet;
    });
  }, [currentIndex, data]);

  const handleBack = useCallback(() => {
    console.log('Back pressed');
  }, []);

  const handleMore = useCallback(() => {
    console.log('More pressed');
  }, []);

  const renderCard = useCallback(
    ({ item, index }: { item: any; index: number }) => {
      const isCurrentCard = index === currentIndex;
      return (
        <Animated.View 
          style={[
            styles.cardContainer,
            isCurrentCard && animatedStyle
          ]}
        >
          <WordCard card={item} />
        </Animated.View>
      );
    },
    [currentIndex, animatedStyle]
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: SCREEN_WIDTH,
      offset: SCREEN_WIDTH * index,
      index,
    }),
    []
  );

  const keyExtractor = useCallback((item: any) => item.id.toString(), []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.wordCard.primary.blue} />
          <Text style={styles.loadingText}>載入中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>載入失敗</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentCard = data.cards[currentIndex];
  const isStarred = starredCards.has(currentCard.id);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <TopNavBar 
          currentIndex={currentIndex}
          totalCards={data.cards.length}
          onBack={handleBack}
          onMore={handleMore}
        />
        
        <GestureDetector gesture={panGesture}>
          <View style={{ flex: 1 }}>
            <FlatList
              ref={flatListRef}
              data={data.cards}
              renderItem={renderCard}
              keyExtractor={keyExtractor}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onViewableItemsChanged={onViewableItemsChanged}
              viewabilityConfig={viewabilityConfig}
              getItemLayout={getItemLayout}
              initialNumToRender={3}
              maxToRenderPerBatch={2}
              windowSize={5}
              removeClippedSubviews={Platform.OS === 'android'}
              initialScrollIndex={0}
              decelerationRate="fast"
              snapToInterval={SCREEN_WIDTH}
              snapToAlignment="start"
              overScrollMode="never"
              bounces={false}
              style={styles.scrollView}
            />
          </View>
        </GestureDetector>

        <BottomNavBar 
          onPrevious={handlePrevious}
          onNext={handleNext}
          onStar={handleStar}
          canGoPrevious={true}
          canGoNext={true}
          isStarred={isStarred}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.wordCard.background.white,
  },
  scrollView: {
    flex: 1,
  },
  cardContainer: {
    width: SCREEN_WIDTH,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: 16,
    color: Colors.wordCard.text.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: Colors.wordCard.text.secondary,
  },
});