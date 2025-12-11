// src/screens/EnterOTP.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeProvider';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

type Props = {
  navigation?: any;
  route?: any;
};

export default function EnterOTP({ navigation, route }: Props) {
  const { theme } = useTheme();
  const email = route?.params?.email ?? 'user@example.com';

  // four digits
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [isResending, setIsResending] = useState<boolean>(false);

  // start countdown
  useEffect(() => {
    setSecondsLeft(60);
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isResending === false]); // reset when isResending toggles

  const onChangeDigit = (index: number, text: string) => {
    // only keep numeric single char
    const ch = text.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[index] = ch;
    setDigits(next);

    if (ch && index < inputsRef.current.length - 1) {
      // focus next
      const nextRef = inputsRef.current[index + 1];
      nextRef?.focus();
    }
  };

  const onKeyPress = (index: number, e: any) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (digits[index] === '') {
        // move to previous
        if (index > 0) {
          const prevRef = inputsRef.current[index - 1];
          prevRef?.focus();
          const next = [...digits];
          next[index - 1] = '';
          setDigits(next);
        }
      } else {
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      }
    }
  };

  const allFilled = digits.every((d) => d !== '');

  const onVerify = () => {
    if (!allFilled) return;
    const otp = digits.join('');
    // replace with real verification API call
    // For demo: if otp === '1234' success else alert
    // We'll just navigate or show alert
   navigation.navigate("Welcome")
  };

  const onResend = () => {
    // implement resend API here if needed
    setIsResending(true);
    setDigits(['', '', '', '']);
    inputsRef.current[0]?.focus();

    // Simulate resend: reset timer and toggle flag (no network)
    setSecondsLeft(60);
    setTimeout(() => {
      setIsResending(false);
    }, 500); // tiny delay to show action
  };

  const renderDigitInput = (index: number) => (
    <TextInput
      key={index}
      ref={(ref) => (inputsRef.current[index] = ref)}
      value={digits[index]}
      onChangeText={(t) => onChangeDigit(index, t)}
      onKeyPress={(e) => onKeyPress(index, e)}
      keyboardType="number-pad"
      returnKeyType="done"
      maxLength={1}
      style={[
        styles.otpBox,
        {
          backgroundColor: theme.inputBg,
          borderColor: 'rgba(246, 220, 220, 0)',
        },
      ]}
      placeholder="0"
      placeholderTextColor={theme.placeholder}
      selectionColor={theme.text}
      textAlign="center"
      onFocus={() => {
        // optionally clear the input on focus
      }}
    />
  );

  // format seconds as '59 s' as in design
  const formatSeconds = (s: number) => `${s} s`;

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack?.()}>
            <Ionicons name="arrow-back" size={22} color={theme.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.container}>
          <Text style={[styles.title, { color: theme.text }]}>Enter OTP</Text>

          <Text style={[styles.subtitle, { color:'#404142ff', marginTop: 8, textAlign: 'center' }]}>
            We've sent an OTP code to your email,
          </Text>
          <Text style={[styles.emailText, { color: theme.text, marginTop: 6 }]}>{email}</Text>

          <View style={{ height: 28 }} />

          <View style={styles.otpRow}>
            {Array.from({ length: 4 }).map((_, i) => renderDigitInput(i))}
          </View>

          <Text style={[styles.resendText, { color:"#717981", marginTop: 18 }]}>
            {secondsLeft > 0 ? (
              <>
                We will resend the code in <Text style={{ color: theme.primary }}>{formatSeconds(secondsLeft)}</Text>
              </>
            ) : (
              <>
                Didn’t receive?{' '}
                <Text style={{ color: theme.primary }} onPress={onResend}>
                  Resend
                </Text>
              </>
            )}
          </Text>

          <TouchableOpacity
            style={[styles.verifyBtn, { backgroundColor: allFilled ? theme.primary : theme.primary + '99' }]}
            onPress={onVerify}
            disabled={!allFilled}
            activeOpacity={0.85}
          >
            <Text style={[styles.verifyText, { color: theme.continueText }]}>Verify</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 12 }} onPress={() => navigation?.navigate?.('SigninPassword')}>
            <Text style={[styles.smallText, { color:"#717981" }]}>Remembered password? <Text style={{ color: theme.link }}onPress={()=>navigation.navigate("Signup")}>Sign In</Text></Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* styles */
const boxSize = Math.round((width - 80) / 6);
const styles = StyleSheet.create({
  root: { flex: 1 },
  headerRow: { paddingHorizontal: 18, marginTop: 10 },
  backBtn: { padding: 6, width: 40 },
  container: { paddingHorizontal: 28, alignItems: 'center', marginTop: 8 },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { fontSize: 14, color: '#9AA0A6' },
  emailText: { fontSize: 14, color: '#9AA0A6' },

  otpRow: {
    marginTop: 18,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
  },
  otpBox: {
    width: boxSize,
    height: boxSize,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    alignItems: 'center',
    justifyContent: 'center',
    // shadow / elevation
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    paddingVertical: 10,
  },

  resendText: { marginTop: 14, fontSize: 13, textAlign: 'center' },

  verifyBtn: {
    marginTop: 22,
    height: 52,
    borderRadius: 26,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyText: { fontSize: 16, fontWeight: '600' },

  smallText: { marginTop: 18, fontSize: 13, textAlign: 'center' },
});
