// src/navigation/MainTabs.tsx
import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Home from '../screens/Home';
import Bookings from '../screens/Bookings';
import ChatScreen from '../screens/ChatScreen'; 
import Profile from '../screens/Home';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const insets = useSafeAreaInsets();

  // ALWAYS BLUE tab bar
  const TAB_BLUE = '#2962FF';

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: TAB_BLUE, // ALWAYS BLUE
          height: 64 + (insets.bottom ?? 8),
          paddingBottom: insets.bottom ?? 8,
          paddingTop: Platform.OS === 'ios' ? 8 : 6,
          borderTopWidth: 0,
          elevation: 0,
        },

        tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },

        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#C7D4FF',

        tabBarHideOnKeyboard: true,

        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home-outline';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Bookings') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size ?? 22} color={color} />;
        },

        tabBarActiveBackgroundColor: 'transparent',
      })}
      sceneContainerStyle={{ backgroundColor: '#FFFFFF' }}
    >
      <Tab.Screen name="Home" component={Home} />

      <Tab.Screen name="Bookings" component={Bookings} />

      <Tab.Screen name="Chat" component={ChatScreen} />

      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
