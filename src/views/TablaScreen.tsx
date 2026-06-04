
//Elvis Jesus Hernandez | 2021-0805
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import BackGroundScreen from '../components/BackGroundScreen';

export default function TablaScreen() {
  const [numero, setNumero] = useState('1');

  const valor = Number(numero) || 0;

  const aumentar = () => {
    setNumero(String(valor + 1));
  };

  const disminuir = () => {
    setNumero(String(valor - 1));
  };

  const filas = Array.from({ length: 13 }, (_, index) => {
    const multiplicador = index + 1;

    return {
      multiplicador,
      resultado: valor * multiplicador,
    };
  });

  return (
    <BackGroundScreen title="Generar Tablas" subtitle="">
      <View style={styles.container}>
        <View style={styles.fixedContent}>
          <View style={styles.counterContainer}>
            <Pressable style={styles.iconButton} onPress={disminuir}>
              <MaterialIcons
                name="remove"
                size={28}
                color="#FFFFFF"
              />
            </Pressable>

            <TextInput
              style={styles.input}
              placeholder="Número"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={numero}
              onChangeText={setNumero}
            />

            <Pressable style={styles.iconButton} onPress={aumentar}>
              <MaterialIcons
                name="add"
                size={28}
                color="#FFFFFF"
              />
            </Pressable>
          </View>
        </View>

        <ScrollView
           style={styles.tableScroll}
            contentContainerStyle={styles.tableScrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={true}
            nestedScrollEnabled={true}
            scrollEnabled={true}
        >
          <View style={styles.table}>
            {filas.map(item => (
              <View
                key={item.multiplicador}
                style={styles.row}
              >
                <Text style={styles.left}>
                  {valor} × {item.multiplicador}
                </Text>

                <Text style={styles.right}>
                  {item.resultado}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </BackGroundScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  fixedContent: {
    flexShrink: 0,
  },

  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },

  iconButton: {
    width: 54,
    height: 54,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  input: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 18,
    paddingHorizontal: 0,
    paddingVertical: 2,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    borderColor: 'transparent',
  },

  tableScroll: {
   flex: 1,
  minHeight: 0,
  maxHeight: 420,
  },

  tableScrollContent: {
    paddingBottom: 20,
      flexGrow: 1,
  },

  table: {
    gap: 2,
  },

  row: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  left: {
    color: '#E5E7EB',
    fontSize: 16,
    fontWeight: '700',
  },

  right: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
});