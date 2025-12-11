// src/context/ThemeProvider.tsx
import  { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AppMode = 'dark' | 'light' | 'system';
const STORAGE_KEY = 'USER_THEME_PREFERENCE_V2';

/**
 * Theme tokens shape — extend with any tokens you need (fonts, radii, spacings etc.)
 */
export type ThemeType = {
  mode: 'dark' | 'light';
  // surfaces
  bg: string; // app background
  surface: string; // main cards / sheet background
  card: string; // slightly different surface for cards
  border: string;
  shadow: string;

  // text
  text: string;
  subtext: string;
  placeholder: string;
  link: string;

  // primary
  primary: string;
  primaryDisabled: string;
  continueText: string;

  // inputs & icons
  inputBg: string;
  inputBorder: string;
  icon: string;

  // misc
  hr: string;
  socialBg: string;
  success: string;
  warning: string;
  error: string;

  // nav / status
  statusBar: 'dark-content' | 'light-content';
  navBar: string;
  tabBar: string;
};

/* -------------------------
   The token values
   (tweak to exactly match your Figma colors)
   ------------------------- */
export const LightTheme: ThemeType = {
  mode: 'light',
  bg: '#F5F6F8',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E6E6E6',
  shadow: 'rgba(12, 16, 24, 0.06)',

  text: '#0B0F17',
  subtext: '#6B7280',
  placeholder: '#9CA3AF',
  link: '#2962FF',

  primary: '#2962FF',
  primaryDisabled: '#9DB9FF',
  continueText: '#FFFFFF',

  inputBg: '#FFFFFF',
  inputBorder: '#E8EDF5',
  icon: '#6B7280',

  hr: '#E6E6E6',
  socialBg: '#FFFFFF',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#FF4D4D',

  statusBar: 'dark-content',
  navBar: '#FFFFFF',
  tabBar: '#FFFFFF',
};

export const DarkTheme: ThemeType = {
  mode: 'dark',
  bg: '#0B0F17', // page background in screenshot
  surface: '#0F1724', // large panels
  card: '#111318', // cards
  border: '#1F2933',
  shadow: 'rgba(0,0,0,0.6)',

  text: '#E6EEF6',
  subtext: '#9AA0A6',
  placeholder: '#717981',
  link: '#60A5FA',

  primary: '#2F6DF6',
  primaryDisabled: '#4D6FE8',
  continueText: '#FFFFFF',

  inputBg: '#121417', // dark input bg (fixed)
  inputBorder: '#252A31',
  icon: '#9AA0A6',

  hr: '#1F2933',
  socialBg: '#0F1724',
  success: '#22C55E',
  warning: '#FBBF24',
  error: '#F87171',

  statusBar: 'light-content',
  navBar: '#0B0F17',
  tabBar: '#0B0F17',
};

type ThemeContextValue = {
  theme: ThemeType;
  mode: AppMode;
  setMode: (m: AppMode) => Promise<void>;
  toggle: () => Promise<void>;
  resetToSystem: () => Promise<void>;
  loading: boolean;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * ThemeProvider
 * - stores user preference in AsyncStorage
 * - supports 'system' mode that follows OS color scheme live
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sys = useColorScheme(); // 'dark' | 'light' | null
  const [mode, setModeState] = useState<AppMode>('system');
  const [loading, setLoading] = useState(true);

  // load stored preference
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored === 'dark' || stored === 'light' || stored === 'system') setModeState(stored as AppMode);
        else setModeState('system');
      } catch (e) {
        setModeState('system');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // listen for system changes only when mode === 'system'
  useEffect(() => {
    if (mode !== 'system') return;
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      // trigger re-render by updating state (we keep mode='system')
      setModeState((m) => (m === 'system' ? 'system' : m));
    });
    return () => sub.remove();
  }, [mode]);

  const setMode = async (m: AppMode) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, m);
    } catch {
      // ignore
    }
    setModeState(m);
  };

  const resetToSystem = async () => setMode('system');

  const toggle = async () => {
    // If user is following system, toggle to explicit opposite of current system
    if (mode === 'system') {
      const sysMode = (sys === 'dark' ? 'dark' : 'light') as AppMode;
      await setMode(sysMode === 'dark' ? 'light' : 'dark');
      return;
    }
    await setMode(mode === 'dark' ? 'light' : 'dark');
  };

  // resolved mode = if 'system' use useColorScheme result
  const resolved = useMemo<'dark' | 'light'>(() => {
    if (mode === 'system') return sys === 'dark' ? 'dark' : 'light';
    return mode === 'dark' ? 'dark' : 'light';
  }, [mode, sys]);

  const theme = useMemo(() => (resolved === 'dark' ? DarkTheme : LightTheme), [resolved]);
  const isDark = resolved === 'dark';

  const value: ThemeContextValue = {
    theme,
    mode,
    setMode,
    toggle,
    resetToSystem,
    loading,
    isDark,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

/* -------------------------
   Small helper component: ThemeToggle
   drop this into a header or profile screen
   ------------------------- */

import { TouchableOpacity, Text } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

export function ThemeToggle({ small = false }: { small?: boolean }) {
  const { mode, toggle, resetToSystem, isDark, loading, theme } = useTheme();

  if (loading) return null;

  return (
    <TouchableOpacity
      onPress={() => toggle()}
      style={{ padding: small ? 6 : 10, alignItems: 'center', justifyContent: 'center' }}
      accessibilityLabel="Toggle theme"
    >
      <Ionicons name={isDark ? 'moon' : 'sunny'} size={small ? 16 : 20} color={theme.text} />
      {/* optional small label */}
      {!small && <Text style={{ color: theme.subtext, fontSize: 11, marginTop: 2 }}>{mode === 'system' ? 'Auto' : isDark ? 'Dark' : 'Light'}</Text>}
    </TouchableOpacity>
  );
}
