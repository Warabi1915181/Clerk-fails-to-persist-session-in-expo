import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { ClerkProvider, TokenCache } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";

import { useColorScheme } from "@/hooks/use-color-scheme";

const myTokenCache: TokenCache = {
	async getToken(key: string): Promise<string | undefined | null> {
		console.log("Getting token for key:", key);
		return tokenCache?.getToken?.(key);
	},
	async saveToken(key: string, token: string): Promise<void> {
		console.log("Saving token for key:", key);
		return tokenCache?.saveToken?.(key, token);
	},
	clearToken: (key: string) => {
		console.log("Clearing token for key:", key);
		tokenCache?.clearToken?.(key);
	},
};

export default function RootLayout() {
	const colorScheme = useColorScheme();

	return (
		<ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
			<ClerkProvider tokenCache={myTokenCache}>
				<Stack>
					<Stack.Screen name="index" />
				</Stack>
				<StatusBar style="auto" />
			</ClerkProvider>
		</ThemeProvider>
	);
}
