import React from 'react';

import { StyleSheet } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/core';


import CustomDrawer from '../components/CustomDrawer';
// IMPORTAR AS TELAS QUE SERÃO USADAS NO APP
import Cadastro from '../screens/Cadastro';
import Home from '../screens/Home';
import Principal from '../Telas/Principal';
import Tela1 from '../Telas/Tela1';

const DrawerRoutes = () => {
    
    const Drawer = createDrawerNavigator();

    return (
    <Drawer.Navigator 
        screenOptions={{
            headerShown:false,
            drawerStyle:{
            width: 250,
            height: '100%',
            justifyContent: 'center',
            backgroundColor: '#f2f2f2',
            zIndex: 11,
            
            }
        }}
        drawerContent={props => <CustomDrawer />}
    >
        

        {/* COLOCAR OS NOMES DAS TELAS DO MENU LATERAL */}
        <Drawer.Screen 
            name="Principal"
            component={Principal}
            
        />

       <Drawer.Screen 
            name="Tela1"
            component={Tela1}
            
        />
      <Drawer.Screen 
            name="Tela2"
            component={Tela2}
            
        />     <Drawer.Screen 
            name="Tela3"
            component={Home}
            
        />
             <Drawer.Screen 
            name="Tela4"
            component={Tela4}
            
        />
    </Drawer.Navigator>
    )
}

export default DrawerRoutes;

const styles = StyleSheet.create({
    container:{
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#CFCFCF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },

    logout:{
        paddingTop: '190%',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    }
})