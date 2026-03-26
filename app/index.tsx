import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default function ExemploLogin() {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>E-mail para Login:</Text>
      
      <TextInput
        style={styles.input}
        placeholder="exemplo@email.com"
        value={email}
        onChangeText={setEmail}
        
        autoCapitalize="none"
        
        autoCorrect={false}
        
        keyboardType="email-address"
      />
      
      <Text style={styles.info}>Valor salvo: {email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  info: {
    marginTop: 10,
    color: '#666',
    fontStyle: 'italic',
  }
});