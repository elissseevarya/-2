import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListItem({ el, deleteHandler }) {
  return (
    <TouchableOpacity onPress={() => deleteHandler(el.key)}>
      <Text style={styles.item}>{el.text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    marginTop: 10,
    backgroundColor: '#e9ecef',
    borderRadius: 10,
    fontSize: 16,
  },
});
