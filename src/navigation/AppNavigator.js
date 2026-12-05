
import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import PlanetListScreen from '../screens/PlanetListScreen';
import PlanetDetailScreen from '../screens/PlanetDetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt menü
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#e5b94c',
        tabBarInactiveTintColor: '#888888',

        tabBarStyle: {
          backgroundColor: '#101827',
          borderTopColor: '#263247',
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Planets') {
            iconName = 'planet-outline';
          } else {
            iconName = 'bookmark-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Planets"
        component={PlanetListScreen}
        options={{ title: 'Gezegenler' }}
      />

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

// Ana navigasyon
export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="PlanetDetail"
        component={PlanetDetailScreen}
        options={{
          title: 'Gezegen Detayı',
          headerStyle: {
            backgroundColor: '#101827',
          },
          headerTintColor: '#ffffff',
        }}
      />
    </Stack.Navigator>
  );
}
