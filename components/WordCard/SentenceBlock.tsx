import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing, BorderRadius } from '@/constants/dimensions';

interface SentenceBlockProps {
  sentences: string[];
}

export const SentenceBlock: React.FC<SentenceBlockProps> = ({ sentences }) => {
  if (!sentences || sentences.length === 0) return null;

  const handlePlayPress = (index: number, type: 'en' | 'zh') => {
    console.log(`Play sentence ${index} in ${type}`);
  };

  const renderSentencePair = (index: number) => {
    const englishSentence = sentences[index];
    const chineseSentence = sentences[index + 1];
    
    if (!englishSentence) return null;

    return (
      <View key={index} style={styles.sentencePairContainer}>
        <View style={styles.sentencePair}>
          <TouchableOpacity 
            style={styles.playButton}
            onPress={() => handlePlayPress(index, 'en')}
            activeOpacity={0.7}
          >
            <Ionicons name="play-circle" size={32} color={Colors.wordCard.text.secondary} />
          </TouchableOpacity>
          <Text style={styles.englishSentence}>{englishSentence}</Text>
        </View>
        {chineseSentence && (
          <View style={styles.sentencePair}>
            <TouchableOpacity 
              style={styles.playButton}
              onPress={() => handlePlayPress(index + 1, 'zh')}
              activeOpacity={0.7}
            >
              <Ionicons name="play-circle" size={32} color={Colors.wordCard.text.secondary} />
            </TouchableOpacity>
            <Text style={styles.chineseSentence}>{chineseSentence}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.exampleTag}>
          <Text style={styles.exampleText}>例句</Text>
        </View>
      </View>
      <View style={styles.sentencesContainer}>
        {sentences.map((_, index) => {
          if (index % 2 === 0) {
            return renderSentencePair(index);
          }
          return null;
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.md,
  },
  exampleTag: {
    backgroundColor: Colors.wordCard.primary.yellow,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignSelf: 'flex-start',
  },
  exampleText: {
    color: Colors.wordCard.text.primary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  sentencesContainer: {
    gap: Spacing.lg,
  },
  sentencePairContainer: {
    gap: Spacing.sm,
  },
  sentencePair: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    flex: 1,
  },
  playButton: {
    marginTop: -4,
  },
  englishSentence: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.wordCard.text.primary,
    lineHeight: 22,
    flexWrap: 'wrap',
  },
  chineseSentence: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.wordCard.text.secondary,
    lineHeight: 22,
    flexWrap: 'wrap',
  },
});