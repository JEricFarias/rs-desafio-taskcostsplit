import { useEffect } from "react";
import { Text, View } from "react-native";

import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { Sora_700Bold } from "@expo-google-fonts/sora";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaView } from "react-native-safe-area-context";

import Icon from "@/components/Icon";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    InterSemiBold: Inter_600SemiBold,
    InterRegular: Inter_400Regular,
    SoraBold: Sora_700Bold,
    IcoMoon: require("../../assets/icons/icomoon.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <SafeAreaView>
      <View>
        <Text className="text-red-600 font-inter-regular">Hello World</Text>
        <Icon name="delete" size={24} color="#787743" />
      </View>
    </SafeAreaView>
  );
}
