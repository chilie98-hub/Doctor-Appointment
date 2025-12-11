// src/screens/Welcome.tsx
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DESIGN_WIDTH = 375;
const scale = (size: number, width: number) =>
  Math.round((size * width) / DESIGN_WIDTH);

export default function WelcomeText() {
  const { width } = useWindowDimensions();
  const navigation = useNavigation<any>();   // <-- yaha se navigation milega
  const s = (n: number) => scale(n, width);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: Math.max(20, width * 0.06) },
        ]}
      >
        <View style={{ height: s(30) }} />

        {/* Title small line */}
        <Text style={[styles.smallText, { fontSize: s(14) }]}>
          Welcome to the
        </Text>

        {/* Main big title */}
        <View style={{ marginTop: s(6), marginBottom: s(20) }}>
          <Text style={[styles.title, { fontSize: s(28), lineHeight: s(36) }]}>
            Medico - Doctors
          </Text>
          <Text style={[styles.title, { fontSize: s(28), lineHeight: s(36) }]}>
            Appointment &
          </Text>
          <Text style={[styles.title, { fontSize: s(28), lineHeight: s(36) }]}>
            Consultation App
          </Text>
          <Text style={[styles.title, { fontSize: s(28), lineHeight: s(36) }]}>
            UI Kits
          </Text>
        </View>

        {/* Paragraphs */}
        <Text
          style={[
            styles.paragraph,
            { fontSize: s(14), lineHeight: s(22), marginBottom: s(12) },
          ]}
        >
          This file is totally free for education purpose, for commercial
          licensee please contact us.
        </Text>

        <Text
          style={[styles.paragraph, { fontSize: s(14), lineHeight: s(22) }]}
        >
          We have a complete version of this app. Please check given link.
        </Text>

        {/* CONTACT BLOCK */}
        <View style={{ marginTop: s(40), alignItems: 'center' }}>
          <Text
            style={[
              styles.contactText,
              { fontSize: s(14), lineHeight: s(22), textAlign: 'center' },
            ]}
          >
            Contact me if you need a complete Medico -{'\n'}
            Doctors Appointment & Consultation App UI Kits.
          </Text>

          <Text
            style={[
              styles.emailText,
              { fontSize: s(15), marginTop: s(6), textAlign: 'center' },
            ]}
          >
            saeefalmahmud@gmail.com
          </Text>

          {/* Divider */}
          <View
            style={{
              width: '55%',
              height: 1,
              backgroundColor: '#D4D4D4',
              marginTop: s(20),
              marginBottom: s(30),
            }}
          />
        </View>

        {/* 100+ screens text */}
        <Text
          style={[
            styles.bigInfo,
            { fontSize: s(16), lineHeight: s(24), textAlign: 'center' },
          ]}
        >
          Get 100+ complete screens in the{'\n'}
          comprehensive app full version
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.accessBtn,
            {
              paddingVertical: s(12),
              paddingHorizontal: s(30),
              borderRadius: s(30),
            },
          ]}
          onPress={() => navigation.navigate('MainTabs')} // <-- ab yaha error nahi aayega
        >
          <Text style={[styles.accessBtnText, { fontSize: s(16) }]}>
            Access now!
          </Text>
        </TouchableOpacity>

        <View style={{ height: s(60) }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  container: {
    flexGrow: 1,
    paddingTop: 20,
    paddingBottom: 40,
  },
  smallText: {
    color: '#222',
    fontWeight: '400',
  },
  title: {
    color: '#111',
    fontWeight: '800',
  },
  paragraph: {
    color: '#6B7280',
    fontWeight: '400',
  },
  contactText: {
    color: '#333',
    fontWeight: '400',
  },
  emailText: {
    color: '#6366F1',
    fontWeight: '600',
  },
  bigInfo: {
    color: '#111',
    fontWeight: '500',
  },
  accessBtn: {
    backgroundColor: '#3B82F6',
    alignSelf: 'center',
    marginTop: 20,
  },
  accessBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
