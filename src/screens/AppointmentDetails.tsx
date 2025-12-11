// src/screens/AppointmentDetails.tsx
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../context/ThemeProvider";

type Doctor = {
  id?: string;
  name?: string;
  specialty?: string;
  hospital?: string;
  rating?: number;
  time?: string;
  avatar?: string;
  hourly?: string | number;
};

const DESIGN_WIDTH = 390;
function s(n: number, width: number) {
  return Math.round((n * width) / DESIGN_WIDTH);
}

export default function AppointmentDetails({ route, navigation }: { route?: any; navigation?: any }) {
  const { width } = useWindowDimensions();
  const size = (n: number) => s(n, width);
  const { theme } = useTheme();

  const doctor: Doctor = route?.params?.doctor ?? {
    name: "David H. Brown",
    specialty: "Psychologists",
    hospital: "Apollo hospital",
    rating: 4.8,
    time: "10:30am - 5:30pm",
    hourly: "$25.00",
  };

  // these should come from Booking screen
  const initialDateLabel: string | undefined = route?.params?.dateLabel;
  const initialSchedule: string | undefined = route?.params?.schedule;

  const [dateLabel, setDateLabel] = useState<string | undefined>(initialDateLabel);
  const [schedule, setSchedule] = useState<string | undefined>(initialSchedule);
  const [message, setMessage] = useState<string>("");

  const onNext = () => {
    if (!dateLabel || !schedule) {
      Alert.alert("Missing selection", "Please select date and time before continuing.");
      return;
    }

    // navigate to confirmation or do API
    navigation?.navigate?.("PaymentMethods", {
      doctor,
      dateLabel,
      schedule,
      message,
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={{ padding: size(16), paddingBottom: size(40) }} keyboardShouldPersistTaps="handled">
          {/* Header row */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: size(8) }}>
            <TouchableOpacity onPress={() => navigation?.goBack?.()} style={{ padding: size(8) }}>
              <Ionicons name="arrow-back" size={size(20)} color={theme.text} />
            </TouchableOpacity>
            <Text style={{ flex: 1, textAlign: "center", fontWeight: "700", color: theme.text, fontSize: size(16) }}>
              Appointment Details
            </Text>
            <View style={{ width: size(48) }} />
          </View>

          {/* Compact doctor card */}
          <View style={[styles.doctorCard, { backgroundColor: theme.surface, padding: size(12), borderRadius: size(12) }]}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={[styles.avatar, { width: size(44), height: size(44), borderRadius: size(44) / 2 }]}>
                <Text style={{ color: theme.text, fontWeight: "700" }}>{(doctor.name ?? "D").split(" ")[0]?.charAt(0)}</Text>
              </View>

              <View style={{ marginLeft: size(12), flex: 1 }}>
                <Text style={{ color: theme.text, fontWeight: "700", fontSize: size(14) }}>{doctor.name}</Text>
                <Text style={{ color: theme.subtext, marginTop: size(4) }}>{doctor.specialty} {doctor.hospital ? ` | ${doctor.hospital}` : ""}</Text>
                <Text style={{ color: theme.subtext, marginTop: size(6) }}>Hourly Rate: {doctor.hourly ?? "$25.00"}</Text>
              </View>

              <View style={{ alignItems: "flex-end" }}>
                <Text style={{ color: theme.text, fontWeight: "700" }}>{(doctor.rating ?? 0).toFixed(1)}</Text>
                <Text style={{ color: "#FBBF24", marginTop: 4 }}>★</Text>
              </View>
            </View>
          </View>

          {/* Schedule tiles */}
          <Text style={{ color: theme.text, fontWeight: "700", fontSize: size(16), marginTop: size(18) }}>Schedule</Text>

          <View style={{ flexDirection: "row", marginTop: size(10), justifyContent: "space-between" }}>
            <TouchableOpacity
              onPress={() => {
                // optionally open a date picker modal — for now allow editing using navigation back to Booking
                Alert.alert("Change Date", "To change the date go back to booking screen.");
              }}
              style={[
                styles.tile,
                {
                  width: "48%",
                  backgroundColor: theme.surface,
                  borderColor: theme.hr,
                  padding: size(12),
                },
              ]}
            >
              <Text style={{ fontWeight: "700", color: theme.text }}>{dateLabel ?? "Select date"}</Text>
              <Text style={{ color: theme.subtext, marginTop: 6 }}>Date</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Alert.alert("Change Time", "To change time go back to booking screen.")}
              style={[
                styles.tile,
                {
                  width: "48%",
                  backgroundColor: theme.surface,
                  borderColor: theme.hr,
                  padding: size(12),
                },
              ]}
            >
              <Text style={{ fontWeight: "700", color: theme.text }}>{schedule ?? "Select time"}</Text>
              <Text style={{ color: theme.subtext, marginTop: 6 }}>Time</Text>
            </TouchableOpacity>
          </View>

          {/* Message */}
          <Text style={{ color: theme.text, fontWeight: "700", fontSize: size(16), marginTop: size(18) }}>Message</Text>
          <TextInput
            placeholder="Write a message for the doctor"
            placeholderTextColor={theme.placeholder}
            multiline
            value={message}
            onChangeText={setMessage}
            style={[
              styles.textArea,
              {
                backgroundColor: theme.surface,
                color: theme.text,
                borderColor: theme.hr,
                height: size(120),
                padding: size(12),
                borderRadius: size(10),
                marginTop: size(10),
              },
            ]}
            textAlignVertical="top"
          />

          {/* Next button */}
          <TouchableOpacity
            onPress={onNext}
            activeOpacity={0.9}
            style={{
              marginTop: size(22),
              backgroundColor: theme.primary,
              paddingVertical: size(14),
              borderRadius: size(28),
              alignItems: "center",
            }}
          >
            <Text style={{ color: theme.continueText, fontWeight: "700", fontSize: size(16) }}>Next</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  doctorCard: {
    // subtle shadow
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  tile: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  textArea: {
    fontSize: 14,
  },
});
