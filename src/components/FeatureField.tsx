import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

type FeatureFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  error?: string;
  editable?: boolean;
  onChangeText?: (value: string) => void;
  onPress?: () => void;
  actionLabel?: string;
  keyboardType?: TextInputProps['keyboardType'];
  testID?: string;
};

export const FeatureField = ({
  label,
  value,
  placeholder,
  error,
  editable = true,
  onChangeText,
  onPress,
  actionLabel,
  keyboardType = 'default',
  testID,
}: FeatureFieldProps) => {
  return (
    <View style={styles.wrapper} testID={testID}>
      <Text style={styles.label}>{label}</Text>
      {onPress && !editable ? (
        <Pressable onPress={onPress} style={styles.selectField}>
          <Text style={[styles.value, !value ? styles.placeholder : undefined]}>
            {value || placeholder}
          </Text>
          {actionLabel ? <Text style={styles.action}>{actionLabel}</Text> : null}
        </Pressable>
      ) : (
        <TextInput
          value={value}
          placeholder={placeholder}
          keyboardType={keyboardType}
          editable={editable}
          onChangeText={onChangeText}
          style={[styles.input, error ? styles.inputError : undefined]}
        />
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    borderColor: '#D1D5DB',
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 52,
    paddingHorizontal: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#DC2626',
  },
  selectField: {
    alignItems: 'center',
    borderColor: '#D1D5DB',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  value: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  placeholder: {
    color: '#9CA3AF',
  },
  action: {
    color: '#B91C1C',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 12,
    textTransform: 'uppercase',
  },
  error: {
    color: '#DC2626',
    fontSize: 12,
  },
});