// src/components/DoctorCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeProvider';

export type Doctor = {
  id: string;
  name: string;
  specialty?: string;
  hospital?: string;
  rating?: number | string;
  time?: string;
  avatar?: any;
};

export default function DoctorCard({
  doctor,
  onBook,
  onToggleFav,
  isFav = false,
}: {
  doctor: Doctor;
  onBook?: (d: Doctor) => void;
  onToggleFav?: (d: Doctor) => void;
  isFav?: boolean;
}) {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.inputBorder }]}>
      <View style={styles.row}>
        {/* avatar container -- keep overflow hidden and center image so head isn't cut */}
        <View style={styles.avatarWrap}>
          <Image
            source={doctor.avatar ?? { uri: `https://i.pravatar.cc/100?u=${doctor.id}` }}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>{doctor.name}</Text>
          <Text style={[styles.meta, { color: theme.subtext }]} numberOfLines={1}>
            {(doctor.specialty ?? '') + (doctor.hospital ? ` | ${doctor.hospital}` : '')}
          </Text>

          <View style={styles.infoRow}>
            <Text style={[styles.rating, { color: theme.text }]}>{(doctor.rating ?? 0).toString()}</Text>
            <Text style={styles.star}>★</Text>
            <Ionicons name="time-outline" size={14} color={theme.subtext} style={{ marginLeft: 10 }} />
            <Text style={[styles.time, { color: theme.subtext }]}>{doctor.time}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => onToggleFav?.(doctor)} style={{ padding: 6 }} accessibilityLabel={`fav-${doctor.id}`}>
          <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={20} color={isFav ? '#FF4D67' : theme.primary} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => onBook?.(doctor)}
        activeOpacity={0.9}
        style={[styles.bookBtn, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.bookText, { color: theme.continueText }]}>Book Appointment</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    // subtle shadow (iOS/Android)
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center' },

  // avatar: wrapper + image to avoid cutting top
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '110%', // slightly larger so image always covers the circle (avoids hairline cropping)
    height: '110%',
    transform: [{ translateY: -2 }], // small nudge to show top of head better
  },

  name: { fontSize: 15, fontWeight: '700' },
  meta: { fontSize: 12, marginTop: 4 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  rating: { fontWeight: '700', fontSize: 13, marginRight: 6 },
  star: { color: '#FBBF24', marginRight: 10, fontSize: 13 },
  time: { marginLeft: 6, fontSize: 12 },
  bookBtn: {
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookText: { fontSize: 14, fontWeight: '700' },
});
