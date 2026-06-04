
//Elvis Jesus Hernandez | 2021-0805
import React, { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import BackGroundScreen from '../components/BackGroundScreen';

export default function SumadoraScreen() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  const sumar = () => {
    const a = Number(num1);
    const b = Number(num2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResultado(null);
      return;
    }

    setResultado(a + b);
  };

  return (
    <BackGroundScreen
      title="Sumadora"
      subtitle=""
    >
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Primer número"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={num1}
          
          onChangeText={setNum1}
        />

        <TextInput
          style={styles.input}
          placeholder="Segundo número"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />

        <Pressable style={styles.button} onPress={sumar}>
          <Text style={styles.buttonText}>Sumar</Text>
        </Pressable>

          <Text style={styles.resultLabel}>Resultado:</Text>
          <Text style={styles.result}>{resultado === null ? '' : resultado}</Text>
   
      </View>
    </BackGroundScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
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
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 4,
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
    marginTop: -8,
  },
  result: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    marginTop: -34,
    marginLeft: 100,
  },
});