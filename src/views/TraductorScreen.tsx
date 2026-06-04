//Elvis Jesus Hernandez | 2021-0805
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';
import BackGroundScreen from '../components/BackGroundScreen';
import { numberToSpanish } from '../utils/NumberTranslator';

export default function TraductorScreen() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const traducir = () => {
    const valor = Number(numero);
    setResultado(numberToSpanish(valor));
  };

  return (
    //Elvis Jesus Hernandez | 2021-0805
    <BackGroundScreen
      title="Traductor de números"
      subtitle=""
    >
      <TextInput
        style={styles.input}
        placeholder="Ejemplo: 245"
        placeholderTextColor="#94A3B8"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <Pressable style={styles.button} onPress={traducir}>
        <Text style={styles.buttonText}>Traducir número</Text>
      </Pressable>

      <Text style={styles.resultLabel}>Resultado:</Text>
      <Text style={styles.result}>{resultado}</Text>
    </BackGroundScreen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'rgba(15,23,42,0.75)',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 15,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  button: {
    backgroundColor: '#EC4899',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  resultLabel: {
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 18,
  },
  result: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 8,
    textTransform: 'capitalize',
  },
});