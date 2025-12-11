// src/screens/Bookings.tsx
import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../context/ThemeProvider";
import { useBooking } from "../context/BookingProvider";

const DESIGN_WIDTH = 390;
function s(n: number, width: number) {
  return Math.round((n * width) / DESIGN_WIDTH);
}

export default function Bookings({ navigation }: { navigation?: any }) {
  const { bookings, removeBooking } = useBooking();
  const { theme } = useTheme();
  const { width } = useWindowDimensions();
  const scale = (n: number) => s(n, width);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        backgroundColor: theme.surface,
        padding: scale(16),
        borderRadius: scale(14),
        marginBottom: scale(12),
        elevation: 2,
      }}
    >
      <Text style={{ color: theme.text, fontSize: scale(16), fontWeight: "700" }}>
        {item.doctor?.name}
      </Text>
      <Text style={{ color: theme.subtext, marginTop: scale(6) }}>
        {item.doctor?.specialty} | {item.doctor?.hospital}
      </Text>

      <Text style={{ color: theme.text, marginTop: scale(10) }}>
        📅 {item.dateLabel}
      </Text>
      <Text style={{ color: theme.text, marginTop: scale(4) }}>
        ⏰ {item.schedule}
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: scale(14),
        }}
      >
        <Text style={{ color: theme.primary, fontWeight: "700" }}>
          {item.paid ? "Paid" : "Pending"}
        </Text>

        <TouchableOpacity onPress={() => removeBooking(item.id)}>
          <Ionicons name="trash-outline" size={scale(20)} color={theme.text} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, padding: scale(16) }}>
      <Text style={{ color: theme.text, fontSize: scale(20), fontWeight: "700" }}>
        My Bookings
      </Text>

      {bookings.length === 0 ? (
        <View style={{ marginTop: scale(30), alignItems: "center" }}>
          <Text style={{ color: theme.subtext }}>No bookings yet</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={{ marginTop: scale(16) }}
        />
      )}
    </SafeAreaView>
  );
}
