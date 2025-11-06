import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { cn } from '../utils/cn';

interface ScoreDisplayProps {
  score: number;
  className?: string;
  animated?: boolean;
}

export default function ScoreDisplay({ 
  score, 
  className,
  animated = true 
}: ScoreDisplayProps) {
  const animatedScore = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(animatedScore, {
        toValue: score,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      animatedScore.setValue(score);
    }
  }, [score, animated, animatedScore]);

  return (
    <View className={cn(
      'bg-primary-500 rounded-xl px-6 py-4 mx-4 shadow-medium',
      className
    )}>
      <View className="items-center">
        <Text className="text-white text-sm font-medium mb-1">
          Score
        </Text>
        <Animated.Text
          className="text-white text-2xl font-bold"
        >
          {score}
        </Animated.Text>
      </View>
    </View>
  );
}