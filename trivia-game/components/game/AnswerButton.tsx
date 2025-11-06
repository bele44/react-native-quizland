import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity } from 'react-native';
import { cn } from '../utils/cn';

interface AnswerButtonProps {
  text: string;
  onPress: () => void;
  isSelected?: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function AnswerButton({
  text,
  onPress,
  isSelected,
  isCorrect,
  isWrong,
  disabled = false,
  className,
}: AnswerButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isCorrect || isWrong) {
      // Pulse animation for feedback
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isCorrect, isWrong, scaleAnim]);

  const getButtonClasses = () => {
    if (disabled) {
      return 'bg-gray-100 border-gray-200';
    }
    if (isCorrect) {
      return 'bg-success-500 border-success-500';
    }
    if (isWrong) {
      return 'bg-error-500 border-error-500';
    }
    if (isSelected) {
      return 'bg-primary-500 border-primary-500';
    }
    return 'bg-white border-gray-300 hover:border-primary-300';
  };

  const getInlineStyles = () => {
    const baseStyle = {
      borderRadius: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    };

    if (disabled) {
      return { ...baseStyle, backgroundColor: '#f3f4f6', borderWidth: 1, borderColor: '#e5e7eb' };
    }
    if (isCorrect) {
      return { ...baseStyle, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#22c55e' };
    }
    if (isWrong) {
      return { ...baseStyle, backgroundColor: '#ef4444', borderWidth: 2, borderColor: '#ef4444' };
    }
    if (isSelected) {
      return { ...baseStyle, backgroundColor: '#5D5CDE', borderWidth: 2, borderColor: '#5D5CDE' };
    }
    return { ...baseStyle, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d5db' };
  };

  const getTextClasses = () => {
    if (disabled) {
      return 'text-gray-400';
    }
    if (isCorrect || isWrong || isSelected) {
      return 'text-white font-semibold';
    }
    return 'text-gray-800';
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], opacity: opacityAnim }}>
      <TouchableOpacity
        style={getInlineStyles()}
        className={cn(
          'flex-row items-center justify-between p-4 rounded-xl border-2 shadow-soft',
          getButtonClasses(),
          className
        )}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
      >
        <Text
          style={{
            color: disabled ? '#9ca3af' : 
                   (isCorrect || isWrong || isSelected) ? '#ffffff' : '#1f2937'
          }}
          className={cn(
            'flex-1 text-base leading-6',
            getTextClasses()
          )}
        >
          {text}
        </Text>
        {(isCorrect || isWrong) && (
          <Text className="text-lg font-bold text-white ml-2">
            {isCorrect ? '✓' : '✗'}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}