import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  normalizeAmountInput,
  parseAmountInput,
  parseDiscountInput,
} from '../services/formatters';
import {
  FeatureCalculateResponse,
  FeatureCoinOption,
  FeatureConfig,
  FeatureFormValues,
} from '../types';

type FeatureFieldErrors = Partial<Record<keyof FeatureFormValues, string>>;

const createInitialValues = (): FeatureFormValues => ({
  coin: '',
  amount: '',
  discount: '0',
});

const validateValues = (
  values: FeatureFormValues,
  copy: FeatureConfig['copy'],
): FeatureFieldErrors => {
  const nextErrors: FeatureFieldErrors = {};

  if (!values.coin.trim()) {
    nextErrors.coin = copy.coinLabel;
  }

  if (!values.amount.trim()) {
    nextErrors.amount = copy.amountLabel;
  }

  if (!values.discount.trim()) {
    nextErrors.discount = copy.discountLabel;
  }

  return nextErrors;
};

export const useFeatureCalculator = (config: FeatureConfig) => {
  const [values, setValues] = useState<FeatureFormValues>(createInitialValues());
  const [errors, setErrors] = useState<FeatureFieldErrors>({});
  const [coinOptions, setCoinOptions] = useState<FeatureCoinOption[]>([]);
  const [selectedCoin, setSelectedCoin] = useState<FeatureCoinOption | null>(null);
  const [result, setResult] = useState<FeatureCalculateResponse | null>(null);
  const [isLoadingCoins, setIsLoadingCoins] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadCoins = async () => {
      setIsLoadingCoins(true);

      try {
        const response = await config.services.fetchCoins();

        if (isActive) {
          setCoinOptions(response);
        }
      } finally {
        if (isActive) {
          setIsLoadingCoins(false);
        }
      }
    };

    void loadCoins();

    return () => {
      isActive = false;
    };
  }, [config.services]);

  const isValid = useMemo(
    () => Object.keys(validateValues(values, config.copy)).length === 0,
    [config.copy, values],
  );

  const setField = useCallback((field: keyof FeatureFormValues, rawValue: string) => {
    const nextValue = field === 'amount' ? normalizeAmountInput(rawValue) : rawValue;

    setValues((currentValues) => ({
      ...currentValues,
      [field]: nextValue,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
    }));
  }, []);

  const selectCoin = useCallback(async () => {
    if (!config.services.pickCoin) {
      return;
    }

    const nextCoin = await config.services.pickCoin({
      options: coinOptions,
      selectedCoin,
    });

    if (!nextCoin) {
      return;
    }

    setSelectedCoin(nextCoin);
    setValues((currentValues) => ({
      ...currentValues,
      coin: nextCoin.id,
    }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      coin: undefined,
    }));
  }, [coinOptions, config.services, selectedCoin]);

  const submit = useCallback(async () => {
    const nextErrors = validateValues(values, config.copy);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsCalculating(true);

    try {
      const response = await config.services.calculate({
        coin: values.coin,
        amount: parseAmountInput(values.amount),
        discount: parseDiscountInput(values.discount),
      });

      setResult(response);
    } finally {
      setIsCalculating(false);
    }
  }, [config.copy, config.services, values]);

  const resetResult = () => {
    setResult(null);
  };

  return {
    values,
    errors,
    isValid,
    isLoadingCoins,
    isCalculating,
    coinOptions,
    selectedCoin,
    result,
    submit,
    selectCoin,
    resetResult,
    setField,
  };
};