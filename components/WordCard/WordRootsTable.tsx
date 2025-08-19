import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing, BorderRadius } from '@/constants/dimensions';
import { WordRoot } from '@/types/word.types';

interface WordRootsTableProps {
  wordRoots: WordRoot[];
  word: string;
}

export const WordRootsTable: React.FC<WordRootsTableProps> = ({ wordRoots, word }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!wordRoots || wordRoots.length === 0) return null;

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const renderWordParts = () => {
    const parts = wordRoots.filter(root => root.part !== null);
    const description = wordRoots.find(root => root.part === null);

    return (
      <View style={styles.wordBreakdown}>
        {parts.map((root, index) => (
          <View key={root.id} style={styles.wordPart}>
            <Text style={[
              styles.wordPartText,
              root.part && word.toLowerCase().includes(root.part.toLowerCase()) && styles.highlightedPart
            ]}>
              {root.part}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.header}
        onPress={toggleExpanded}
        activeOpacity={0.7}
      >
        <View style={styles.toggleButton}>
          <Text style={styles.toggleText}>單字拆解</Text>
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          {renderWordParts()}
          <Text style={styles.wordInterpretation}>
            意思是「{wordRoots.find(r => r.part === null)?.note || ''}」
          </Text>
          
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderText}>詞素</Text>
              <Text style={styles.tableHeaderText}>解析</Text>
            </View>
            {wordRoots.filter(root => root.part !== null).map((root) => (
              <View key={root.id} style={styles.tableRow}>
                <Text style={styles.tableCell}>{root.part}</Text>
                <Text style={styles.tableCell}>{root.note}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  header: {
    alignItems: 'center',
  },
  toggleButton: {
    backgroundColor: Colors.wordCard.button.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  toggleText: {
    color: Colors.wordCard.text.white,
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  content: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.wordCard.background.lightGray,
    borderRadius: BorderRadius.md,
  },
  wordBreakdown: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  wordPart: {
    backgroundColor: Colors.wordCard.background.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.wordCard.border.light,
  },
  wordPartText: {
    fontSize: FontSizes.lg,
    color: Colors.wordCard.text.primary,
    fontWeight: '500',
  },
  highlightedPart: {
    color: Colors.wordCard.primary.blue,
  },
  wordInterpretation: {
    fontSize: FontSizes.sm,
    color: Colors.wordCard.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  table: {
    backgroundColor: Colors.wordCard.background.white,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.wordCard.background.lightGray,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  tableHeaderText: {
    flex: 1,
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.wordCard.text.primary,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.wordCard.border.light,
  },
  tableCell: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.wordCard.text.primary,
  },
});