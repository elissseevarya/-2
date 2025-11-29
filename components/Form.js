import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function Form({ addHandler }) {
  const [text, setValue] = useState('');

  const onChange = (text) => {
    setValue(text);
  };

  const handlePress = () => {
    addHandler(text);
    setValue('');
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Впишите задачу..."
        onChangeText={onChange}
        value={text}
      />
      <Button color="#007bff" title="Добавить" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
