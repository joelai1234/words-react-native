import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing, BorderRadius } from '@/constants/dimensions';

interface ExplanationBlockProps {
  wordTypes: string[];
  translations: string[];
}

export const ExplanationBlock: React.FC<ExplanationBlockProps> = ({ 
  wordTypes, 
  translations 
}) => {
  const wordTypeDisplay = wordTypes.join(' | ');
  const translationDisplay = translations.join('；');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.wordTypeTag}>
          <Text style={styles.wordTypeText}>解釋</Text>
        </View>
        <Text style={styles.wordType}>{wordTypeDisplay} | {translationDisplay}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  wordTypeTag: {
    backgroundColor: Colors.wordCard.background.darkGray,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  wordTypeText: {
    color: Colors.wordCard.text.white,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  wordType: {
    fontSize: FontSizes.md,
    color: Colors.wordCard.text.primary,
    flex: 1,
  },
});