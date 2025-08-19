import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { WordCard as WordCardType } from '@/types/word.types';
import { WordHeader } from './WordHeader';
import { ExplanationBlock } from './ExplanationBlock';
import { SentenceBlock } from './SentenceBlock';
import { WordRootsTable } from './WordRootsTable';
import { Spacing } from '@/constants/dimensions';
import { Colors } from '@/constants/Colors';

interface WordCardProps {
  card: WordCardType;
}

export const WordCard: React.FC<WordCardProps> = ({ card }) => {
  const explanation = card.explanations[0];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <WordHeader 
          word={card.word}
          phonetic={card.phonetic}
          audioUrl={card.audio_url}
        />

        {explanation && (
          <>
            <ExplanationBlock 
              wordTypes={explanation.word_types}
              translations={explanation.translations}
            />

            <SentenceBlock 
              sentences={explanation.sentences}
            />
          </>
        )}

        <WordRootsTable 
          wordRoots={card.word_roots}
          word={card.word}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.wordCard.background.white,
  },
  content: {
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
});