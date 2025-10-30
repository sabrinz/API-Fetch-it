import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './src/navigation/TabNavigator';
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import SongDetailScreen from './src/screens/SongDetailScreen';

export type Song = {
  id: string;
  title: string;
  artist: string;
  curator: string;
  genre: string;
  score: number;
  image: string;
};

export type RootStackParamList = {
  MainTabs: undefined;
  MovieDetail: { id: string; title?: string };
  SongDetail: { song: Song };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="MainTabs">
        <Stack.Screen
          name="MainTabs"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MovieDetail"
          component={MovieDetailScreen}
          options={({ route }) => ({
            title: route.params?.title || 'Movie Detail',
          })}
        />
        <Stack.Screen
          name="SongDetail"
          component={SongDetailScreen}
          options={({ route }) => ({
            title: route.params.song.title,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}