import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Telas
import Principal from './src/Telas/Principal';
import Tela1 from './src/Telas/Tela1';
import Tela2 from './src/Telas/Tela2';
import Tela3 from './src/Telas/Tela3';


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let iconName;

          if (route.name === 'Tela1') {
            iconName = focused ? 'bluetooth' : 'bluetooth-outline';
          } else if (route.name === 'Tela2') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Tela3') {
            iconName = focused ? 'cog' : 'cog-outline';
          } 

          return (
            <Ionicons
              name={iconName}
              size={28}
              color={focused ? '#95d3ffff' : 'gray'}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Tela1" component={Tela1} />
      <Tab.Screen name="Tela2" component={Tela2} />
      <Tab.Screen name="Tela3" component={Tela3} />
    
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">

        <Stack.Screen
          name="Principal"
          component={Principal}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={Tabs}
          options={{
            title: 'RebirthProsthetics',
            headerStyle: { backgroundColor: '#000f65ff' },
            headerTintColor: '#FFF',
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}