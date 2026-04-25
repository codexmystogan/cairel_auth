import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setGeneralError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await login({
        email,
        password,
      });

      setErrors({});
      setGeneralError(null);
    } catch (err: any) {
      if (err.response?.status === 422) {
        const responseData = err.response.data;

        if (responseData.errors) {
          setErrors(responseData.errors);
          setGeneralError(null);
        } else if (responseData.message) {
          setErrors({});
          setGeneralError(responseData.message);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-center px-6 bg-white">
          <View className="items-center mb-12">
           
            <Text className="text-3xl font-bold text-gray-900">Welcome Back</Text>
            <Text className="text-gray-500 mt-2 text-center">
              Sign in to your account to continue
            </Text>
          </View>

          <View className="space-y-4">
            {generalError && (
              <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-2">
                <Text className="text-red-600 text-sm text-center font-medium">
                  {generalError}
                </Text>
              </View>
            )}
            

            <View>
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Email Address
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                className={`h-14 px-4 border rounded-xl bg-gray-50 text-gray-900 ${
                  errors.email ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="john@example.com"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.email[0]}
                </Text>
              )}
            </View>
            

            <View>
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                className={`h-14 px-4 border rounded-xl bg-gray-50 text-gray-900 ${
                  errors.password ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="Enter your password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.password[0]}
                </Text>
              )}
            </View>
            
   
            <TouchableOpacity className="items-end">
              <Text className="text-blue-600 text-sm font-semibold">
                Forgot Password?
              </Text>
            </TouchableOpacity>
            

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className={`h-14 rounded-xl items-center justify-center mt-4 shadow-sm ${
                loading ? "bg-blue-400" : "bg-blue-500"
              }`}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-base">Sign In</Text>
              )}
            </TouchableOpacity>


            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-600">Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/register")}>
                <Text className="text-blue-600 font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}