// src/screens/ChatScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  useWindowDimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeProvider';
import { getDoctorAvatar } from '../utils/loadAvatars';

type Doc = {
  id: string;
  name: string;
  specialty?: string;
  avatar?: any;
};

const SAMPLE: Doc[] = [
  { id: 'd1', name: 'David H. Brown', specialty: 'Psychologists', avatar: getDoctorAvatar(1) },
  { id: 'd2', name: 'Robert Johnson', specialty: 'Neurologist', avatar: getDoctorAvatar(2) },
  { id: 'd3', name: 'Laura White', specialty: 'Dentist', avatar: getDoctorAvatar(3) },
  { id: 'd4', name: 'Jennifer Miller', specialty: 'Pediatrician', avatar: getDoctorAvatar(4) },
  { id: 'd5', name: 'Brian Clark', specialty: 'Psychiatrist', avatar: getDoctorAvatar(5) },
  { id: 'd6', name: 'Jaden John', specialty: 'Cardiologist', avatar: getDoctorAvatar(6) },
];

export default function ChatScreen({ navigation }: { navigation: any }) {
  const { theme } = useTheme();
  const { width } = useWindowDimensions();
  const s = (n: number) => Math.round((n * width) / 390);

  function renderItem({ item }: { item: Doc }) {
    return (
      <View style={[styles.row, { borderBottomColor: theme.hr }]}>
        <View style={styles.left}>
          <Image source={item.avatar ?? require('../assets/Pic.png')} style={[styles.avatar, { width: s(48), height: s(48), borderRadius: s(24) }]} />
          <View style={{ marginLeft: 12 }}>
            <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
            <Text style={[styles.spec, { color: theme.subtext }]}>{item.specialty}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => navigation.navigate('Call', { doctor: item })} style={styles.iconBtn}>
            <Ionicons name="call-outline" size={22} color={theme.primary} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => alert('Open chat with ' + item.name)} style={styles.iconBtn}>
            <Ionicons name="chatbubble-outline" size={22} color={theme.subtext} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { borderBottomColor: theme.hr }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerLeft}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Chat</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={{ padding: 8 }} onPress={() => alert('Search')}>
            <Ionicons name="search-outline" size={20} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity style={{ padding: 8 }} onPress={() => alert('Favorites')}>
            <Ionicons name="heart-outline" size={20} color={theme.text} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={SAMPLE}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
        ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
  },
  headerLeft: { width: 40 },
  headerTitle: { flex: 1, textAlign: 'left', fontWeight: '700', fontSize: 18 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: { backgroundColor: '#ddd' },
  name: { fontWeight: '700', fontSize: 15 },
  spec: { fontSize: 13, marginTop: 2 },

  actions: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { padding: 8, marginLeft: 8 },
});
