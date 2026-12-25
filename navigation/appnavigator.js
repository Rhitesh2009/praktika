import React, { useEffect, useState } from 'react';

import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import MapScreen from '../screens/mapscreen';
import SaveParkingScreen from '../screens/saveparkingscreen';
import MyParkingScreen from '../screens/myparkingscreen';
import RouteScreen from '../screens/routescreen';
import HistoryScreen from '../screens/historyscreen';
import SettingsScreen from '../screens/settingscreen';
import ParkingDetailsScreen from '../screens/parkingdetailsscreen';
import EditParkingScreen from '../screens/editparkingscreen';
import ProfileScreen from '../screens/profilescreen';
import AuthScreen from '../screens/authscreen';

import { useUserStore } from '../store/userStore';
import { COLORS } from '../constans/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: {
          height: 64,
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          elevation: 8,
          shadowColor: '#000000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.06,
          shadowRadius: 5,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginBottom: 4,
        },

        tabBarIcon: ({ focused, color }) => {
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
              size={23}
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

export default function AppNavigator() {
  const isAuthenticated = useUserStore(
    (state) => state.isAuthenticated
  );

  const [hydrated, setHydrated] = useState(
    useUserStore.persist.hasHydrated()
  );

  useEffect(() => {
    const unsubscribe =
      useUserStore.persist.onFinishHydration(() => {
        setHydrated(true);
      });

    if (useUserStore.persist.hasHydrated()) {
      setHydrated(true);
    }

    return unsubscribe;
  }, []);

  if (!hydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,

        headerStyle: {
          backgroundColor: COLORS.white,
        },

        headerTintColor: COLORS.primary,

        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '600',
          color: COLORS.text,
        },

        headerShadowVisible: false,
        animation: 'slide_from_right',
        headerBackTitle: 'Назад',
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
options={{
            headerShown: false,
          }}
        />
      ) : (
        <>
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="SaveParking"
            component={SaveParkingScreen}
            options={{
              title: 'Сохранить парковку',
            }}
          />

          <Stack.Screen
            name="MyParking"
            component={MyParkingScreen}
            options={{
              title: 'Моя парковка',
            }}
          />

          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: 'Мой профиль',
            }}
          />

          <Stack.Screen
            name="EditParking"
            component={EditParkingScreen}
            options={{
              title: 'Редактировать парковку',
            }}
          />

          <Stack.Screen
            name="Route"
            component={RouteScreen}
            options={{
              title: 'Маршрут',
            }}
          />

          <Stack.Screen
            name="ParkingDetails"
            component={ParkingDetailsScreen}
            options={{
              title: 'Детали парковки',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});