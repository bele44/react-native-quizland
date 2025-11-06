import { ActivityIndicator, Text, View } from 'react-native';

interface LoadingSpinnerProps {
  text?: string;
  size?: 'small' | 'large';
}

export default function LoadingSpinner({ text, size = 'large' }: LoadingSpinnerProps) {
  return (
    <View className="flex-1 justify-center items-center p-5">
      <ActivityIndicator size={size} color="#5D5CDE" />
      {text && <Text className="mt-4 text-base text-gray-600 text-center">{text}</Text>}
    </View>
  );
}