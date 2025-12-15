import SettingTiles from "@/components/Settings-Tile";
import { router } from "expo-router";
import { ArrowLeft2 } from "iconsax-react-nativejs";
import React from "react";
import { ScrollView, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Setting = () => {
  return (
    <SafeAreaView className="flex-1 px-3 pt-4 bg-[#1a1b1b]">
      <StatusBar backgroundColor={"#1a1b1b"} />
      {/* Appbar */}
      <View className="flex flex-row items-center gap-2 px-2">
        <ArrowLeft2 size="20" color="white" onPress={() => router.back()} />

        <Text className="text-xl text-white">Settings</Text>
      </View>
      <ScrollView className="px-3">
        <View className="mt-5">
          <Text className="text-lg text-white font-extralight">
            Preferences
          </Text>
          <View className="bg-[#262C2F] rounded-2xl p-3 mt-5">
            <SettingTiles title={"Notifications"} />
            <SettingTiles title={"Location"} />
            <SettingTiles title={"Language"} subTitle="English" />
          </View>
        </View>
        <View className="mt-5">
          <Text className="text-lg text-white font-extralight">Support</Text>
          <View className="bg-[#262C2F] rounded-2xl p-3 mt-5">
            <SettingTiles title={"Support"} />
            <SettingTiles title={"About"} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Setting;
