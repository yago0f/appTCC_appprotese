import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Tela1() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Barra de busca */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar Dispositivos"
          placeholderTextColor="#777"
          style={styles.input}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Icon name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsWrapper}>
        <View style={styles.tabs}>
          <TouchableOpacity style={styles.activeTab}>
            <Text style={styles.activeText}>Lista de Dispositivos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.inactiveTab}>
            <Text style={styles.inactiveText}>Pareados</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Conteúdo central */}
      <View style={styles.centerContent}>
        <View style={styles.plusButton}>
          <Icon name="add" size={40} color="#fff" />
        </View>

        <Text style={styles.infoText}>
          Ative o bluetooth para{"\n"}adicionar um dispositivo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEFF2',
    paddingTop: 50,
    paddingHorizontal: 16,
  },


  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  searchButton: {
    backgroundColor: '#1F2A5A',
    padding: 10,
    borderRadius: 20,
  },

  /* Tabs */
  tabsWrapper: {
    marginTop: 15,
    alignItems: 'flex-start',
    alignItems: 'center'
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    borderRadius: 25,
    padding: 3,
  },

  activeTab: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4C6EF5',
  },

  inactiveTab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  activeText: {
    color: '#4C6EF5',
    fontSize: 13,
    fontWeight: '500',
  },

  inactiveText: {
    color: '#333',
    fontSize: 13,
  },
  activeTab: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  inactiveTab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  activeText: {
    color: '#3B5BDB',
    fontWeight: '500',
    fontSize: 13,
  },
  inactiveText: {
    color: '#666',
    fontSize: 13,
  },

  /* Centro */
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1F2A5A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoText: {
    textAlign: 'center',
    color: '#444',
    fontSize: 14,
  },
});