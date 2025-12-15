import HomeCard from "@/components/Home-Card";
import { homeData } from "@/constants";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Add, Setting2 } from "iconsax-react-nativejs";
import React from "react";
import {
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <LinearGradient colors={["#1A1A1A", "#1D1F25"]} style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 px-3 pt-4">
        <StatusBar backgroundColor={"#262C2F"} />
        {/* // Header */}
        <View className="flex flex-row items-center justify-between">
          <View>
            <Text className="text-[#D0D5DD] font-light">Hii Peter 👋</Text>
            <Text className="text-lg text-[#FCFCFD] font-semibold">
              Welcome to Back
            </Text>
          </View>
          <TouchableOpacity
            className=" rounded-full bg-[#344054] p-2.5"
            onPress={() => router.navigate("/(root)/settings")}
          >
            <Setting2 size="24" color="white" />
          </TouchableOpacity>
        </View>
        {/* Body */}
        <FlatList
          ListFooterComponent={() => <View className="mt-20" />}
          className="mx-1 mt-5"
          data={homeData}
          renderItem={({ item }) => <HomeCard item={item} />}
        />
        <TouchableOpacity
          className="p-3 bg-[#e47664] rounded-full flex items-center justify-center absolute bottom-10 right-5"
          onPress={() => router.navigate("/add_new_place")}
        >
          <Add size="32" color="white" />
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeScreen;
