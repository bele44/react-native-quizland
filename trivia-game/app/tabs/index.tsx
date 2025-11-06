import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressBar from '../../components/game/ProgressBar';
import QuestionCard from '../../components/game/QuestionCard';
import ScoreDisplay from '../../components/game/ScoreDisplay';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useLogout } from '../../hooks/useAuth';
import { useGameActions, useGameState, useStartGame, useSubmitGameResult } from '../../hooks/useGame';
import { useGameAPI } from '../../services/apiService';
import { useAuthStore } from '../../stores/authStore';
import { useSettingsStore } from '../../stores/settingsStore';

export default function GameScreen() {
  const { user, isAuthenticated } = useAuthStore();
  const logoutMutation = useLogout();
  const { settings } = useSettingsStore();
  const gameState = useGameState();
  const { answerQuestion, nextQuestion, endGame } = useGameActions();
  const startGameMutation = useStartGame();
  const submitResultMutation = useSubmitGameResult();
  
  // API hooks
  const { getQuestions, submitScore } = useGameAPI();

  const [selectedAnswer, setSelectedAnswer] = useState<number | undefined>();
  const [showAnswer, setShowAnswer] = useState(false);

  const handleStartGame = async () => {
    try {
      await startGameMutation.mutateAsync({
        category: settings.category,
        difficulty: settings.difficulty,
        count: settings.questionsPerGame,
      });
      setSelectedAnswer(undefined);
      setShowAnswer(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to load questions. Please try again.');
    }
  };

  const handleAnswerSelect = async (answerIndex: number) => {
    if (selectedAnswer !== undefined) return;
    
    setSelectedAnswer(answerIndex);
    setShowAnswer(true);

    const currentQuestion = gameState.questions[gameState.currentQuestion];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    answerQuestion(answerIndex, isCorrect);

    setTimeout(() => {
      if (gameState.currentQuestion < gameState.questions.length - 1) {
        nextQuestion();
        setSelectedAnswer(undefined);
        setShowAnswer(false);
      } else {
        handleGameEnd();
      }
    }, 2000);
  };

  const handleGameEnd = async () => {
    try {
      endGame();
      
      const result = {
        score: gameState.score,
        totalQuestions: gameState.questions.length,
        correctAnswers: Math.floor(gameState.score / 10),
        timeSpent: 300,
        category: settings.category,
        difficulty: settings.difficulty,
        completedAt: new Date().toISOString(),
      };

      await submitResultMutation.mutateAsync(result);
      Alert.alert('Game Over!', `Your final score: ${gameState.score}`);
    } catch (error) {
      console.error('Failed to submit game result:', error);
      Alert.alert('Game Over!', `Your final score: ${gameState.score}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      router.replace('/auth/login' as any);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 justify-center items-center px-5">
          <Card className="w-full max-w-sm">
            <Text className="text-lg text-center text-gray-600 mb-6">
              Please sign in to play
            </Text>
            <Button 
              title="Go to Login" 
              onPress={() => router.replace('/auth/login' as any)}
              fullWidth
            />
          </Card>
        </View>
      </SafeAreaView>
    );
  }

  if (startGameMutation.isPending) {
    return <LoadingSpinner text="Loading questions..." />;
  }

  if (!gameState.isGameActive) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1">
          {/* Welcome Header */}
          <Card className="mx-4 mt-4">
            <View className="flex-row justify-between items-center">
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">
                  Welcome, {user?.name}! 👋
                </Text>
                <Text className="text-sm text-gray-500 mt-1">
                  Ready for a challenge?
                </Text>
              </View>
              <Button 
                title="Logout" 
                onPress={handleLogout} 
                variant="secondary" 
                size="sm"
              />
            </View>
          </Card>

          {/* Game Settings Preview */}
          <Card className="mx-4 mt-4">
            <Text className="text-base font-semibold text-gray-800 mb-3">
              Game Settings
            </Text>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Difficulty:</Text>
                <Text className="font-medium text-gray-800 capitalize">
                  {settings.difficulty}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Questions:</Text>
                <Text className="font-medium text-gray-800">
                  {settings.questionsPerGame}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Category:</Text>
                <Text className="font-medium text-gray-800 capitalize">
                  {settings.category}
                </Text>
              </View>
            </View>
          </Card>

          {/* Start Game Button */}
          <View className="flex-1 justify-center px-4">
            <Button 
              title="Start New Game" 
              onPress={handleStartGame}
              size="lg"
              fullWidth
            
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = gameState.questions[gameState.currentQuestion];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScoreDisplay score={gameState.score} />
      <ProgressBar 
        current={gameState.currentQuestion + 1} 
        total={gameState.questions.length}
        showPercentage
      />
      
      {currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          onAnswerSelect={handleAnswerSelect}
          selectedAnswer={selectedAnswer}
          showCorrectAnswer={showAnswer}
          questionNumber={gameState.currentQuestion + 1}
          totalQuestions={gameState.questions.length}
        />
      )}
    </SafeAreaView>
  );
}