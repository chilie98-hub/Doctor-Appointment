// src/screens/SigninPassword.tsx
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
  route?: any;
};

export default function SigninPassword({ navigation, route }: Props) {
  const { theme } = useTheme();
  const email = route?.params?.email ?? '';

  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [touched, setTouched] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const validate = (v: string) => {
    if (!v || v.trim() === '') return 'Password is required';
    if (v.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  useEffect(() => {
    if (touched) setError(validate(password));
  }, [password, touched]);

  const onBlur = () => {
    setTouched(true);
    setError(validate(password));
  };

  const onSignIn = () => {
    setTouched(true);
    const e = validate(password);
    setError(e);
    if (e) return;

    // Direct sign-in (no timeout)
    navigation.navigate("Welcome")
  };

  const disabled = !!validate(password);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack?.()}>
            <Ionicons name="arrow-back" size={22} color={theme.text} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: theme.text }]}>Sign In</Text>

          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          <Text style={[styles.label, { color: theme.muted }]}>Password</Text>

          <View style={[styles.inputCard, { backgroundColor: theme.inputBg, borderColor: error ? theme.error : 'transparent', borderWidth: error ? 1 : 0 }]}>
            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="Enter password"
              placeholderTextColor={theme.placeholder}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              onBlur={onBlur}
              returnKeyType="done"
            />
            <TouchableOpacity onPress={() => setShowPassword((s) => !s)} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
              <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={20} color={error ? theme.error : theme.icon} />
            </TouchableOpacity>
          </View>

          {error ? <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text> : null}

          <TouchableOpacity onPress={() =>navigation.navigate("SetPass")} style={{ alignSelf: 'flex-end', marginTop: 8 }}>
            <Text style={{ color: theme.muted }}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.continueBtn, { backgroundColor: disabled ? theme.primaryDisabled : theme.primary }]}
            onPress={onSignIn}
            disabled={disabled}
            activeOpacity={0.85}
          >
            <Text style={[styles.continueText, { color: theme.continueText }]}>Sign In</Text>
          </TouchableOpacity>

          <Text style={[styles.smallMuted, { color:'#717981' }]}>
            Don’t have an account?
             <Text style={{ color: theme.link, fontWeight: '700' }}onPress={()=>navigation.navigate("Register")}>Create Account</Text>
          </Text>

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
