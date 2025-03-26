import { Stack } from "expo-router";

export default function OnBoardingLayout() {
  return <Stack screenOptions={{ headerShown: false }} >
    <Stack.Screen name="set-wallet-name" options={{ headerShown: false }} /> 
    {/* <Stack.Screen name="Intro" options={{ headerShown: false }} /> */}
  </Stack>;
}
