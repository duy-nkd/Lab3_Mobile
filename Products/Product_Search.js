import React, {useEffect, useState} from "react";
import {
    View,
    FlatList,
    TextInput,
    StyleSheet,
    Button,
} from "react-native";
import { Card, Text } from "react-native-paper";



export default function Product_Search(){

    const [data,setData] = useState([]);
    const [value,setValue] = useState(['']);
    let filePath = 'https://dummyjson.com/products';

    const searchProduct = () => {
        if(value!='')
            filePath = 'https://dummyjson.com/products/search?q=' + value;
        fetch(filePath)
            .then((response) => {
                if(!response.ok){
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then((d) => {
                setData(d.products)
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    };
    return (
    <View style={styles.container}>

      <Text style={styles.header}>Search Product</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter product name..."
        value={value}
        onChangeText={setValue}
      />

      <Button
            title="Search"
            onPress={searchProduct}
        />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No products. Press Search to load data.
          </Text>
        }
        renderItem={({ item }) => (
          <Card style={styles.card}>

            <Card.Cover source={{ uri: item.thumbnail }} />

            <Card.Content>
              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text>Price: ${item.price}</Text>

              <Text>Category: {item.category}</Text>
            </Card.Content>

            <Card.Actions>
              <Button
                title="Detail"
                onPress={() => {}}
            />
            </Card.Actions>

          </Card>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 10,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  card: {
    marginVertical: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5,
  },

});


