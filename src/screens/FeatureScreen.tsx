import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { FeatureField } from '../components/FeatureField';
import { FeatureResultCard } from '../components/FeatureResultCard';
import { useFeatureCalculator } from '../hooks/useFeatureCalculator';
import { FeatureScreenProps } from '../types';

export const FeatureScreen = ({ config }: FeatureScreenProps) => {
  const {
    values,
    errors,
    isValid,
    isLoadingCoins,
    isCalculating,
    result,
    submit,
    selectCoin,
    setField,
  } = useFeatureCalculator(config);

  const canSelectCoin = Boolean(config.services.pickCoin);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{config.copy.title}</Text>
        <Text style={styles.description}>{config.copy.description}</Text>
      </View>

      <View style={styles.form}>
        <FeatureField
          label={config.copy.coinLabel}
          value={values.coin}
          placeholder={canSelectCoin ? config.copy.selectCoinLabel : config.copy.coinLabel}
          editable={!canSelectCoin}
          onPress={canSelectCoin ? selectCoin : undefined}
          actionLabel={canSelectCoin ? config.copy.selectCoinLabel : undefined}
          error={errors.coin}
          onChangeText={(value) => setField('coin', value)}
          testID="feature-coin"
        />

        <FeatureField
          label={config.copy.amountLabel}
          value={values.amount}
          placeholder="0"
          keyboardType="number-pad"
          error={errors.amount}
          onChangeText={(value) => setField('amount', value)}
          testID="feature-amount"
        />

        <FeatureField
          label={config.copy.discountLabel}
          value={values.discount}
          placeholder="0"
          keyboardType="number-pad"
          error={errors.discount}
          onChangeText={(value) => setField('discount', value)}
          testID="feature-discount"
        />

        <View style={styles.resultContainer}>
          <Text style={styles.sectionLabel}>{config.copy.storeLabel}</Text>

          {isLoadingCoins ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color="#B91C1C" />
              <Text style={styles.loadingText}>Loading options</Text>
            </View>
          ) : null}

          {result ? (
            <FeatureResultCard label={config.copy.resultLabel} value={result.result} />
          ) : null}
        </View>
      </View>

      <View style={styles.footer}>
        <Text
          style={[styles.button, !isValid || isCalculating ? styles.buttonDisabled : undefined]}
          onPress={!isValid || isCalculating ? undefined : submit}
        >
          {isCalculating
            ? config.copy.calculateLabel
            : result
              ? config.copy.retryLabel
              : config.copy.calculateLabel}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    gap: 18,
  },
  header: {
    gap: 8,
  },
  title: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '800',
  },
  description: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 20,
  },
  form: {
    gap: 16,
  },
  sectionLabel: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },
  resultContainer: {
    minHeight: 70,
  },
  loadingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  loadingText: {
    color: '#6B7280',
    fontSize: 13,
  },
  footer: {
    marginTop: 'auto',
  },
  button: {
    backgroundColor: '#B91C1C',
    borderRadius: 16,
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    overflow: 'hidden',
    paddingVertical: 16,
    textAlign: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#E5E7EB',
    color: '#9CA3AF',
  },
});