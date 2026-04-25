import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, Image, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

export default function Register() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<any>(null);
  const [errors, setErrors] = useState<any>({});

  const handleLogin = async () => {
    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
        password_confirmation,
        image: image?.file,
      });

      setErrors({});
      router.push("/login");
    } catch (err: any) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };
  
  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const removeImage = () => {
    setImage(null);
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
        <View className="flex-1 px-6 py-12 bg-white">

          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-gray-900">Create Account</Text>
            <Text className="text-gray-500 mt-2 text-center">
              Join us today and get started
            </Text>
          </View>


          <View className="space-y-4">
            <View>
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Full Name
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                className={`h-14 px-4 border rounded-xl bg-gray-50 text-gray-900 ${
                  errors.name ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="Juan Dela Cagas"
                placeholderTextColor="#9CA3AF"
              />
              {errors.name && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.name[0]}
                </Text>
              )}
            </View>
            
   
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
                placeholder="juan@occ.edu.ph"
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
                placeholder="Create a password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.password[0]}
                </Text>
              )}
            </View>
            
     
            <View>
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Confirm Password
              </Text>
              <TextInput
                value={password_confirmation}
                onChangeText={setPasswordConfirmation}
                className={`h-14 px-4 border rounded-xl bg-gray-50 text-gray-900 ${
                  errors.password_confirmation ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="Confirm your password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
              />
              {errors.password_confirmation && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.password_confirmation[0]}
                </Text>
              )}
            </View>
            

            <View>
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Profile Picture 
              </Text>
              {!image ? (
                <TouchableOpacity
                  onPress={pickImage}
                  className="h-32 border-2 border-dashed border-gray-300 rounded-xl items-center justify-center bg-gray-50"
                >
                  <View className="items-center">
                    
                    <Text className="text-blue-600 font-semibold text-sm">
                      Browse Image
                    </Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <View className="relative">
                  <Image
                    className="h-48 rounded-xl"
                    source={{
                      uri: image.uri,
                    }}
                  />
                  <TouchableOpacity
                    onPress={removeImage}
                    className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full items-center justify-center shadow-lg"
                  >
                    <Text className="text-white font-bold text-lg">×</Text>
                  </TouchableOpacity>
                </View>
              )}
              {errors.image && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.image[0]}
                </Text>
              )}
            </View>
            
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className={`h-14 rounded-xl items-center justify-center mt-6 shadow-sm ${
                loading ? "bg-blue-400" : "bg-blue-500"
              }`}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-base">Create Account</Text>
              )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6 pb-6">
              <Text className="text-gray-600">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text className="text-blue-600 font-semibold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
