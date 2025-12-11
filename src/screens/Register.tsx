// src/screens/Signup.tsx
import React, { useEffect, useState } from 'react';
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
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useTheme } from '../context/ThemeProvider';

const { width } = Dimensions.get('window');

type Props = {
  navigation?: any;
};

export default function Signup({ navigation }: Props) {
  const { theme } = useTheme();

  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [touched, setTouched] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

  const validateAll = () => {
    const e: { name?: string; email?: string } = {};
    if (!fullName.trim()) e.name = 'Full name is required';
    if (!email.trim()) e.email = 'Email is required';
    else if (!emailRegex.test(email.trim())) e.email = 'Enter a valid email address';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  useEffect(() => {
    if (touched) {
      validateAll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullName, email]);

  const onSubmit = () => {
    setTouched(true);
    if (!validateAll()) return;

    // Direct navigation (no timeout)
    if (navigation?.navigate) {
      navigation.navigate('SetPass', { email: email.trim() });
    } else {
      alert('Account created (demo): ' + fullName);
    }
  };

  const disabled = !fullName.trim() || !email.trim() || !!errors.name || !!errors.email;

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack?.()}>
            <Ionicons name="arrow-back" size={22} color={theme.text} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: theme.text }]}>Sign Up</Text>

          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          {/* Full Name */}
          <Text style={[styles.label, { color: theme.muted }]}>Full Name</Text>
          <View style={[styles.inputCard, { backgroundColor: theme.inputBg, borderColor: errors.name ? theme.error : 'transparent', borderWidth: errors.name ? 1 : 0 }]}>
            <TextInput
              placeholder="Enter full name"
              placeholderTextColor={theme.placeholder}
              value={fullName}
              onChangeText={setFullName}
              style={[styles.input, { color: theme.text }]}
              returnKeyType="next"
            />
            <Ionicons name="eye-outline" size={20} color={errors.name ? theme.error : theme.icon} />
          </View>
          {errors.name ? <Text style={[styles.errorText, { color: theme.error }]}>{errors.name}</Text> : null}

          {/* Email */}
          <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>Email Address</Text>
          <View style={[styles.inputCard, { backgroundColor: theme.inputBg, borderColor: errors.email ? theme.error : 'transparent', borderWidth: errors.email ? 1 : 0 }]}>
            <TextInput
              placeholder="Enter email address"
              placeholderTextColor={theme.placeholder}
              value={email}
              onChangeText={setEmail}
              style={[styles.input, { color: theme.text }]}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="done"
              onBlur={() => {
                setTouched(true);
                validateAll();
              }}
            />
            <Ionicons name="eye-outline" size={20} color={errors.email ? theme.error : theme.icon} />
          </View>
          {errors.email ? <Text style={[styles.errorText, { color: theme.error }]}>{errors.email}</Text> : null}

          {/* Continue */}
          <TouchableOpacity
            style={[styles.continueBtn, { backgroundColor: disabled ? theme.primaryDisabled : theme.primary }]}
            onPress={onSubmit}
            disabled={disabled}
            activeOpacity={0.85}
          >
            <Text style={[styles.continueText, { color: theme.continueText }]}>Continue</Text>
          </TouchableOpacity>

          {/* Footer */}
          <Text style={[styles.smallMuted, { color:'#717981' }]}>
            Already have an account? <Text style={{ color: theme.link, fontWeight: '700' }} onPress={() => navigation?.navigate?.('Signup')}>Sign In</Text>
          </Text>

          {/* OR + social */}
          <View style={styles.hrRow}>
            <View style={[styles.hr, { backgroundColor: theme.hr }]} />
            <Text style={[styles.orText, { color:'#717981' }]}>Or</Text>
            <View style={[styles.hr, { backgroundColor: theme.hr }]} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.socialBg }]} onPress={() => alert('Google')}>
              <FontAwesome name="google" size={22} color="#DB4437" />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.socialBg }]} onPress={() => alert('Apple')}>
              <FontAwesome name="apple" size={22} color={theme.text} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.socialBg }]} onPress={() => alert('Facebook')}>
              <FontAwesome name="facebook" size={22} color="#1877F2" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const baseRadius = 14;
const styles = StyleSheet.create({
  root: { flex: 1 },
  topRow: { marginTop: 12, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { padding: 6, width: 40 },
  title: { fontSize: 22, fontWeight: '700' },
  content: { paddingHorizontal: 18, marginTop: 36 },
  label: { fontSize: 13, marginBottom: 8 },
  inputCard: { width: width - 36, borderRadius: baseRadius, paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', elevation: 2 },
  input: { flex: 1, fontSize: 16, marginRight: 10 },
  continueBtn: { marginTop: 22, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  continueText: { fontSize: 16, fontWeight: '600' },
  smallMuted: { textAlign: 'center', marginTop: 14, fontSize: 13 },
  hrRow: { flexDirection: 'row', alignItems: 'center', marginTop: 22, marginBottom: 12 },
  hr: { height: 1, flex: 1 },
  orText: { marginHorizontal: 10 },
  socialRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 },
  socialBtn: { width: 64, height: 64, borderRadius: 999, alignItems: 'center', justifyContent: 'center', elevation: 2 },
  errorText: { marginTop: 8, marginLeft: 6, fontSize: 13 },
});
