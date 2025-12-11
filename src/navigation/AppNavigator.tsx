// src/navigation/AppNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeProvider';

// Tabs
import MainTabs from './MainTabs';

// screens
import Signup from '../screens/Signup';
import Register from '../screens/Register';
import SignupPass from '../screens/SignupPass';
import Otp from '../screens/Otp';
import SetPass from '../screens/SetPass';
import Welcome from '../screens/Welcome';
import Booking from '../screens/Booking';
import AppointmentDetails from '../screens/AppointmentDetails';
import PaymentMethods from '../screens/PaymentMethods';
import Bookings from '../screens/Bookings';
import SearchScreen from '../screens/SearchScreen';
import CallScreen from '../screens/CallScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Signup"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.bg },
      }}
    >
      {/* Auth */}
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="SignupPass" component={SignupPass} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="SetPass" component={SetPass} />
      <Stack.Screen name="Welcome" component={Welcome} />

      {/* Home / Tabs */}
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="Bookings" component={Bookings} />
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
<Stack.Screen name="Call" component={CallScreen} />

      {/* Booking Flow */}
      <Stack.Screen name="Booking" component={Booking} />
      <Stack.Screen name="AppointmentDetails" component={AppointmentDetails} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethods} />
    </Stack.Navigator>
  );
}
