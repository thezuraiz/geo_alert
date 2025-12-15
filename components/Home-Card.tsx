import { DirectRight, Location } from "iconsax-react-nativejs";
import React, { useState } from "react";
import { Switch, Text, View } from "react-native";

const HomeCard = ({ item }) => {
  const [toggle, setToggle] = useState(item.enabled);
  return (
    <View className="bg-[#2E3437] rounded-2xl p-4 flex-row items-start justify-between mb-4">
      {/* Left Section */}
      <View className="flex flex-1 gap-x-3">
        <View className="flex flex-row items-center justify-between">
          <View className="bg-[#3A4044] p-2 rounded-xl">
            {/* <Image
              source={{ uri: "../assets/images/home-1.png" }}
              height={40}
              width={40}
              resizeMode="contain"
            /> */}
            <DirectRight size={34} color="#e47664" />
          </View>
          {/* Toggle */}
          <Switch
            value={toggle}
            onValueChange={setToggle}
            thumbColor="#fff"
            trackColor={{ false: "#4B5563", true: "#e47664" }}
          />
        </View>

        <View className="flex flex-row items-center justify-between mt-4">
          <View className="w-3/5">
            <Text className="text-xl font-semibold text-white">
              {item.title}
            </Text>
            <Text className="text-sm font-extralight text-[#D0D5DD]">
              {item.description}
            </Text>
          </View>
          <View className="flex flex-row p-2 gap-x-1 bg-[#101828] rounded-3xl">
            <Location size="15" color="white" />
            <Text className="text-white">0.5 m</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HomeCard;
