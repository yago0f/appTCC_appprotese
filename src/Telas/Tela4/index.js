import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Tela1({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Tela 4</Text>

      <Button
        title="Ir para Tela 1"
        onPress={() => navigation.navigate("Tela1")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});