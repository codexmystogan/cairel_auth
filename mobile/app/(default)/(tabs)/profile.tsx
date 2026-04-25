import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";
import { MaterialIcons, Feather } from '@expo/vector-icons';

export default function Profile() {
  const { logout, user } = useAuth();
  const imgURl = `http://192.168.0.62:8000/storage/${user?.image}`;

  return (
    <View className="flex-1 bg-blue-50">
      
      
      <View className="flex-1 px-5 justify-center">
        <View className="bg-white rounded-3xl shadow-lg p-6 w-full items-center">

          {/* Avatar */}
          <View className="relative mb-5">
            <View className="h-32 w-32 rounded-full border-4 border-white shadow-md bg-gray-100 overflow-hidden">
              {user?.image ? (
                <Image
                  className="h-full w-full"
                  source={{ uri: imgURl }}
                  resizeMode="cover"
                />
              ) : (
                <View className="h-full w-full bg-blue-100 items-center justify-center">
                  <MaterialIcons name="person" size={60} color="#3B82F6" />
                </View>
              )}
            </View>

          </View>

         
          <View className="w-full gap-3 mt-1">
            
            
            <View className="flex-row items-center bg-gray-50 p-3 rounded-xl">
              <View className="bg-blue-100 p-2 rounded-full mr-3">
                <Feather name="user" size={18} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-[11px] uppercase tracking-wider">
                  Full Name
                </Text>
                <Text className="text-base font-semibold text-gray-800 mt-0.5">
                  {user?.name || "Not set"}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center bg-gray-50 p-3 rounded-xl">
              <View className="bg-blue-100 p-2 rounded-full mr-3">
                <Feather name="mail" size={18} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-[11px] uppercase tracking-wider">
                  Email Address
                </Text>
                <Text className="text-base text-gray-800 mt-0.5">
                  {user?.email || "Not set"}
                </Text>
              </View>
            </View>

          </View>

     
          <TouchableOpacity
            onPress={logout}
            className="h-12 rounded-xl bg-red-500 items-center justify-center w-full mt-7 flex-row shadow-sm"
            activeOpacity={0.75}
          >
            <Feather name="log-out" size={18} color="white" />
            <Text className="text-white font-semibold ml-2">Logout</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}