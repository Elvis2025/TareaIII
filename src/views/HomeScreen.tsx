
//Elvis Jesus Hernandez | 2021-0805
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import BackGroundScreen from '../components/BackGroundScreen';

export default function HomeScreen() {
  return (
    <BackGroundScreen title="Hola" subtitle="Bienvenido a la tarea III de programación móvil">

      <View style={styles.profileBox}>
        <Image
          source={require('../../assets/elvis-foto.jpeg')}
          style={styles.photo}
          />

        <Text style={styles.name}>Elvis Jesús Hernández</Text>
        <Text style={styles.info}>Matrícula: 2021-0805</Text>
      </View>
    </BackGroundScreen>
  );
}

const styles = StyleSheet.create({
  profileBox: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  photo: {
    width: 135,
    height: 135,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    marginBottom: 18,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  info: {
    color: '#E5E7EB',
    fontSize: 15,
    marginTop: 8,
    textAlign: 'center',
  },
  badge: {
    marginTop: 24,
    backgroundColor: 'rgba(255,255,255,0.18)',
    padding: 14,
    borderRadius: 18,
  },
  badgeText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '800',
  },
});