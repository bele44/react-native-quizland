import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { cn } from '../utils/cn';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  textClassName?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className,
  textClassName,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary-500 active:bg-primary-600';
      case 'secondary':
        return 'bg-gray-100 active:bg-gray-200 border border-gray-300';
      case 'danger':
        return 'bg-error-500 active:bg-error-600';
      case 'success':
        return 'bg-success-500 active:bg-success-600';
      case 'outline':
        return 'bg-transparent border-2 border-primary-500 active:bg-primary-50';
      default:
        return 'bg-primary-500 active:bg-primary-600';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2 min-h-[36px]';
      case 'lg':
        return 'px-8 py-4 min-h-[56px]';
      default:
        return 'px-6 py-3 min-h-[48px]';
    }
  };

  const getTextVariantClasses = () => {
    switch (variant) {
      case 'outline':
        return 'text-primary-500';
      case 'secondary':
        return 'text-gray-700';
      default:
        return 'text-white';
    }
  };

  const getTextSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  const getDisabledClasses = () => {
    if (disabled || loading) {
      return 'opacity-50';
    }
    return '';
  };

  return (
    <TouchableOpacity
      className={cn(
        'flex-row items-center justify-center rounded-xl shadow-soft',
        getVariantClasses(),
        getSizeClasses(),
        getDisabledClasses(),
        fullWidth && 'w-full',
        className
      )}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'secondary' || variant === 'outline' ? '#5D5CDE' : '#FFFFFF'} 
          size="small"
        />
      ) : (
        <>
          {icon && <>{icon} </>}
          <Text
            className={cn(
              'font-semibold text-center',
              getTextVariantClasses(),
              getTextSizeClasses(),
              textClassName
            )}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}