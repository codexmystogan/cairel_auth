import { View, Text, Image, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import axios from "@/api/axios";

interface blog {
  id: number;
  title: string;
  description: string;
  image: any;
}

export default function Home() {
  const [blog, setBlog] = useState<blog[]>([])

  const fetchBlog = async () => {
    try {
      const { data } = await axios.get("/blog");
      setBlog(data)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlog()
  }, [])

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4 gap-4">
        {blog.map((item) => (
          <View key={item?.id} className="bg-white rounded-lg shadow-md p-4 gap-2">
            {item?.image && (
              <Image
                className="h-48 rounded-lg w-full"
                source={{ uri: `http://192.168.1.242:8000/storage/${item?.image}` }}
                resizeMode="cover"
              />
            )}
            <Text className="text-lg font-bold text-gray-800">{item?.title}</Text>
            <Text className="text-gray-600">{item?.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}