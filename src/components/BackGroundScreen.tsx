
//Elvis Jesus Hernandez | 2021-0805
import React, { ReactNode, useRef } from 'react';
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function BackGroundScreen({ title, subtitle, children }: Props) {
  const float = useRef(new Animated.Value(0)).current;

  return (
    <LinearGradient colors={['#020617', '#111827', '#312E81']} style={styles.root}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <SafeAreaView style={styles.flex}>
            <Animated.Text style={styles.watermarkI}>I</Animated.Text>
            <Animated.Text style={styles.watermarkE}>E</Animated.Text>

            <Animated.View style={[styles.circleOne, { transform: [{ translateY: float }] }]} />
            <Animated.View style={styles.circleTwo} />

            <View style={styles.content}>
              <View style={styles.header}>
                <Text style={styles.appName}>Elvis Jesus Hernandez | 2021-0805</Text>
                <Text style={styles.title}>{title}</Text>
                {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
              </View>

              <View style={styles.card}>{children}</View>
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 22,
    paddingBottom: 60,
  },
  header: {
    marginTop: 18,
    marginBottom: 24,
  },
  appName: {
    color: '#A5B4FC',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 10,
  },
  subtitle: {
    color: '#CBD5E1',
    fontSize: 15,
    marginTop: 8,
    lineHeight: 22,
  },
  card: {
    flex: 1,
  backgroundColor: 'rgba(255, 255, 255, 0)',
  borderRadius: 30,
  padding: 18,
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.18)',
  },
  watermarkI: {
    position: 'absolute',
    right: 24,
    top: 20,
    fontSize: 40,
    color: '#3b6da5',
    fontWeight: '700',
  },
  watermarkE: {
    position: 'absolute',
    right: 29,
    top: 32.5,
    fontSize: 40,
    color: '#3b6da5',
    fontWeight: '700',
  },
  circleOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(99,102,241,0.35)',
    top: -60,
    left: -80,
  },
  circleTwo: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(236,72,153,0.35)',
    bottom: 80,
    right: -60,
  },
});