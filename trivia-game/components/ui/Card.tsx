import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { cn } from '../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined' | 'flat';
  padding?: 'sm' | 'md' | 'lg';
  margin?: 'sm' | 'md' | 'lg' | 'none';
}

export default function Card({
  children,
  className,
  onPress,
  variant = 'default',
  padding = 'md',
  margin = 'md',
}: CardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'elevated':
        return 'bg-white shadow-medium';
      case 'outlined':
        return 'bg-white border border-gray-200';
      case 'flat':
        return 'bg-white';
      default:
        return 'bg-white shadow-soft';
    }
  };

  const getPaddingClasses = () => {
    switch (padding) {
      case 'sm':
        return 'p-3';
      case 'lg':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  const getMarginClasses = () => {
    switch (margin) {
      case 'sm':
        return 'm-2';
      case 'lg':
        return 'm-6';
      case 'none':
        return 'm-0';
      default:
        return 'm-4';
    }
  };

  const baseClasses = cn(
    'rounded-2xl',
    getVariantClasses(),
    getPaddingClasses(),
    getMarginClasses(),
    className
  );

  if (onPress) {
    return (
      <TouchableOpacity
        className={baseClasses}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View className={baseClasses}>
      {children}
    </View>
  );
}