import React, { ComponentProps } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import HomeScreen from './src/views/HomeScreen';
import SumadoraScreen from './src/views/SumadoraScreen';
import TablaScreen from './src/views/TablaScreen';
import TraductorScreen from './src/views/TraductorScreen';
import ExperienciaPersonalScreen from './src/views/ExperienciaPersonalScreen';
 
type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: '#00000000',
          tabBarStyle: {
            position: 'absolute',
            height: 92,
            margin: 16,
            marginBottom: 10,
            paddingBottom: 0,
            paddingHorizontal: 0,
            paddingVertical: 0,
            borderRadius: 28,
            backgroundColor: '#00000000',
            borderTopWidth: 0,
            elevation: 15,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
            marginBottom: 0,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName: MaterialIconName = 'home';

            switch (route.name) {
              case 'Inicio':
                iconName = 'home';
                break;
              case 'Sumadora':
                iconName = 'calculate';
                break;
              case 'Traductor':
                iconName = 'translate';
                break;
              case 'Tabla':
                iconName = 'table-chart';
                break;
              case 'Video':
                iconName = 'video-library';
                break;
            }

            return <MaterialIcons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Sumadora" component={SumadoraScreen} />
        <Tab.Screen name="Traductor" component={TraductorScreen} />
        <Tab.Screen name="Tabla" component={TablaScreen} />
        <Tab.Screen name="Video" component={ExperienciaPersonalScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}