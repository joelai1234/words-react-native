import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, ComponentSizes } from '@/constants/dimensions';

interface BottomNavBarProps {
  onPrevious: () => void;
  onNext: () => void;
  onStar?: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isStarred?: boolean;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ 
  onPrevious, 
  onNext,
  onStar,
  canGoPrevious,
  canGoNext,
  isStarred = false
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.navButton, !canGoPrevious && styles.disabledButton]}
        onPress={onPrevious}
        disabled={!canGoPrevious}
        activeOpacity={0.7}
      >
        <Ionicons 
          name="chevron-back" 
          size={32} 
          color={canGoPrevious ? Colors.wordCard.text.primary : Colors.wordCard.text.secondary} 
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.starButton}
        onPress={onStar}
        activeOpacity={0.7}
      >
        <Ionicons 
          name={isStarred ? "star" : "star-outline"} 
          size={32} 
          color={isStarred ? Colors.wordCard.primary.yellow : Colors.wordCard.text.primary} 
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.navButton, !canGoNext && styles.disabledButton]}
        onPress={onNext}
        disabled={!canGoNext}
        activeOpacity={0.7}
      >
        <Ionicons 
          name="chevron-forward" 
          size={32} 
          color={canGoNext ? Colors.wordCard.text.primary : Colors.wordCard.text.secondary} 
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ComponentSizes.bottomNavHeight,
    backgroundColor: Colors.wordCard.background.darkGray,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xl,
  },
  navButton: {
    padding: Spacing.sm,
  },
  disabledButton: {
    opacity: 0.3,
  },
  starButton: {
    padding: Spacing.sm,
  },
});