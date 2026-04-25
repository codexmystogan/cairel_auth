import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";

export default function Login() {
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
    <View className="flex-1 items-center justify-center p-4 bg-gray-50">
      <View className="bg-white shadow-md rounded-lg p-4 w-full gap-3">
        <Text className="text-xl font-bold text-center text-gray-800">Login</Text>
        
        {generalError && (
          <Text className="text-red-500 text-sm text-center">
            {generalError}
          </Text>
        )}
        
        <TextInput
          value={email}
          onChangeText={setEmail}
          className="h-12 px-4 border border-gray-300 rounded-lg bg-gray-50"
          placeholder="Enter your email"
          placeholderTextColor="#9CA3AF"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && (
          <Text className="text-red-500 text-sm ml-1">
            {errors.email[0]}
          </Text>
        )}
        
        <TextInput
          value={password}
          onChangeText={setPassword}
          className="h-12 px-4 border border-gray-300 rounded-lg bg-gray-50"
          placeholder="Enter your password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
        />
        {errors.password && (
          <Text className="text-red-500 text-sm ml-1">
            {errors.password[0]}
          </Text>
        )}
        
        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          className={`h-12 rounded-lg items-center justify-center mt-2 ${
            loading ? "bg-blue-400" : "bg-blue-500"
          }`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold">Login</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}