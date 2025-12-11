// src/screens/SearchScreen.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Keyboard,
  Animated,
  Platform,
  Dimensions,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../context/ThemeProvider";
import { getDoctorAvatar } from "../utils/loadAvatars";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  hospital?: string;
  rating?: number;
  time?: string;
  avatar?: any;
};

const SAMPLE: Doctor[] = [
  { id: "d1", name: "James Harris", specialty: "Psychologists", hospital: "Mercy Hospital", rating: 4.8, time: "10:30am - 5:30pm", avatar: getDoctorAvatar(1) },
  { id: "d2", name: "David H. Brown", specialty: "Psychologists", hospital: "Apollo hospital", rating: 4.8, time: "10:30am - 5:30pm", avatar: getDoctorAvatar(2) },
  { id: "d3", name: "Patricia Garcia", specialty: "Psychologists", hospital: "ABC hospital", rating: 4.8, time: "10:30am - 5:30pm", avatar: getDoctorAvatar(3) },
  { id: "d4", name: "Laura White", specialty: "Dentist", hospital: "Cedar Dental care", rating: 4.8, time: "10:30am - 5:30pm", avatar: getDoctorAvatar(4) },
];

export default function SearchScreen({ navigation, route }: any) {
  const { theme } = useTheme();

  // design scale (390 base)
  const { width } = Dimensions.get("window");
  const s = (n: number) => Math.round((n * width) / 390);

  const doctors: Doctor[] = route?.params?.doctors ?? SAMPLE;
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () => setKeyboardOpen(true));
    const hide = Keyboard.addListener("keyboardDidHide", () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  useEffect(() => {
    Animated.timing(overlayOpacity, { toValue: keyboardOpen ? 0.35 : 0, duration: 180, useNativeDriver: true }).start();
  }, [keyboardOpen, overlayOpacity]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        (d.hospital ?? "").toLowerCase().includes(q)
    );
  }, [doctors, query]);

  const toggleFav = (id: string) => setFavorites((p) => ({ ...p, [id]: !p[id] }));

  function renderDoctor({ item }: { item: Doctor }) {
    const isFav = !!favorites[item.id];
    // Palette fallbacks aimed at light style in your screenshot:
    const surface = theme?.surface ?? "#FFFFFF";
    const border = theme?.border ?? "#E6EAEE";
    const pillBg = theme?.primaryDisabled ?? "#EAF1FF";
    const pillText = theme?.primary ?? "#fefdff5e";

    return (
      <View style={[styles.card, { backgroundColor: surface, borderColor: border }]}>
        <View style={styles.cardTop}>
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
            <Image source={item.avatar} style={[styles.avatar, { width: s(44), height: s(44), borderRadius: s(22) }]} />
            <View style={{ marginLeft: s(12), flex: 1 }}>
              <Text style={[styles.cardName, { color: theme?.text ?? "#111", fontSize: s(15) }]}>{item.name}</Text>
              <Text style={[styles.cardSub, { color: theme?.subtext ?? "#8B97A6", marginTop: s(4), fontSize: s(12) }]}>
                {item.specialty} · {item.hospital}
              </Text>

              <View style={{ flexDirection: "row", alignItems: "center", marginTop: s(8) }}>
                <Ionicons name="star" size={s(14)} color="#FBBF24" />
                <Text style={{ marginLeft: s(6), color: theme?.text ?? "#111", fontWeight: "700", fontSize: s(12) }}>{(item.rating ?? 0).toFixed(1)}</Text>
                <Ionicons name="time-outline" size={s(14)} color={theme?.subtext ?? "#8B97A6"} style={{ marginLeft: s(12) }} />
                <Text style={{ marginLeft: s(6), color: theme?.subtext ?? "#8B97A6", fontSize: s(12) }}>{item.time}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity onPress={() => toggleFav(item.id)} style={{ padding: s(6) }}>
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={s(20)} color={isFav ? "#EF4444" : (theme?.icon ?? "#9AA6B2")} />
          </TouchableOpacity>
        </View>

        {/* full-width pill button like screenshot */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate("Booking", { doctor: item })}
          style={[
            styles.pillBtn,
            {
              backgroundColor:theme.primary,
              borderColor: pillBg,
              marginTop: s(12),
              height: s(42),
              borderRadius: s(21),
            },
          ]}
        >
          <Text style={{ color:'#FFFFFF', fontWeight: "700", fontSize: s(14) }}>Book Appointment</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme?.bg ?? "#F5F7FA" }]}>
      {/* header */}
      <View style={[styles.header, { backgroundColor: theme?.surface ?? "#FFF", borderBottomColor: theme?.border ?? "#E6EAEE" }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: s(10) }}>
          <Ionicons name="search-outline" size={s(22)} color={theme?.icon ?? "#374151"} />
        </TouchableOpacity>

        <View style={[styles.inputWrap, { backgroundColor: theme?.inputBg ?? "#F3F6F9", borderColor: theme?.inputBorder ?? "#E6EAEE" }]}>
          <TextInput
            placeholder="Search For Doctor
            "
            placeholderTextColor={theme?.subtext ?? "#9AA6B2"}
            value={query}
            onChangeText={setQuery}
            style={[styles.input, { color: theme?.text ?? "#111", fontSize: s(15) }]}
            returnKeyType="search"
            autoFocus
          />
          {query.length > 0 ? (
            <TouchableOpacity onPress={() => setQuery("")} style={{ paddingHorizontal: s(8) }}>
              <Ionicons name="close-circle" size={s(18)} color={theme?.subtext ?? "#9AA6B2"} />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity onPress={() => setQuery("")} style={{ padding: s(10) }}>
          <Ionicons name="close" size={s(20)} color={theme?.icon ?? "#374151"} />
        </TouchableOpacity>
      </View>

      {/* subtle divider like screenshot */}
      <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: theme?.hr ?? "#D1D5DB" }} />

      {/* keyboard overlay to dim partially while keyboard is open */}
      <Animated.View pointerEvents={keyboardOpen ? "auto" : "none"} style={[styles.overlay, { backgroundColor: "#000", opacity: overlayOpacity }]} />

      <FlatList
        data={filtered}
        renderItem={renderDoctor}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: s(16), paddingBottom: s(120) }}
        ItemSeparatorComponent={() => <View style={{ height: s(12) }} />}
        ListHeaderComponent={() => <Text style={{ color: theme?.subtext ?? "#9AA6B2", marginBottom: s(8), fontWeight: "700" }}>Results</Text>}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  inputWrap: {
    flex: 1,
    height: 44,
    marginHorizontal: 8,
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: Platform.select({ ios: 0, android: 0 }),
  },

  input: {
    flex: 1,
    paddingVertical: Platform.OS === "ios" ? 8 : 6,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
  },

  card: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    // soft shadow (iOS/Android)
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 2,
  },

  cardTop: { flexDirection: "row", alignItems: "center" },

  avatar: { backgroundColor: "#eee" },

  cardName: { fontWeight: "700" },

  cardSub: { fontSize: 12 },

  pillBtn: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
});
