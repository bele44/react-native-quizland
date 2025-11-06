import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    Switch,
    Text,
    TextInput,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useSettingsAPI } from '../../services/apiService';
import { clearAllData, getSettings, saveSettings } from '../../services/storage';

interface SettingsData {
  playerName: string;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  questionsPerGame: number;
  timePerQuestion: number;
}

const DIFFICULTY_OPTIONS = [
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

const QUESTIONS_OPTIONS = [5, 10, 15, 20];
const TIME_OPTIONS = [15, 30, 45, 60];

export default function SettingsScreen() {
  const [settings, setSettings] = useState<SettingsData>({
    playerName: '',
    soundEnabled: true,
    vibrationEnabled: true,
    difficulty: 'medium',
    questionsPerGame: 10,
    timePerQuestion: 30,
  });
  const [loading, setLoading] = useState(false);
  
  // API hooks
  const { getSettings: getSettingsAPI, updateSettings: updateSettingsAPI } = useSettingsAPI();
  const { data: apiSettings, isLoading: apiLoading } = getSettingsAPI();

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    if (apiSettings?.data) {
      setSettings(apiSettings.data);
    }
  }, [apiSettings]);

  const loadSettings = async () => {
    try {
      // Try API first, fallback to local storage
      if (!apiSettings?.data) {
        const savedSettings = await getSettings();
        if (savedSettings) {
          setSettings(savedSettings);
        }
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const handleSaveSettings = async () => {
    if (!settings.playerName.trim()) {
      Alert.alert('Error', 'Please enter a player name');
      return;
    }

    setLoading(true);
    try {
      // Try API first, fallback to local storage
      updateSettingsAPI.mutate(settings, {
        onSuccess: () => {
          Alert.alert('Success', 'Settings saved successfully!');
        },
        onError: async () => {
          // Fallback to local storage
          await saveSettings(settings);
          Alert.alert('Success', 'Settings saved locally!');
        }
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to save settings');
      console.error('Failed to save settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all game data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            try {
              await clearAllData();
              Alert.alert('Success', 'All data cleared successfully!');
              // Reset settings to default
              setSettings({
                playerName: '',
                soundEnabled: true,
                vibrationEnabled: true,
                difficulty: 'medium',
                questionsPerGame: 10,
                timePerQuestion: 30,
              });
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data');
            }
          }
        }
      ]
    );
  };

  const SettingItem = ({ 
    title, 
    description, 
    children 
  }: { 
    title: string; 
    description?: string; 
    children: React.ReactNode 
  }) => (
    <Card className="mx-4 my-1">
      <View className="flex-row justify-between items-center">
        <View className="flex-1 mr-4">
          <Text className="text-base font-semibold text-gray-800">{title}</Text>
          {description && (
            <Text className="text-sm text-gray-600 mt-0.5">{description}</Text>
          )}
        </View>
        {children}
      </View>
    </Card>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-3xl font-bold text-center my-5 text-gray-800">⚙️ Settings</Text>

        {/* Player Settings */}
        <Text className="text-xl font-semibold ml-4 mt-5 mb-2 text-gray-800">Player</Text>
        
        <SettingItem title="Player Name" description="Your display name">
          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-2 text-base bg-white min-w-[150px]"
            value={settings.playerName}
            onChangeText={(text) => setSettings(prev => ({ ...prev, playerName: text }))}
            placeholder="Enter your name"
            maxLength={20}
          />
        </SettingItem>

        {/* Game Settings */}
        <Text className="text-xl font-semibold ml-4 mt-5 mb-2 text-gray-800">Game</Text>
        
        <SettingItem 
          title="Difficulty" 
          description="Choose your challenge level"
        >
          <View className="flex-row flex-wrap gap-2">
            {DIFFICULTY_OPTIONS.map((option) => (
              <Button
                key={option.value}
                title={option.label}
                variant={settings.difficulty === option.value ? 'primary' : 'secondary'}
                onPress={() => setSettings(prev => ({ 
                  ...prev, 
                  difficulty: option.value as 'easy' | 'medium' | 'hard' 
                }))}
                className="px-4 py-2 min-w-[80px]"
              />
            ))}
          </View>
        </SettingItem>

        <SettingItem 
          title="Questions per Game" 
          description="Number of questions in each game"
        >
          <View className="flex-row flex-wrap gap-2">
            {QUESTIONS_OPTIONS.map((count) => (
              <Button
                key={count}
                title={count.toString()}
                variant={settings.questionsPerGame === count ? 'primary' : 'secondary'}
                onPress={() => setSettings(prev => ({ ...prev, questionsPerGame: count }))}
                className="px-3 py-2 min-w-[50px]"
              />
            ))}
          </View>
        </SettingItem>

        <SettingItem 
          title="Time per Question" 
          description="Seconds allowed for each question"
        >
          <View className="flex-row flex-wrap gap-2">
            {TIME_OPTIONS.map((time) => (
              <Button
                key={time}
                title={`${time}s`}
                variant={settings.timePerQuestion === time ? 'primary' : 'secondary'}
                onPress={() => setSettings(prev => ({ ...prev, timePerQuestion: time }))}
                className="px-3 py-2 min-w-[50px]"
              />
            ))}
          </View>
        </SettingItem>

        {/* Audio & Haptics */}
        <Text className="text-xl font-semibold ml-4 mt-5 mb-2 text-gray-800">Audio & Haptics</Text>
        
        <SettingItem 
          title="Sound Effects" 
          description="Play sounds during gameplay"
        >
          <Switch
            value={settings.soundEnabled}
            onValueChange={(value) => setSettings(prev => ({ ...prev, soundEnabled: value }))}
            trackColor={{ false: '#767577', true: '#5D5CDE' }}
            thumbColor={settings.soundEnabled ? '#fff' : '#f4f3f4'}
          />
        </SettingItem>

        <SettingItem 
          title="Vibration" 
          description="Vibrate on correct/incorrect answers"
        >
          <Switch
            value={settings.vibrationEnabled}
            onValueChange={(value) => setSettings(prev => ({ ...prev, vibrationEnabled: value }))}
            trackColor={{ false: '#767577', true: '#5D5CDE' }}
            thumbColor={settings.vibrationEnabled ? '#fff' : '#f4f3f4'}
          />
        </SettingItem>

        {/* Actions */}
        <Text className="text-xl font-semibold ml-4 mt-5 mb-2 text-gray-800">Actions</Text>
        
        <View className="mx-4 gap-3">
          <Button
            title="Save Settings"
            onPress={handleSaveSettings}
            loading={loading}
            className="mb-2"
          />
          
          <Button
            title="Clear All Data"
            onPress={handleClearData}
            variant="danger"
            className="mt-2"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
