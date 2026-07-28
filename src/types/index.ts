export type FeatureCoinOption = {
  id: string;
  name: string;
};

export type FeatureCalculateRequest = {
  coin: string;
  amount: number;
  discount: number;
};

export type FeatureCalculateResponse = {
  result: number;
};

export type FeatureCopy = {
  title: string;
  description: string;
  coinLabel: string;
  amountLabel: string;
  discountLabel: string;
  storeLabel: string;
  resultLabel: string;
  calculateLabel: string;
  retryLabel: string;
  selectCoinLabel: string;
};

export type FeatureServiceSelection = {
  options: FeatureCoinOption[];
  selectedCoin: FeatureCoinOption | null;
};

export type FeatureServices = {
  fetchCoins: () => Promise<FeatureCoinOption[]>;
  calculate: (request: FeatureCalculateRequest) => Promise<FeatureCalculateResponse>;
  pickCoin?: (
    selection: FeatureServiceSelection,
  ) => Promise<FeatureCoinOption | null> | FeatureCoinOption | null;
};

export type FeatureConfig = {
  copy: FeatureCopy;
  services: FeatureServices;
};

export type FeatureFormValues = {
  coin: string;
  amount: string;
  discount: string;
};

export type FeatureNavigatorProps = {
  config: FeatureConfig;
};

export type FeatureScreenProps = {
  config: FeatureConfig;
};