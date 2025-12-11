// src/screens/PaymentMethods.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeProvider';
import { useBooking } from '../context/BookingProvider';

const DESIGN_WIDTH = 390;
const scale = (n: number, width: number) => Math.round((n * width) / DESIGN_WIDTH);

type Method = {
  id: string;
  label: string;
  rightLabel: string; // logo text (Visa, Gpay…)
};

const METHODS: Method[] = [
  { id: 'mastercard', label: 'Mastercard', rightLabel: '●●●' },
  { id: 'visa', label: 'Visa', rightLabel: 'VISA' },
  { id: 'payoneer', label: 'Payoneer', rightLabel: 'Payoneer' },
  { id: 'gpay', label: 'Gpay', rightLabel: 'G' },
  { id: 'paypal', label: 'Paypal', rightLabel: 'P' },
];

export default function PaymentMethods({ route, navigation }: { route?: any; navigation?: any }) {
  const { width } = useWindowDimensions();
  const { theme } = useTheme();
  const { addBooking } = useBooking();
  const s = (n: number) => scale(n, width);

  // params from AppointmentDetails screen
  const doctor = route?.params?.doctor;
  const dateLabel = route?.params?.dateLabel;
  const schedule = route?.params?.schedule;
  const message = route?.params?.message ?? '';

  const [selectedId, setSelectedId] = useState<string>('visa');
  const [loading, setLoading] = useState(false);

  const selectedMethod = METHODS.find(m => m.id === selectedId);

  const onNext = async () => {
    if (!dateLabel || !schedule || !selectedMethod) {
      Alert.alert('Missing info', 'Select date, time and payment method first.');
      return;
    }

    try {
      setLoading(true);

      await addBooking({
        doctor,
        dateLabel,
        schedule,
        message,
        method: selectedMethod.label,
      });

      Alert.alert('Success', 'Your appointment has been booked.');
      // go to Bookings tab (change if your navigator is different)
      navigation?.navigate?.('MainTabs');
    } catch (e) {
      Alert.alert('Error', 'Failed to save booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: s(12), paddingTop: s(8) }]}>
        <TouchableOpacity style={{ padding: s(8) }} onPress={() => navigation?.goBack?.()}>
          <Ionicons name="arrow-back" size={s(20)} color={theme.text} />
        </TouchableOpacity>

        <Text
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: s(16),
            fontWeight: '700',
            color: theme.text,
          }}
        >
          Payment Methods
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity style={{ padding: s(6) }}>
            <Ionicons name="search-outline" size={s(20)} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity style={{ padding: s(6) }}>
            <Ionicons name="heart-outline" size={s(20)} color={theme.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Select Method title row */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: s(18),
          marginTop: s(10),
          marginBottom: s(6),
        }}
      >
        <Text style={{ fontSize: s(16), fontWeight: '700', color: theme.text }}>
          Select Method
        </Text>

        <TouchableOpacity onPress={() => Alert.alert('Add', 'Add new payment method')}>
          <Ionicons name="add" size={s(22)} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Methods list */}
      <View style={{ paddingHorizontal: s(18), marginTop: s(4), flex: 1 }}>
        {METHODS.map(method => {
          const selected = selectedId === method.id;
          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => setSelectedId(method.id)}
              style={[
                styles.methodCard,
                {
                  borderRadius: s(14),
                  paddingVertical: s(14),
                  paddingHorizontal: s(14),
                  marginBottom: s(10),
                  backgroundColor: theme.surface ?? theme.inputBg,
                  borderColor: selected ? theme.primary : 'transparent',
                  borderWidth: selected ? 2 : 0,
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowOffset: { width: 0, height: 4 },
                  shadowRadius: 8,
                  elevation: 2,
                },
              ]}
            >
              {/* Left: radio circle + label */}
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: selected ? theme.primary : theme.hr,
                      width: s(22),
                      height: s(22),
                      borderRadius: s(22) / 2,
                    },
                  ]}
                >
                  {selected && (
                    <View
                      style={[
                        styles.radioInner,
                        {
                          backgroundColor: theme.primary,
                          width: s(12),
                          height: s(12),
                          borderRadius: s(12) / 2,
                        },
                      ]}
                    />
                  )}
                </View>

                <Text
                  style={{
                    marginLeft: s(10),
                    fontSize: s(15),
                    color: theme.text,
                    fontWeight: '500',
                  }}
                >
                  {method.label}
                </Text>
              </View>

              {/* Right: simple brand text (logo placeholder) */}
              <View style={{ justifyContent: 'center' }}>
                <Text
                  style={{
                    fontSize: s(16),
                    fontWeight: '700',
                    color: theme.primary,
                  }}
                >
                  {method.rightLabel}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Next button */}
      <View style={{ paddingHorizontal: s(18), paddingBottom: s(18) }}>
        <TouchableOpacity
          disabled={loading}
          onPress={onNext}
          style={{
            backgroundColor: loading ? theme.primaryDisabled : theme.primary,
            borderRadius: s(28),
            paddingVertical: s(14),
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: theme.continueText,
              fontWeight: '700',
              fontSize: s(16),
            }}
          >
            {loading ? 'Please wait…' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  radioOuter: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {},
});
