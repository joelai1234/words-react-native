import React, { useState, useRef } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ActivityIndicator,
  Text
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWordCards } from '@/hooks/useWordCards';
import { WordCard } from '@/components/WordCard';
import { TopNavBar } from '@/components/Navigation/TopNavBar';
import { BottomNavBar } from '@/components/Navigation/BottomNavBar';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/dimensions';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const WordCardScreen: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [starredCards, setStarredCards] = useState<Set<number>>(new Set());
  const scrollViewRef = useRef<ScrollView>(null);
  
  const { data, isLoading, error } = useWordCards();

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / SCREEN_WIDTH);
    if (newIndex !== currentIndex && newIndex >= 0 && data && newIndex < data.cards.length) {
      setCurrentIndex(newIndex);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      scrollViewRef.current?.scrollTo({ x: newIndex * SCREEN_WIDTH, animated: true });
      setCurrentIndex(newIndex);
    }
  };

  const handleNext = () => {
    if (data && currentIndex < data.cards.length - 1) {
      const newIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({ x: newIndex * SCREEN_WIDTH, animated: true });
      setCurrentIndex(newIndex);
    }
  };

  const handleStar = () => {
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
  };

  const handleBack = () => {
    console.log('Back pressed');
  };

  const handleMore = () => {
    console.log('More pressed');
  };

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
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TopNavBar 
        currentIndex={currentIndex}
        totalCards={data.cards.length}
        onBack={handleBack}
        onMore={handleMore}
      />
      
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {data.cards.map((card, index) => (
          <View key={card.id} style={styles.cardContainer}>
            <WordCard card={card} />
          </View>
        ))}
      </ScrollView>

      <BottomNavBar 
        onPrevious={handlePrevious}
        onNext={handleNext}
        onStar={handleStar}
        canGoPrevious={currentIndex > 0}
        canGoNext={currentIndex < data.cards.length - 1}
        isStarred={isStarred}
      />
    </SafeAreaView>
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