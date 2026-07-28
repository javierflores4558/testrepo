import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatFeatureNumber } from '../services/formatters';

type FeatureResultCardProps = {
  label: string;
  value: number;
};

export const FeatureResultCard = ({ label, value }: FeatureResultCardProps) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{formatFeatureNumber(value)}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  label: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  value: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '800',
  },
});