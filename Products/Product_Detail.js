import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Card, Text } from "react-native-paper";

export default function Product_Details(){
    const [data,setData] = useState([])
    const filePath='https://dummyjson.com/products/2';

    useEffect(() => {
        fetch(filePath)
            .then((response) =>{
                if(!response.ok){
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then((d) =>{
                setData(d);
            })
            .catch((error) =>{
                console.error('Error fetch data:', error);
            });
    });
    return (

        <ScrollView style={styles.container}>

        <Card>

        <Card.Title style={styles.header} title="Product Detail" />

        <Card.Cover
            source={{ uri: data.thumbnail }}
        />

        <Card.Content>

        <Text style={styles.title}>
        Title: {data.title}
        </Text>

        <Text>
        Description: {data.description}
        </Text>

        <Text>
        Price: ${data.price}
        </Text>

        <Text>
        Discount: {data.discountPercentage}%
        </Text>

        <Text>
        Rating: {data.rating}
        </Text>

        <Text>
        Stock: {data.stock}
        </Text>

        <Text>
        Brand: {data.brand}
        </Text>

        <Text>
        Category: {data.category}
        </Text>

        </Card.Content>

        </Card>

        </ScrollView>

        );
}
const styles = StyleSheet.create({

container:{
    flex:1,
    padding:10,
},
header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20
  },
title:{
    fontSize:20,
    fontWeight:"bold",
    marginVertical:10,
}

});

