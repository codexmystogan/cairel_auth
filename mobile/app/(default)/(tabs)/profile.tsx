import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Profile() {
  const { logout, user } = useAuth();

  const imgURl = `http://192.168.1.242:8000/storage/${user?.image}`

  return (
    <View className="flex-1 items-center p-4 bg-gray-50">
      <View className="bg-white shadow-md rounded-lg p-6 w-full items-center gap-3">
        {user?.image && (
          <Image
            className="h-32 w-32 rounded-full mb-2"
            source={{ uri: imgURl }}
          />
        )}
        
        <View className="w-full gap-2">
          <Text className="text-gray-600 text-sm">Name</Text>
          <Text className="text-lg font-semibold text-gray-800">{user?.name}</Text>
          
          <Text className="text-gray-600 text-sm mt-2">Email</Text>
          <Text className="text-lg text-gray-800">{user?.email}</Text>
        </View>
        
        <TouchableOpacity
          onPress={logout}
          className="h-12 rounded-lg bg-red-500 items-center justify-center w-full mt-4"
        >
          <Text className="text-white font-bold">Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}