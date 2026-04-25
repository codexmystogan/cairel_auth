import {
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import axios from "@/api/axios";

export default function Create() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [isFocusedTitle, setIsFocusedTitle] = useState(false);
  const [isFocusedDesc, setIsFocusedDesc] = useState(false);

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
      if (errors.image) {
        setErrors({ ...errors, image: null });
      }
    }
  };

  const removeImage = () => {
    Alert.alert(
      "Remove Image",
      "Are you sure you want to remove this image?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Remove", 
          onPress: () => setImage(null),
          style: "destructive"
        }
      ]
    );
  };

  const handleCreateBlog = async () => {
    setErrors({});

    if (!title.trim()) {
      setErrors({ title: ["Title is required"] });
      return;
    }
    if (!description.trim()) {
      setErrors({ description: ["Description is required"] });
      return;
    }
    
    setLoading(true);
    try {
      await axios.post(
        "/create/blog",
        { title, image: image?.file, description },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setTitle("");
      setDescription("");
      setImage(null);
      Alert.alert("Success", "Blog created successfully!");
      console.log("Lezgo");
    } catch (err: any) {
      setErrors(err.response?.data?.errors || {});
      Alert.alert("Error", "Failed to create blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
      <View className="p-5 gap-5">
  
        <View className="mb-2">
          <Text className="text-2xl font-bold text-gray-800">Create New Blog</Text>
          <Text className="text-gray-500 text-sm mt-1">Share your thoughts with the world</Text>
        </View>


        <View className="gap-2">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-700 font-semibold text-sm">Title</Text>
            <Text className={`text-xs ${title.length > 0 ? 'text-blue-500' : 'text-gray-400'}`}>
              {title.length}/100
            </Text>
          </View>
          
          <View className={`border rounded-xl bg-white transition-all ${
            isFocusedTitle 
              ? 'border-blue-500' 
              : errors.title 
                ? 'border-red-500' 
                : 'border-gray-300'
          }`}>
            <TextInput
              value={title}
              onChangeText={(text) => {
                if (text.length <= 100) {
                  setTitle(text);
                  if (errors.title) setErrors({ ...errors, title: null });
                }
              }}
              onFocus={() => setIsFocusedTitle(true)}
              onBlur={() => setIsFocusedTitle(false)}
              placeholder="Enter blog title"
              placeholderTextColor="#9CA3AF"
              className="h-12 px-4 text-gray-800"
              maxLength={100}
            />
          </View>
          
          {errors.title && (
            <Text className="text-red-500 text-sm ml-1">{errors.title[0]}</Text>
          )}
        </View>

        <View className="gap-2">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-700 font-semibold text-sm">Description</Text>
            <Text className={`text-xs ${description.length > 0 ? 'text-blue-500' : 'text-gray-400'}`}>
              {description.length}/500
            </Text>
          </View>
          
          <View className={`border rounded-xl bg-white transition-all ${
            isFocusedDesc 
              ? 'border-blue-500' 
              : errors.description 
                ? 'border-red-500' 
                : 'border-gray-300'
          }`}>
            <TextInput
              value={description}
              onChangeText={(text) => {
                if (text.length <= 500) {
                  setDescription(text);
                  if (errors.description) setErrors({ ...errors, description: null });
                }
              }}
              onFocus={() => setIsFocusedDesc(true)}
              onBlur={() => setIsFocusedDesc(false)}
              placeholder="Write your blog content here..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={6}
              className="h-32 text-gray-800 p-4"
              textAlignVertical="top"
            />
          </View>
          
          {errors.description && (
            <Text className="text-red-500 text-sm ml-1">{errors.description[0]}</Text>
          )}
        </View>


        <View className="gap-2">
          <Text className="text-gray-700 font-semibold text-sm">Cover Image</Text>
          
          {!image ? (
            <TouchableOpacity
              onPress={pickImage}
              className={`h-32 bg-white border-2 border-dashed rounded-xl items-center justify-center ${
                errors.image ? 'border-red-500' : 'border-gray-300'
              }`}
              activeOpacity={0.7}
            >
              <Text className="text-gray-500 font-medium text-center">
                Tap to browse image
              </Text>
              <Text className="text-gray-400 text-xs mt-1 text-center">
                Supported: JPG, PNG, GIF
              </Text>
            </TouchableOpacity>
          ) : (
            <View className="relative">
              <Image
                className="h-48 rounded-xl"
                source={{ uri: image.uri }}
                resizeMode="cover"
              />
              <View className="absolute bottom-2 left-2 bg-black/50 rounded-lg px-3 py-1">
                <Text className="text-white text-xs">Image selected</Text>
              </View>
            </View>
          )}
          
          {errors.image && (
            <Text className="text-red-500 text-sm ml-1">{errors.image[0]}</Text>
          )}
        </View>

 
        <TouchableOpacity
          onPress={handleCreateBlog}
          disabled={loading}
          className={`h-12 rounded-xl items-center justify-center mt-4 ${
            loading ? "bg-blue-300" : "bg-blue-500"
          }`}
          activeOpacity={0.7}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-base">
              Create Blog
            </Text>
          )}
        </TouchableOpacity>

        {/* Form Info - No Icons */}
        <View className="mt-2">
          <Text className="text-gray-400 text-xs text-center">
            All fields are required. Max title: 100 characters, Max description: 500 characters
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}