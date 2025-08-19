import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/dimensions';

interface WordHeaderProps {
  word: string;
  phonetic: string;
  audioUrl: string;
}

export const WordHeader: React.FC<WordHeaderProps> = ({ word, phonetic }) => {
  const handleAudioPress = (type: 'us' | 'uk') => {
    console.log(`Play ${type} audio`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.word}>{word}</Text>
      <View style={styles.phoneticContainer}>
        <Text style={styles.phonetic}>/{phonetic}/</Text>
        <View style={styles.audioButtons}>
          <TouchableOpacity 
            style={styles.audioButton}
            onPress={() => handleAudioPress('us')}
            activeOpacity={0.7}
          >
            <Ionicons name="volume-medium" size={20} color={Colors.wordCard.button.primary} />
            <View style={styles.flagContainer}>
              <Text style={styles.flag}>🇺🇸</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.audioButton}
            onPress={() => handleAudioPress('uk')}
            activeOpacity={0.7}
          >
            <Ionicons name="volume-medium" size={20} color={Colors.wordCard.button.primary} />
            <View style={styles.flagContainer}>
              <Text style={styles.flag}>🇬🇧</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
  },
  word: {
    fontSize: FontSizes.xxxl,
    fontWeight: 'bold',
    color: Colors.wordCard.text.primary,
    marginBottom: Spacing.md,
  },
  phoneticContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  phonetic: {
    fontSize: FontSizes.lg,
    color: Colors.wordCard.text.secondary,
  },
  audioButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.xs,
    borderRadius: 4,
    backgroundColor: Colors.wordCard.button.secondary,
  },
  flagContainer: {
    marginLeft: Spacing.xs,
  },
  flag: {
    fontSize: 16,
  },
});