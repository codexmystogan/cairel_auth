import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

export default function Register() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");

  const [image, setImage] = useState<any>(null);
  const [errors, setErrors] = useState<any>({});

  const handleLogin = async () => {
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

  return (
    <View className="flex-1 items-center justify-center p-4 bg-gray-50">
      <View className="bg-white shadow-md rounded-lg p-4 w-full gap-3">
        <Text className="text-xl font-bold text-center text-gray-800">Register</Text>
        
        <TextInput
          value={name}
          onChangeText={setName}
          className="h-12 px-4 border border-gray-300 rounded-lg bg-gray-50"
          placeholder="Enter your name"
          placeholderTextColor="#9CA3AF"
        />
        {errors.name && (
          <Text className="text-red-500 text-sm ml-1">
            {errors.name[0]}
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
        
        <TextInput
          value={password_confirmation}
          onChangeText={setPasswordConfirmation}
          className="h-12 px-4 border border-gray-300 rounded-lg bg-gray-50"
          placeholder="Confirm your password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
        />
        {errors.password_confirmation && (
          <Text className="text-red-500 text-sm ml-1">
            {errors.password_confirmation[0]}
          </Text>
        )}
        
        <View>
          <TouchableOpacity
            onPress={pickImage}
            className="h-12 bg-blue-500 items-center justify-center rounded-lg"
          >
            <Text className="text-white font-semibold">Browse Image</Text>
          </TouchableOpacity>
        </View>
        
        {image && (
          <Image
            className="h-40 rounded-lg"
            source={{
              uri: image.uri,
            }}
          />
        )}
        
        {errors.image && (
          <Text className="text-red-500 text-sm ml-1">
            {errors.image[0]}
          </Text>
        )}
        
        <TouchableOpacity
          onPress={handleLogin}
          className="h-12 rounded-lg bg-blue-500 items-center justify-center mt-2"
        >
          <Text className="text-white font-bold">Create account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}