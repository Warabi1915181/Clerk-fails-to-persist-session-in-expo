import { View, Text } from "react-native";
import { useAuth, getClerkInstance } from "@clerk/clerk-expo";
import { useEffect } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
	const someValue = useSomePersistedZustandStore((state) => state.someValue);
	const { isSignedIn } = useAuth();
	useEffect(() => {
		console.log("User is signed in:", isSignedIn);
	}, [isSignedIn]);

	return (
		<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
			<Text>Hello World</Text>
		</View>
	);
}

export const useSomePersistedZustandStore = create(
	persist(
		() => ({
			someValue: 10,
		}),
		{
			name: "SomePersistedStore",
			storage: createJSONStorage(() => AsyncStorage),
			onRehydrateStorage: () => {
				const clerkInstance = getClerkInstance();
				console.log(
					"Rehydrated persisted store, current user id:",
					clerkInstance?.user?.id,
				);
			},
		},
	),
);
