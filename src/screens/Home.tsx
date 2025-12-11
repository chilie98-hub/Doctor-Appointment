// src/screens/Home.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useTheme } from '../context/ThemeProvider';
import DoctorCard from '../componets/DoctorCard';
import { getDoctorAvatar } from '../utils/loadAvatars';

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  hospital?: string;
  rating?: number;
  time?: string;
  avatar: any;
};

const UPCOMING = [
  { id: 'u1', name: 'Jason Smith', specialty: 'Dentist', date: '5 Oct', time: '10:30pm' },
  { id: 'u2', name: 'Melisa Adams', specialty: 'Pediatrician', date: '6 Oct', time: '9:00am' },
];

const CATEGORIES = [
  { id: 'c1', label: 'Heart', icon: 'heart' },
  { id: 'c2', label: 'Dental', icon: 'medkit' },
  { id: 'c3', label: 'Kidney', icon: 'tint' },
  { id: 'c4', label: 'Stomach', icon: 'stethoscope' },
  { id: 'c5', label: 'Lung', icon: 'leaf' },
  { id: 'c6', label: 'Brain', icon: 'user-md' },
  { id: 'c7', label: 'Mental', icon: 'smile-o' },
  { id: 'c8', label: 'Liver', icon: 'hospital-o' },
];

const DOCTORS: Doctor[] = [
  { id: '1', name: 'Jennifer Miller', specialty: 'Pediatrician', hospital: 'Mercy Hospital', rating: 4.8, time: '10:30am - 5:30pm', avatar: getDoctorAvatar(1) },
  { id: '2', name: 'Robert Johnson', specialty: 'Neurologist', hospital: 'ABC Hospital', rating: 4.8, time: '10:30am - 5:30pm', avatar: getDoctorAvatar(2) },
  { id: '3', name: 'Laura White', specialty: 'Dentist', hospital: 'Cedar Dental Care', rating: 4.8, time: '10:30am - 5:30pm', avatar: getDoctorAvatar(3) },
  { id: '4', name: 'Brian Clark', specialty: 'Psychiatrist', hospital: 'ABC Hospital', rating: 4.8, time: '10:30am - 5:30pm', avatar: getDoctorAvatar(4) },
];

export default function Home({ navigation }: any) {
  const { width } = useWindowDimensions();
  const { theme } = useTheme();

  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFav = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // scale helper — responsive sizing based on a design width of 390
  const s = (n: number) => Math.round((n * width) / 390);

  const padding = s(16);
  const avatarSize = s(48);
  const upcomingCardWidth = Math.max(Math.round(width * 0.58), s(220));

  // Compute category button size responsively (4 columns)
  const categoryBtnSize = Math.floor((width - padding * 2 - s(24)) / 4);

  // ---------- UPCOMING CARD ----------
  const renderUpcoming = ({ item }: any) => (
    <View
      style={[
        styles.upCard,
        {
          backgroundColor: theme.primary,
          width: upcomingCardWidth,
          padding: s(14),
          borderRadius: s(14),
        },
      ]}
    >
      <View style={[styles.upRow, { alignItems: 'center' }]}>
        <View style={[styles.upAvatar, { width: s(40), height: s(40), borderRadius: s(22) }]}>
          <Text style={[styles.upAvatarText, { fontSize: s(16) }]}>{item.name.charAt(0)}</Text>
        </View>

        <View style={{ marginLeft: s(12), flex: 1 }}>
          <Text style={[styles.upName, { fontSize: s(16), color: '#fff', fontWeight: '700' }]}>{item.name}</Text>
          <Text style={[styles.upSpec, { marginTop: s(4), fontSize: s(12) }]}>{item.specialty}</Text>
        </View>

        <Ionicons name="ellipsis-vertical" size={s(18)} color="#fff" />
      </View>

      <View style={[styles.upBottomRow, { marginTop: s(14) }]}>
        <View style={styles.rowCenter}>
          <Ionicons name="calendar-outline" color="#fff" size={s(14)} />
          <Text style={[styles.upSub, { marginLeft: s(6), fontSize: s(12) }]}>{item.date}</Text>
        </View>

        <View style={styles.rowCenter}>
          <Ionicons name="time-outline" color="#fff" size={s(14)} />
          <Text style={[styles.upSub, { marginLeft: s(6), fontSize: s(12) }]}>{item.time}</Text>
        </View>
      </View>
    </View>
  );

  // ---------- CATEGORY ----------
  const renderCategory = ({ item }: any) => (
    <TouchableOpacity
      style={[
        styles.catBtn,
        {
          width: categoryBtnSize,
          height: Math.round(categoryBtnSize * 0.95),
          borderRadius: s(14),
          backgroundColor: theme.inputBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: s(10),
        },
      ]}
      onPress={() => alert(item.label)}
      activeOpacity={0.8}
    >
      <FontAwesome name={item.icon} size={s(20)} color={theme.text} />
      <Text style={[styles.catLabel, { color: theme.text, marginTop: s(6), fontSize: s(12) }]}>{item.label}</Text>
    </TouchableOpacity>
  );

  // ---------- DOCTOR CARD USING DoctorCard COMPONENT ----------
  const renderDoctor = ({ item }: any) => (
    <DoctorCard
      doctor={item}
      isFav={!!favorites[item.id]}
      onToggleFav={() => toggleFav(item.id)}
      onBook={(d) => navigation.navigate('Booking', { doctor: d })}
    />
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: s(110) }}>
        {/* -------- HEADER -------- */}
        <View style={[styles.headerRow, { paddingHorizontal: padding, paddingTop: s(12) }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* header avatar: ensure image fits and doesn't crop */}
            <View style={{ width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2, overflow: 'hidden', backgroundColor: '#ddd' }}>
              <Image
                source={require('../assets/Pic.png')}
                style={{ width: '110%', height: '110%', transform: [{ translateY: -2 }] }}
                resizeMode="cover"
              />
            </View>

            <View style={{ marginLeft: s(10) }}>
              <Text style={[styles.welcome, { fontSize: s(12), color: theme.subtext ?? theme.muted }]}>Welcome Back</Text>
              <Text style={[styles.username, { fontSize: s(16), color: theme.text, marginTop: s(2) }]}>Andrew Smith</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.navigate('SearchScreen')} style={[styles.headerIconBtn, { marginLeft: s(10), padding: s(8), borderRadius: s(10) }]}>
              <Ionicons name="search" size={s(20)} color={theme.text} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => alert('Favorites')} style={[styles.headerIconBtn, { marginLeft: s(10), padding: s(8), borderRadius: s(10) }]}>
              <Ionicons name="heart-outline" size={s(20)} color={theme.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* -------- UPCOMING -------- */}
        <View style={{ paddingHorizontal: padding, marginTop: s(12) }}>
          <Text style={[styles.sectionTitle, { fontSize: s(16), fontWeight: '700', color: theme.text }]}>Upcoming Appointments</Text>

          <FlatList
            data={UPCOMING}
            keyExtractor={(i) => i.id}
            horizontal
            renderItem={renderUpcoming}
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={{ width: s(12) }} />}
            contentContainerStyle={{ paddingVertical: s(10) }}
          />
        </View>

        {/* -------- CATEGORIES -------- */}
        <View style={{ paddingHorizontal: padding, marginTop: s(10) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={[styles.sectionTitle, { fontSize: s(16), fontWeight: '700', color: theme.text }]}>Categories</Text>
            <TouchableOpacity onPress={() => alert('See all categories')}>
              <Text style={[styles.link, { color: theme.primary, fontSize: s(13) }]}>See all</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={CATEGORIES}
            keyExtractor={(c) => c.id}
            renderItem={renderCategory}
            numColumns={4}
            columnWrapperStyle={{ justifyContent: 'space-between', marginTop: s(12) }}
            contentContainerStyle={{ paddingVertical: s(6) }}
            scrollEnabled={false}
          />
        </View>

        {/* -------- FIND DOCTORS -------- */}
        <View style={{ paddingHorizontal: padding, marginTop: s(12) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={[styles.sectionTitle, { fontSize: s(16), fontWeight: '700', color: theme.text }]}>Find Doctors</Text>
            <TouchableOpacity onPress={() => alert('See all doctors')}>
              <Text style={[styles.link, { color: theme.primary, fontSize: s(13) }]}>See all</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={DOCTORS}
            keyExtractor={(d) => d.id}
            renderItem={renderDoctor}
            ItemSeparatorComponent={() => <View style={{ height: s(12) }} />}
            contentContainerStyle={{ paddingTop: s(12), paddingBottom: s(6) }}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  // Header
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  userAvatar: { backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  welcome: { },
  username: { fontWeight: '700' },
  headerIconBtn: { },

  // Upcoming cards
  upCard: {
    // visual-only defaults; most sizing set inline for responsiveness
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 3,
  },
  upRow: { flexDirection: 'row' },
  upAvatar: { backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  upAvatarText: { color: '#fff', fontWeight: '700' },
  upName: { color: '#fff', fontWeight: '700' },
  upSpec: { color: '#DDE6FF' },
  upBottomRow: { flexDirection: 'row', justifyContent: 'space-between' },
  upSub: { color: '#fff' },

  // Categories
  catBtn: { alignItems: 'center', justifyContent: 'center' },
  catLabel: { },

  // Section headers
  sectionTitle: { },
  link: { fontWeight: '600' },
});
