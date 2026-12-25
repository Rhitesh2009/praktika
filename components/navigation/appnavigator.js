import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import MapScreen from '../screens/mapscreen';
import SaveParkingScreen from '../screens/SaveParkingScreen';
import MyParkingScreen from '../screens/MyParkingScreen';
import RouteScreen from '../screens/RouteScreen';
import HistoryScreen from '../screens/historyscreen';
import SettingsScreen from '../screens/SettingsScreen';

import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Нижнее меню
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: {
          backgroundColor: COLORS.white,
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopColor: COLORS.border,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Map') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'History') {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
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
        name="Map"
        component={MapScreen}
        options={{ title: 'Карта' }}
      />

      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{ title: 'История' }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Настройки' }}
      />
    </Tab.Navigator>
  );
}

// Основная навигация
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />

      <Stack.Screen
        name="SaveParking"
        component={SaveParkingScreen}
      />

      <Stack.Screen
        name="MyParking"
        component={MyParkingScreen}
      />

      <Stack.Screen
        name="Route"
        component={RouteScreen}
      />
    </Stack.Navigator>
  );
}