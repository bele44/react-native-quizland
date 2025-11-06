import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useLogin } from '../../hooks/useAuth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  
  const loginMutation = useLogin();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    loginMutation.mutate(
      { email: email.trim(), password },
      {
        onSuccess: () => {
          router.replace('/tabs' as any);
        },
        onError: (error) => {
          Alert.alert(
            'Login Failed',
            'Invalid email or password. Please try again.',
            [{ text: 'OK' }]
          );
        }
      }
    );
  };

  const handleDemoLogin = async () => {
    loginMutation.mutate(
      { 
        email: 'bele@gmail.com', 
        password: 'password' 
      },
      {
        onSuccess: () => {
          router.replace('/tabs' as any);
        },
        onError: (error) => {
          Alert.alert('Demo Login Failed', 'Please try manual login.');
        }
      }
    );
  };

  if (loginMutation.isPending) {
    return <LoadingSpinner text="Signing in..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          className="p-5"
        >
          {/* Header */}
          <View className="items-center mb-10">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
              🧠 Trivia Game
            </Text>
            <Text className="text-base text-gray-600 text-center">
              Welcome back! Sign in to continue
            </Text>
          </View>

          {/* Login Form */}
          <Card className="w-full">
            <View className="space-y-5">
              <Input
                label="Email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                error={errors.email}
              />

              <Input
                label="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors(prev => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                error={errors.password}
                rightIcon={
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Text className="text-lg">
                      {showPassword ? '🙈' : '👁️'}
                    </Text>
                  </TouchableOpacity>
                }
                onRightIconPress={() => setShowPassword(!showPassword)}
              />

              <TouchableOpacity className="self-end mb-6">
                <Text className="text-primary-500 text-sm font-medium">
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              <Button
                title="Sign In"
                onPress={handleLogin}
                variant="secondary"
                //loading={loginMutation.isPending}
                fullWidth
                className="mb-3"
              />

              <Button
                title="Demo Login"
                onPress={handleDemoLogin}
                variant="secondary"
                fullWidth
              />
            </View>
          </Card>

          {/* Footer */}
          <View className="flex-row justify-center items-center mt-6">
            <Text className="text-sm text-gray-600">Don't have an account? </Text>
            <Link href={"/auth/register" as any} asChild>
              <TouchableOpacity>
                <Text className="text-sm text-primary-500 font-semibold">
                  Sign Up
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}