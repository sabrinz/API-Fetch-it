import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MovieListScreen from '../screens/MovieListScreen';
import SongListScreen from '../screens/SongListScreen';
import Icon from 'react-native-vector-icons/FontAwesome';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        return {
          tabBarIcon: ({ color, size }: { color: string; size: number }) => {
            const iconName = route.name === 'Movies' ? 'film' : 'music';
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2563EB',
          tabBarInactiveTintColor: '#6B7280',
          tabBarStyle: {
            backgroundColor: '#F9FAFB',
            borderTopWidth: 0,
            elevation: 10,
          },
          headerShown: false,
        };
      }}
    >
      <Tab.Screen name="Movies" component={MovieListScreen} />
      <Tab.Screen name="Songs" component={SongListScreen} />
    </Tab.Navigator>
  );
}