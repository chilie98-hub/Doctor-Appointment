// src/screens/SetPassword.tsx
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

export default function SetPassword({ navigation }: Props) {
  const { theme } = useTheme();

  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showNew, setShowNew] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [touched, setTouched] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ newPassword?: string; confirmPassword?: string }>({});

  const validate = () => {
    const e: { newPassword?: string; confirmPassword?: string } = {};
    if (!newPassword || newPassword.trim() === '') e.newPassword = 'Password is required';
    else if (newPassword.length < 6) e.newPassword = 'Password must be at least 6 characters';

    if (!confirmPassword || confirmPassword.trim() === '') e.confirmPassword = 'Confirm password is required';
    else if (confirmPassword !== newPassword) e.confirmPassword = "Passwords don't match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  useEffect(() => {
    if (touched) validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newPassword, confirmPassword]);

  const onSubmit = () => {
    setTouched(true);
    if (!validate()) return;
    navigation.navigate("Otp")
  };

  const disabled = !newPassword || !confirmPassword || !!errors.newPassword || !!errors.confirmPassword;

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* header */}
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack?.()}>
            <Ionicons name="arrow-back" size={22} color={theme.text} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: theme.text }]}>Set Password</Text>

          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          {/* New Password */}
          <Text style={[styles.label, { color: theme.muted }]}>New Password</Text>
          <View
            style={[
              styles.inputCard,
              { backgroundColor: theme.inputBg, borderColor: errors.newPassword ? theme.error : 'transparent', borderWidth: errors.newPassword ? 1 : 0 },
            ]}
          >
            <TextInput
              placeholder="New password"
              placeholderTextColor={theme.placeholder}
              secureTextEntry={!showNew}
              value={newPassword}
              onChangeText={setNewPassword}
              style={[styles.input, { color: theme.text }]}
              returnKeyType="next"
            />
            <TouchableOpacity onPress={() => setShowNew((s) => !s)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name={showNew ? 'eye' : 'eye-off'} size={20} color={errors.newPassword ? theme.error : theme.icon} />
            </TouchableOpacity>
          </View>
          {errors.newPassword ? <Text style={[styles.errorText, { color: theme.error }]}>{errors.newPassword}</Text> : null}

          {/* Confirm Password */}
          <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>Confirm Password</Text>
          <View
            style={[
              styles.inputCard,
              { backgroundColor: theme.inputBg, borderColor: errors.confirmPassword ? theme.error : 'transparent', borderWidth: errors.confirmPassword ? 1 : 0 },
            ]}
          >
            <TextInput
              placeholder="Confirm password"
              placeholderTextColor={theme.placeholder}
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={[styles.input, { color: theme.text }]}
              returnKeyType="done"
              onBlur={() => {
                setTouched(true);
                validate();
              }}
            />
            <TouchableOpacity onPress={() => setShowConfirm((s) => !s)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name={showConfirm ? 'eye' : 'eye-off'} size={20} color={errors.confirmPassword ? theme.error : theme.icon} />
            </TouchableOpacity>
          </View>
          {errors.confirmPassword ? <Text style={[styles.errorText, { color: theme.error }]}>{errors.confirmPassword}</Text> : null}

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

          {/* Or + social (visual only) */}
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

/* styles */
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
