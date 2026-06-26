
import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importação das telas
import Principal from './src/Telas/Principal';
import Tela1 from './src/Telas/Tela1';
import Tela2 from './src/Telas/Tela2';
import Tela3 from './src/Telas/Tela3';
import Tela4 from './src/Telas/Tela4';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();


function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        let iconName;

    
        if (route.name === 'Tela1') {
          iconName = route.focused ? 'home' : 'home-outline';
        } else if (route.name === 'Tela2') {
          iconName = route.focused ? 'person' : 'person-outline';
        } else if (route.name === 'Tela3') {
          iconName = route.focused ? 'people' : 'people-outline';
        }else if (route.name === 'Tela4') {
          iconName = route.focused ? 'people' : 'people-outline';
        }

        return {
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            size = 28;
            color = focused ? '#00005eff' : 'gray';
            if (route.name === 'Tela1') iconName = focused ? 'bluetooth' : 'bluetooth-outline';
            else if (route.name === 'Tela2') iconName = focused ? 'person' : 'person-outline';
            else if (route.name === 'Tela3') iconName = focused ? 'search' : 'search-outline';
            else if (route.name === 'Tela4') iconName = focused ? 'rocket' : 'rocket-outline';
          
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarLabelStyle: { fontSize: 12 },
          tabBarActiveTintColor: '#3f64c7',
          tabBarInactiveTintColor: 'gray',
        };
      }}
    >
      <Tab.Screen name="Tela1" component={Tela1} />
      <Tab.Screen name="Tela2" component={Tela2} />
      <Tab.Screen name="Tela3" component={Tela3} />
      <Tab.Screen name="Tela4" component={Tela4} />
   
    </Tab.Navigator>
  );
}

// 🟦 Navegação principal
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
          name="Tela1"
          component={Tabs}
          options={{
            title: 'Meu Aplicativo',
            headerStyle: { backgroundColor: '#081adeff' },
            headerTintColor: '#FFF',
            headerShown: true,
          }}
        />
        <Stack.Screen name="Tela2" component={Tela2} />
        <Stack.Screen name="Tela3" component={Tela3} />
         <Stack.Screen name="Tela4" component={Tela4} />
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000c8fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
