import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useGameAPI } from '../../services/apiService';
import { getLeaderboard } from '../../services/storage';
import { Player } from '../../types/game';

interface LeaderboardItemProps {
  player: Player;
  rank: number;
}

function LeaderboardItem({ player, rank }: LeaderboardItemProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${rank}.`;
    }
  };

  return (
    <Card className="mx-4 my-1">
      <View className="flex-row items-center">
        <View className="w-12 items-center">
          <Text className="text-xl font-bold">{getRankIcon(rank)}</Text>
        </View>
        <View className="flex-1 ml-3">
          <Text className="text-lg font-semibold text-gray-800">{player.name}</Text>
          <Text className="text-sm text-gray-600 mt-0.5">{player.gamesPlayed} games played</Text>
        </View>
        <View className="items-center">
          <Text className="text-xl font-bold text-indigo-600">{player.score}</Text>
          <Text className="text-xs text-gray-600">points</Text>
        </View>
      </View>
    </Card>
  );
}

export default function LeaderboardScreen() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  
  // API hooks
  const { getLeaderboard: getLeaderboardAPI } = useGameAPI();
  const { data: leaderboardData, isLoading: loading, refetch } = getLeaderboardAPI();

  useEffect(() => {
    if (leaderboardData?.data) {
      setPlayers(leaderboardData.data);
    }
  }, [leaderboardData]);

  const loadLeaderboard = async () => {
    try {
      // Try API first, fallback to local storage
      await refetch();
      if (!leaderboardData?.data) {
        const localData = await getLeaderboard();
        setPlayers(localData);
      }
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      // Fallback to local storage
      const localData = await getLeaderboard();
      setPlayers(localData);
    } finally {
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadLeaderboard();
  };

  if (loading) {
    return <LoadingSpinner text="Loading leaderboard..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Text className="text-3xl font-bold text-center my-5 text-gray-800">🏆 Leaderboard</Text>
      
      {players.length === 0 ? (
        <View className="flex-1 justify-center items-center p-10">
          <Text className="text-xl font-semibold text-gray-600 mb-2">No players yet!</Text>
          <Text className="text-base text-gray-500 text-center">Play a game to appear on the leaderboard</Text>
        </View>
      ) : (
        <FlatList
          data={players}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <LeaderboardItem player={item} rank={index + 1} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
