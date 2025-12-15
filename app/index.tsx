import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      router.replace("/(auth)/welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#FFA500", "#FF4081"]}
      className="items-center justify-center flex-1"
    >
      <View className="items-center w-1/3 gap-y-6">
        <Image
          source={require("../assets/images/splash.png")}
          className="h-[150px] w-[165px] object-contain"
        />
        <Text className="text-center text-white">
          Smart reminders, right where you need them.
        </Text>
      </View>
    </LinearGradient>
  );
}
