import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { cn } from '../utils/cn';

interface ProgressBarProps {
  current: number;
  total: number;
  showPercentage?: boolean;
  color?: string;
  height?: number;
  className?: string;
}

export default function ProgressBar({
  current,
  total,
  showPercentage = false,
  color = '#5D5CDE',
  height = 8,
  className,
}: ProgressBarProps) {
  const progress = (current / total) * 100;
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress, animatedWidth]);

  return (
    <View className={cn('px-4 mb-4', className)}>
      <View
        className="bg-gray-200 rounded-full overflow-hidden mb-2"
        style={{ height }}
      >
        <Animated.View
          className="rounded-full"
          style={{
            width: animatedWidth.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
              extrapolate: 'clamp',
            }),
            backgroundColor: color,
            height: height - 2,
          }}
        />
      </View>
      <View className="flex-row justify-between items-center">
        <Text className="text-sm font-medium text-gray-700">
          Question {current} of {total}
        </Text>
        {showPercentage && (
          <Text className="text-sm font-semibold text-primary-500">
            {Math.round(progress)}%
          </Text>
        )}
      </View>
    </View>
  );
}