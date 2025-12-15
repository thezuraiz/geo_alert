import { ArrowRight2, DirectRight } from "iconsax-react-nativejs";
import React, { ReactNode } from "react";
import { Text, TouchableOpacity, View } from "react-native";
interface SettingTilesProps {
  title: string;
  subTitle?: string;
  icon?: ReactNode;
}
const SettingTiles = ({
  icon = <DirectRight size={22} color="white" />,
  title,
  subTitle,
}: SettingTilesProps) => {
  return (
    <TouchableOpacity className="flex flex-row items-center justify-between p-1 my-2 rounded-2xl">
      <View className="flex flex-row items-center gap-x-3">
        <View className="p-3 bg-black rounded-2xl">{icon}</View>
        <Text className="text-lg text-[#F2F4F7]">{title}</Text>
      </View>
      <View className="flex flex-row items-center gap-x-1">
        {subTitle && <Text className="text-[#F2F4F7]">English</Text>}
        <ArrowRight2 size="22" color="white" />
      </View>
    </TouchableOpacity>
  );
};

export default SettingTiles;
