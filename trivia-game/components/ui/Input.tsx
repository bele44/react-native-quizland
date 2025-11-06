import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { cn } from '../utils/cn';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
}

export default function Input({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  disabled = false,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoCorrect = true,
  className,
  inputClassName,
  labelClassName,
  errorClassName,
  leftIcon,
  rightIcon,
  onRightIconPress,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const getInputClasses = () => {
    const baseClasses = 'border rounded-xl px-4 py-3 text-base bg-white';
    
    if (disabled) {
      return cn(baseClasses, 'border-gray-200 bg-gray-50 text-gray-400');
    }
    
    if (error) {
      return cn(baseClasses, 'border-error-500 focus:border-error-500');
    }
    
    if (isFocused) {
      return cn(baseClasses, 'border-primary-500 focus:border-primary-500');
    }
    
    return cn(baseClasses, 'border-gray-300 focus:border-primary-500');
  };

  return (
    <View className={cn('w-full', className)}>
      {label && (
        <Text className={cn(
          'text-sm font-medium text-gray-700 mb-2',
          labelClassName
        )}>
          {label}
        </Text>
      )}
      
      <View className="relative">
        {leftIcon && (
          <View className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
            {leftIcon}
          </View>
        )}
        
        <TextInput
          className={cn(
            getInputClasses(),
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            inputClassName
          )}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          editable={!disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        
        {rightIcon && (
          <TouchableOpacity
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10"
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      
      {error && (
        <Text className={cn(
          'text-sm text-error-500 mt-1',
          errorClassName
        )}>
          {error}
        </Text>
      )}
    </View>
  );
}
