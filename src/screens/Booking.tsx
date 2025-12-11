// src/screens/Booking.tsx
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  useWindowDimensions,
  Modal,
  FlatList,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeProvider';

type Doctor = {
  id: string;
  name: string;
  specialty?: string;
  hospital?: string;
  rating?: number;
  time?: string;
  avatar?: any; // require('../assets/...png')
};

type Props = {
  route: { params?: { doctor?: Doctor } };
  navigation: any;
};

const DESIGN_WIDTH = 390;
const scale = (size: number, width: number) => Math.round((size * width) / DESIGN_WIDTH);

export default function Booking({ route, navigation }: Props) {
  const { width } = useWindowDimensions();
  const s = (n: number) => scale(n, width);

  const { theme } = useTheme();

  const doctor: Doctor =
    route?.params?.doctor ?? ({
      id: 'tmp',
      name: 'David H. Brown',
      specialty: 'Psychologists',
      hospital: 'Apollo hospital',
      rating: 4.8,
      time: '10:30am - 5:30pm',
      // placeholder: replace with your asset path if needed
      avatar: require('../assets/DoctorImage.png'),
    } as Doctor);

  // example schedules
  const schedules = [
    '10:30am - 11:30am',
    '11:30am - 12:30pm',
    '12:30pm - 1:30pm',
    '2:30am - 3:30pm',
    '3:30am - 4:30pm',
    '4:30am - 5:30pm',
  ];

  const [dayModal, setDayModal] = useState(false);
  const [monthModal, setMonthModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>('13 Sat');
  const [selectedMonth, setSelectedMonth] = useState<string | null>('May');
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>('2:30am - 3:30pm');

  // generate next 14 days
  const nextDays = useMemo(() => {
    const out: { key: string; label: string }[] = [];
    const now = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const label = d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }); // "Sat 13"
      out.push({ key: d.toISOString(), label });
    }
    return out;
  }, []);

  const months = useMemo(
    () => [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    []
  );

  const onBook = () => {
    if (!selectedDay || !selectedMonth || !selectedSchedule) {
      Alert.alert('Missing info', 'Please select date and schedule.');
      return;
    }
    const fullDateLabel = `${selectedDay} ${selectedMonth}`;
    navigation.navigate('AppointmentDetails', {
      doctor,
      dateLabel: fullDateLabel,
      schedule: selectedSchedule,
    });
  };

  // used inside modals
  const cardBg = (theme as any).surface ?? '#ffffff';
  const subText = (theme as any).subtext ?? '#717981';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg, paddingTop: Platform.OS === 'android' ? s(8) : 0 }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: s(32) }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.headerRow, { paddingHorizontal: s(16), marginTop: s(8), marginBottom: s(12) }]}>
          <TouchableOpacity style={{ padding: s(6) }} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={s(22)} color={theme.text} />
          </TouchableOpacity>

          <Text style={{ flex: 1, textAlign: 'center', color: theme.text, fontWeight: '700', fontSize: s(18) }}>
            Doctor&apos;s Info
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity style={{ padding: s(6), marginRight: s(6) }} onPress={() => Alert.alert('Search')}>
              <Ionicons name="search-outline" size={s(20)} color={theme.text} />
            </TouchableOpacity>
            <TouchableOpacity style={{ padding: s(6) }} onPress={() => Alert.alert('Favorite')}>
              <Ionicons name="heart-outline" size={s(20)} color={theme.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* TOP IMAGE — full width rectangle (like design) */}
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Image
            source={doctor.avatar ?? require('../assets/DoctorImage.png')}
            style={{
              width: '50%',
              height: s(260), // adjust to screenshot height
              resizeMode: 'cover',
            }}
          />
        </View>

        {/* Card that overlaps slightly */}
        <View
          style={[
            styles.card,
            {
              marginHorizontal: s(12),
              padding: s(18),
              borderRadius: s(22),
              backgroundColor: cardBg,
              marginTop: -s(20),
            },
          ]}
        >
          {/* Name + rating */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(18) }}>{doctor.name}</Text>
              <Text style={{ color: subText, marginTop: s(6), fontSize: s(13) }}>
                {doctor.specialty ?? 'Psychologists'} {doctor.hospital ? `| ${doctor.hospital}` : ''}
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: s(10) }}>
                <Ionicons name="time-outline" size={s(14)} color={subText} />
                <Text style={{ color: subText, marginLeft: s(6), fontSize: s(13) }}>{doctor.time ?? '10:30am - 5:30pm'}</Text>
              </View>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ color: theme.text, fontWeight: '700', marginRight: s(4), fontSize: s(15) }}>
                  {(doctor.rating ?? 4.8).toFixed(1)}
                </Text>
                <Text style={{ color: '#FBBF24', fontSize: s(16) }}>★</Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: theme.hr, marginVertical: s(16) }} />

          {/* Stats row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: s(12) }}>
            <View style={styles.statItem}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(15) }}>15yr</Text>
              <Text style={{ color: subText, marginTop: s(4), fontSize: s(12) }}>Experience</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(15) }}>50+</Text>
              <Text style={{ color: subText, marginTop: s(4), fontSize: s(12) }}>Treated</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(15) }}>$25.00</Text>
              <Text style={{ color: subText, marginTop: s(4), fontSize: s(12) }}>Hourly Rate</Text>
            </View>
          </View>

          {/* Select Date header */}
          <Text style={{ color: theme.text, fontWeight: '700', marginTop: s(8), marginBottom: s(10), fontSize: s(14) }}>
            Select Date
          </Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: s(12) }}>
            {/* Day */}
            <TouchableOpacity
              onPress={() => setDayModal(true)}
              style={[
                styles.dateBox,
                {
                  flex: 1,
                  marginRight: s(8),
                  height: s(48),
                  borderRadius: s(12),
                  backgroundColor: theme.inputBg,
                  borderColor: theme.hr,
                },
              ]}
            >
              <Text style={{ color: selectedDay ? theme.text : theme.placeholder, fontSize: s(14) }}>{selectedDay ?? 'Day'}</Text>
              <Ionicons name="chevron-down" size={s(18)} color={theme.placeholder} />
            </TouchableOpacity>

            {/* Month */}
            <TouchableOpacity
              onPress={() => setMonthModal(true)}
              style={[
                styles.dateBox,
                {
                  flex: 1,
                  marginLeft: s(8),
                  height: s(48),
                  borderRadius: s(12),
                  backgroundColor: theme.inputBg,
                  borderColor: theme.hr,
                },
              ]}
            >
              <Text style={{ color: selectedMonth ? theme.text : theme.placeholder, fontSize: s(14) }}>{selectedMonth ?? 'Month'}</Text>
              <Ionicons name="chevron-down" size={s(18)} color={theme.placeholder} />
            </TouchableOpacity>
          </View>

          {/* Schedules */}
          <Text style={{ color: theme.text, fontWeight: '700', marginTop: s(8), marginBottom: s(10), fontSize: s(14) }}>Schedules</Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {schedules.map((slot) => {
              const selected = selectedSchedule === slot;
              return (
                <TouchableOpacity
                  key={slot}
                  onPress={() => setSelectedSchedule(slot)}
                  style={{
                    width: '48%',
                    paddingVertical: s(10),
                    marginBottom: s(8),
                    borderRadius: s(22),
                    alignItems: 'center',
                    backgroundColor: selected ? theme.primary : theme.inputBg,
                    borderWidth: 1,
                    borderColor: selected ? theme.primary : theme.hr,
                  }}
                >
                  <Text style={{ color: selected ? theme.continueText : theme.text, fontSize: s(13) }}>{slot}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Book button */}
          <TouchableOpacity onPress={onBook} activeOpacity={0.9} style={{ marginTop: s(20), borderRadius: s(26), backgroundColor: theme.primary, paddingVertical: s(14), alignItems: 'center' }}>
            <Text style={{ color: theme.continueText, fontWeight: '700', fontSize: s(16) }}>Book Appointment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Day modal */}
      <Modal visible={dayModal} transparent animationType="slide" onRequestClose={() => setDayModal(false)}>
        <View style={modalStyles.backdrop}>
          <View style={[modalStyles.sheet, { backgroundColor: cardBg, paddingBottom: s(4) }]}>
            <View style={modalStyles.header}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(16) }}>Select Day</Text>
              <TouchableOpacity onPress={() => setDayModal(false)}>
                <Ionicons name="close" size={s(20)} color={theme.text} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={nextDays}
              keyExtractor={(i) => i.key}
              renderItem={({ item }) => (
                <TouchableOpacity style={[modalStyles.item, { borderBottomColor: theme.hr }]} onPress={() => { setSelectedDay(item.label); setDayModal(false); }}>
                  <Text style={{ color: theme.text, fontSize: s(14) }}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Month modal */}
      <Modal visible={monthModal} transparent animationType="slide" onRequestClose={() => setMonthModal(false)}>
        <View style={modalStyles.backdrop}>
          <View style={[modalStyles.sheet, { backgroundColor: cardBg, paddingBottom: s(4) }]}>
            <View style={modalStyles.header}>
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: s(16) }}>Select Month</Text>
              <TouchableOpacity onPress={() => setMonthModal(false)}>
                <Ionicons name="close" size={s(20)} color={theme.text} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={months}
              keyExtractor={(m) => m}
              renderItem={({ item }) => (
                <TouchableOpacity style={[modalStyles.item, { borderBottomColor: theme.hr }]} onPress={() => { setSelectedMonth(item); setMonthModal(false); }}>
                  <Text style={{ color: theme.text, fontSize: s(14) }}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 12,
    elevation: 4,
  },
  statItem: { alignItems: 'center', flex: 1 },
  dateBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, borderWidth: 1 },
});

const modalStyles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '60%', borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingHorizontal: 16, paddingVertical: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  item: { paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
});
