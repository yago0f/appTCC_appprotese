import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DrawerActions, NavigationContainer } from '@react-navigation/native';
import DrawerRoutes from './drawer.routes';


import Principal from '../Telas/Principal'
import Tela1 from '../Telas/Tela1'
import Tela2 from '../Telas/Tela2'
import Tela3 from '../Telas/Tela3'
import Tela4 from '../Telas/Tela4'


const Stack = createNativeStackNavigator();

function StackNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            <Stack.Screen name="Principal" component={DrawerRoutes} />
            <Stack.Screen name="Tela1" component={Tela1} />
            <Stack.Screen name="Tela2" component={Tela2} />
            <Stack.Screen name="Tela3" component={Tela3} />
            <Stack.Screen name="Tela4" component={Tela4} />
            <Stack.Screen name="ContaScreen" component={ContaScreen} />
            <Stack.Screen name="AparenciaScreen" component={AparenciaScreen} />
            <Stack.Screen name="IdiomaScreen" component={IdiomaScreen} />
            <Stack.Screen name="FaqScreen" component={FaqScreen} />
            <Stack.Screen name="SobreScreen" component={SobreScreen} />
            <Stack.Screen name="ProteseScreen" component={ProteseScreen} />
        </Stack.Navigator>
    )
}

function AppRoutes() {
    return (
        <NavigationContainer>
            <StackNavigator />
        </NavigationContainer>
    )
}
export default AppRoutes