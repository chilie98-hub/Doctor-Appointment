// src/screens/CallScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Animated,
  useWindowDimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeProvider';

export default function CallScreen({ route, navigation }: any) {
  const { theme } = useTheme();
  const { width } = useWindowDimensions();
  const s = (n: number) => Math.round((n * width) / 390);

  const doctor = route?.params?.doctor ?? {
    id: 'd1',
    name: 'David H. Brown',
    avatar: require('../assets/Pic.png'),
  };

  // simple stopwatch
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setSeconds(s => s + 1) as any, 1000) as unknown as number;
    return () => {
      if (timerRef.current) clearInterval(timerRef.current as any);
    };
  }, []);

  function formatTime(sec: number) {
    const mm = Math.floor(sec / 60).toString().padStart(2, '0');
    const ss = (sec % 60).toString().padStart(2, '0');
    return `${mm}:${ss}`;
  }

  // small pulse animation for avatar background
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: false }),
      ]),
    ).start();
  }, [pulse]);

  const pulseBg = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.12)'],
  });

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 8 }}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Audio Call</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={{ alignItems: 'center', marginTop: s(18) }}>
        <Animated.View style={[styles.avatarWrap, { backgroundColor: pulseBg }] as any}>
          <Image source={doctor.avatar ?? require('../assets/Pic.png')} style={[styles.avatar, { width: s(140), height: s(140), borderRadius: s(70) }]} />
        </Animated.View>

        <Text style={[styles.callerName, { color: theme.text, marginTop: s(14) }]}>{doctor.name}</Text>
        <Text style={[styles.timer, { color: theme.primary }]}>{formatTime(seconds)}</Text>
      </View>

      <View style={{ flex: 1 }} />

      <View style={styles.controls}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%' }}>
          <TouchableOpacity style={styles.roundBtn} onPress={() => alert('Toggle mute')}>
            <Ionicons name="volume-high" size={24} color={theme.text} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.roundBtn, { backgroundColor: '#fff' }]} onPress={() => alert('Open keypad')}>
            <Ionicons name="keypad" size={24} color={theme.bg} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.roundBtn} onPress={() => alert('Toggle speaker')}>
            <Ionicons name="mic-off" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            // stop timer and go back
            if (timerRef.current) { clearInterval(timerRef.current as any); }
            navigation.goBack();
          }}
          style={[styles.hangup, { marginTop: 22 }]}
        >
          <Ionicons name="call" size={26} color="#fff" style={{ transform: [{ rotate: '135deg' }] }} />
        </TouchableOpacity>
      </View>

      <View style={{ height: 24 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  title: { fontWeight: '700', fontSize: 18 },

  avatarWrap: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { borderWidth: 4, borderColor: 'rgba(255,255,255,0.08)' },

  callerName: { fontWeight: '700', fontSize: 18 },
  timer: { marginTop: 6, fontSize: 14, fontWeight: '700' },

  controls: {
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  roundBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hangup: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F05656',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
