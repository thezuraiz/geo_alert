import { onboarding } from "@/constants";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import { Image, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

const OnBoardingScreen = () => {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  let isLastIndex = activeIndex === onboarding.length - 1;
  return (
    <SafeAreaView className="flex items-center justify-between h-full bg-[#1d1e22]">
      <StatusBar />
      <View className="flex flex-row items-end justify-end w-full">
        <TouchableOpacity
          className="p-5"
          onPress={() => router.replace("/(root)/home")}
        >
          <Text className="text-white text-md font-JakartaBold">Skip</Text>
        </TouchableOpacity>
      </View>
      <Swiper
        ref={swiperRef}
        loop={false}
        dot={
          <View className="h-[4px] w-[32px] mx-1 bg-[#E2E8F0] rounded-full"></View>
        }
        activeDot={
          <View
            className={`h-[4px] w-[32px] mx-1 bg-[#0286FF] rounded-full`}
          ></View>
        }
        onIndexChanged={(index) => setActiveIndex(index)}
      >
        {onboarding.map((e) => (
          <View key={e.id} className="flex items-center justify-center p-5">
            <View className="bg-[#262C2F] p-5 w-full rounded-3xl">
              <Image
                // @ts-ignore
                source={e.image}
                resizeMode="contain"
                className={`w-full h-[300px]`}
              />
            </View>
            <View className="flex flex-row items-center justify-center w-full mt-10">
              <Text className="mx-10 text-4xl font-bold text-center text-white">
                {e.title}
              </Text>
            </View>
            <Text className="text-lg font-JakartaSemiBold text-center text-[#D0D5DD] mx-10 mt-3">
              {e.description}
            </Text>
          </View>
        ))}
      </Swiper>
      <LinearGradient
        colors={["#E79040", "#E15B88"]}
        className="w-11/12 my-4"
        style={{ borderRadius: 16 }}
      >
        <TouchableOpacity
          className="items-center justify-center px-3 py-4 "
          onPress={() =>
            isLastIndex
              ? router.replace("/(root)/home")
              : swiperRef.current?.scrollBy(1)
          }
        >
          <Text className="text-lg font-semibold text-center text-white">
            {isLastIndex ? "Next" : "Continue"}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
      {isLastIndex && (
        <Text className="my-3 text-white">
          We never share your location or personal data.
        </Text>
      )}
    </SafeAreaView>
  );
};

export default OnBoardingScreen;
