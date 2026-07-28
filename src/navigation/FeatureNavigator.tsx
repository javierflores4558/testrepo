import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';

import { FEATURE_SCREEN_NAME } from '../constants';
import { FeatureNavigatorProps } from '../types';
import { FeatureScreen } from '../screens/FeatureScreen';

const Stack = createStackNavigator<Record<string, undefined>>();

export const FeatureNavigator = ({ config }: FeatureNavigatorProps) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        component={() => <FeatureScreen config={config} />}
        name={FEATURE_SCREEN_NAME}
      />
    </Stack.Navigator>
  );
};