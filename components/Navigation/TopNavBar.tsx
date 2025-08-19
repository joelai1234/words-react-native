import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing, ComponentSizes } from '@/constants/dimensions';

interface TopNavBarProps {
  currentIndex: number;
  totalCards: number;
  onBack?: () => void;
  onMore?: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ 
  currentIndex, 
  totalCards,
  onBack,
  onMore 
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.progressBar} />
      
      <View style={styles.navContent}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.wordCard.text.white} />
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>單字卡練習</Text>
          <Text style={styles.progress}>{currentIndex + 1} of {totalCards}</Text>
        </View>

        <TouchableOpacity 
          style={styles.iconButton}
          onPress={onMore}
          activeOpacity={0.7}
        >
          <Ionicons name="ellipsis-horizontal" size={24} color={Colors.wordCard.text.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ComponentSizes.topNavHeight,
    backgroundColor: Colors.wordCard.background.darkGray,
  },
  progressBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: Colors.wordCard.primary.red,
  },
  navContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: FontSizes.lg,
    color: Colors.wordCard.text.white,
    fontWeight: '600',
  },
  progress: {
    fontSize: FontSizes.sm,
    color: Colors.wordCard.text.white,
    opacity: 0.8,
    marginTop: 2,
  },
});