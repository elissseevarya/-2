import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import Header from './components/Header';
import ListItem from './components/List';
import Form from './components/Form';

export default function App() {
  const [listOfItems, setListOfItems] = useState([
    { text: 'Купить молоко', key: '1' },
    { text: 'Сделать зарядку', key: '2' },
    { text: 'Почитать книгу', key: '3' },
  ]);

  const addHandler = (text) => {
    if (text.trim().length > 0) {
      setListOfItems((list) => [
        { text, key: Math.random().toString() },
        ...list,
      ]);
    }
  };

  const deleteHandler = (key) => {
    setListOfItems((list) => list.filter((el) => el.key !== key));
  };

  return (
    <View style={styles.container}>
      <Header />
      <Form addHandler={addHandler} />
      <FlatList
        data={listOfItems}
        renderItem={({ item }) => (
          <ListItem el={item} deleteHandler={deleteHandler} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
});
