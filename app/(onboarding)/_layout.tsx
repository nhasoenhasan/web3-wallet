import { Stack } from "expo-router";

export default function OnBoardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="set-wallet-name" options={{ headerShown: false }} />
      <Stack.Screen name="set-display-name" options={{ headerShown: false }} />
    </Stack>
  );
}
