import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useRegister } from '../../hooks/useAuth';

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const registerMutation = useRegister();
  const isLoading = registerMutation.isPending;

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    registerMutation.mutate(
      { 
        name: formData.name.trim(), 
        email: formData.email.trim(), 
        password: formData.password 
      },
      {
        onSuccess: () => {
          router.replace('/tabs' as any);
        },
        onError: (error: any) => {
          Alert.alert(
            'Registration Failed',
            'Unable to create account. Please try again.',
            [{ text: 'OK' }]
          );
        }
      }
    );
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Creating account..." />;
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
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-gray-800 mb-2">🧠 Create Account</Text>
            <Text className="text-base text-gray-600 text-center">Join the trivia challenge!</Text>
          </View>

          <View className="bg-white p-6 rounded-2xl shadow-sm">
            <View className="mb-5">
              <Text className="text-base font-semibold text-gray-700 mb-2">Full Name</Text>
              <TextInput
                className={`border border-gray-300 rounded-xl px-4 py-3 text-base bg-white ${errors.name ? 'border-red-500' : ''}`}
                placeholder="Enter your full name"
                value={formData.name}
                onChangeText={(text) => updateField('name', text)}
                autoCapitalize="words"
                autoCorrect={false}
              />
              {errors.name && <Text className="text-red-500 text-sm mt-1">{errors.name}</Text>}
            </View>

            <View className="mb-5">
              <Text className="text-base font-semibold text-gray-700 mb-2">Email</Text>
              <TextInput
                className={`border border-gray-300 rounded-xl px-4 py-3 text-base bg-white ${errors.email ? 'border-red-500' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(text) => updateField('email', text)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {errors.email && <Text className="text-red-500 text-sm mt-1">{errors.email}</Text>}
            </View>

            <View className="mb-5">
              <Text className="text-base font-semibold text-gray-700 mb-2">Password</Text>
              <View className="flex-row items-center border border-gray-300 rounded-xl bg-white">
                <TextInput
                  className={`flex-1 px-4 py-3 text-base ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Create a password"
                  value={formData.password}
                  onChangeText={(text) => updateField('password', text)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  className="p-3"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Text className="text-lg">{showPassword ? '🙈' : '👁️'}</Text>
                </TouchableOpacity>
              </View>
              {errors.password && <Text className="text-red-500 text-sm mt-1">{errors.password}</Text>}
              <Text className="text-gray-500 text-xs mt-1">
                Must contain uppercase, lowercase, and number
              </Text>
            </View>

            <View className="mb-5">
              <Text className="text-base font-semibold text-gray-700 mb-2">Confirm Password</Text>
              <View className="flex-row items-center border border-gray-300 rounded-xl bg-white">
                <TextInput
                  className={`flex-1 px-4 py-3 text-base ${errors.confirmPassword ? 'border-red-500' : ''}`}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChangeText={(text) => updateField('confirmPassword', text)}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  className="p-3"
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <Text className="text-lg">{showConfirmPassword ? '🙈' : '👁️'}</Text>
                </TouchableOpacity>
              </View>
              {errors.confirmPassword && (
                <Text className="text-red-500 text-sm mt-1">{errors.confirmPassword}</Text>
              )}
            </View>

            <Button
              title="Create Account"
              onPress={handleRegister}
              loading={isLoading}
              className="mb-4"
            />

            <View className="items-center">
              <Text className="text-xs text-gray-500 text-center leading-5">
                By creating an account, you agree to our{' '}
                <Text className="text-primary-500">Terms of Service</Text> and{' '}
                <Text className="text-primary-500">Privacy Policy</Text>
              </Text>
            </View>
          </View>

          <View className="flex-row justify-center items-center mt-6">
            <Text className="text-sm text-gray-600">Already have an account? </Text>
            <Link href={"/auth/login" as any} asChild>
              <TouchableOpacity>
                <Text className="text-sm text-primary-500 font-semibold">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}