import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';

export default function Principal() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [abaAtiva, setAbaAtiva] = useState('login');

  const trocarAba = (aba) => {
    setAbaAtiva(aba);
    setEmail('');
    setSenha('');
    setNome('');
    setConfirmarSenha('');
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={true}
      >

        
        <TouchableOpacity
          style={styles.menu}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <MaterialIcons name="menu" size={35} color="white" />
        </TouchableOpacity>
        
        <View style={styles.top}>
          <Text style={styles.logo}>
            <Image
              source={require('../../../assets/logo.png')}
              style={styles.img_logo}
            />
            RebirthProsthetics
          </Text>
          <Text style={styles.title}>Comece Agora</Text>
          <Text style={styles.subtitle}>
            Crie sua conta ou faça log in e explore sobre o app
          </Text>
        </View>

        <View style={styles.card}>

          <View style={styles.tabs}>

            <TouchableOpacity
              style={abaAtiva === 'login' ? styles.tabActive : styles.tab}
              onPress={() => trocarAba('login')}
            >
              <Text style={abaAtiva === 'login' ? styles.tabTextActive : styles.tabText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={abaAtiva === 'signup' ? styles.tabActive : styles.tab}
              onPress={() => trocarAba('signup')}
            >
              <Text style={abaAtiva === 'signup' ? styles.tabTextActive : styles.tabText}>Sign Up</Text>
            </TouchableOpacity>

          </View>

          {abaAtiva === 'login' && (
            <>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="Digite seu email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />

              <Text style={styles.label}>Senha</Text>
              <TextInput
                placeholder="senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
              />

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Log In</Text>
              </TouchableOpacity>
            </>
          )}

          {abaAtiva === 'signup' && (
            <>
              <Text style={styles.label}>CPF</Text>
              <TextInput
                placeholder="Digite seu CPF"
                value={nome}
                onChangeText={setNome}
                style={styles.input}
              />

              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="Digite seu email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />

              <Text style={styles.label}>Nome</Text>
              <TextInput
                placeholder="Digite seu nome"
                value={nome}
                onChangeText={setNome}
                style={styles.input}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="********"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
              />

              <Text style={styles.label}>Confirmar Password</Text>
              <TextInput
                placeholder="********"
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                secureTextEntry
                style={styles.input}
              />

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>
            </>
          )}

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },

  container: {
    flex: 1,
    backgroundColor: '#0b0f2a',
  },

  top: {
    paddingTop: 80,
    paddingHorizontal: 25,
  },

  logo: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 30,
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: -30,
  },

  subtitle: {
    color: '#ccc',
    marginTop: 10,
  },

  card: {
    backgroundColor: '#f5f5f5',
    marginTop: 5,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    height: 800,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginBottom: 20,
  },

  tabActive: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
  },

  tab: {
    flex: 1,
    padding: 10,
  },

  tabText: {
    textAlign: 'center',
    color: '#777',
  },

  tabTextActive: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#000',
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    color: '#555',
  },

  input: {
    color: '#a3a2a2ff',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 45,
    marginBottom: 10,
    elevation: 2,
  },

  button: {
    backgroundColor: '#5A5CE6',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  menu: {
    position: 'absolute',
    left: 20,
    top: 40,
    zIndex: 10,
  },
});
