import React from 'react';
import { Text, View } from 'react-native';
import { Question } from '../../types/game';
import Card from '../ui/Card';
import { cn } from '../utils/cn';
import AnswerButton from './AnswerButton';

interface QuestionCardProps {
  question: Question;
  onAnswerSelect: (answerIndex: number) => void;
  selectedAnswer?: number;
  showCorrectAnswer?: boolean;
  questionNumber?: number;
  totalQuestions?: number;
  className?: string;
}

export default function QuestionCard({
  question,
  onAnswerSelect,
  selectedAnswer,
  showCorrectAnswer,
  questionNumber,
  totalQuestions,
  className,
}: QuestionCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-success-500';
      case 'medium':
        return 'bg-warning-500';
      case 'hard':
        return 'bg-error-500';
      default:
        return 'bg-primary-500';
    }
  };

  return (
    <Card variant="elevated" className={cn('mx-4', className)}>
      {/* Question Header */}
      <View className="mb-4">
        {questionNumber && totalQuestions && (
          <Text className="text-sm text-gray-500 text-center mb-2">
            Question {questionNumber} of {totalQuestions}
          </Text>
        )}
        <View className="flex-row justify-between items-center">
          <Text className="text-base font-semibold text-gray-800">
            {question.category}
          </Text>
          <View className={cn(
            'px-3 py-1 rounded-full',
            getDifficultyColor(question.difficulty)
          )}>
            <Text className="text-xs font-bold text-white uppercase">
              {question.difficulty}
            </Text>
          </View>
        </View>
      </View>

      {/* Question Text */}
      <Text className="text-xl font-semibold text-center text-gray-800 mb-6 leading-7">
        {question.question}
      </Text>

      {/* Answer Options */}
      <View className="space-y-3">
        {question.options.map((option, index) => (
          <AnswerButton
            key={index}
            text={option}
            onPress={() => onAnswerSelect(index)}
            isSelected={selectedAnswer === index}
            isCorrect={showCorrectAnswer && index === question.correctAnswer}
            isWrong={showCorrectAnswer && selectedAnswer === index && index !== question.correctAnswer}
            disabled={showCorrectAnswer}
          />
        ))}
      </View>
    </Card>
  );
}