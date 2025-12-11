import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { ThemeProvider } from "./src/context/ThemeProvider";
import { BookingProvider } from "./src/context/BookingProvider";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <ThemeProvider>
      <BookingProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BookingProvider>
    </ThemeProvider>
  );
}
