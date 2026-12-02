import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#29352B" },
          headerTintColor: "#F0E6D2",
        }}
      />
    </SafeAreaProvider>
  );
}