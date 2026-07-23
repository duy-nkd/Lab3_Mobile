import React, {useState} from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Add() {
    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const [price,setPrice] = useState('');
    const [discountPercentage,setDiscountPercentage] = useState('');
    const [rating,setRating] = useState('');
    const [stock,setStock] = useState('');
    const [brand,setBrand] = useState('');
    const [category,setCategory] = useState('');
    const [images,setImages] = useState('');
    const handleSubmit = () => {
        fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: title,
                description: description,
                price: price,
                discountPercentage: discountPercentage,
                rating: rating,
                stock: stock,
                brand: brand,
                category: category,
                images: images,
            }),
        })
            .then((response) => response.json())
            .then(console.log);
            Alert.alert('Add successfull');
    }

    return(
        <SafeAreaView style={styles.container}>
        <View style={styles.container}>
            <Text style={[styles.text, { color: "blue", fontWeight: "bold", fontSize: 25 }]}>Add a Product</Text>
            <Text>Title</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter title"
            />
            <Text>Description</Text>
            <TextInput
                style={styles.input}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
            />
            <Text>Price</Text>
            <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                placeholder="Enter price"
            />
            <Text>Discount Percentage</Text>
            <TextInput
                style={styles.input}
                value={discountPercentage}
                onChangeText={setDiscountPercentage}
                keyboardType="numeric"
                placeholder="Enter discount percentage"
            />
            <Text>Rating</Text>
            <TextInput
                style={styles.input}
                value={rating}
                onChangeText={setRating}
                keyboardType="numeric"
                placeholder="Enter rating"
            />
            <Text>Stock</Text>
            <TextInput
                style={styles.input}
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
                placeholder="Enter stock"
            />
            <Text>Brand</Text>
            <TextInput
                style={styles.input}
                value={brand}
                onChangeText={setBrand}
                placeholder="Enter brand"
            />
            <Text>Category</Text>
            <TextInput
                style={styles.input}
                value={category}
                onChangeText={setCategory}
                placeholder="Enter category"
            />
            <Text>Images</Text>
            <TextInput
                style={styles.input}
                value={images}
                onChangeText={setImages}
                placeholder="Enter images URL(s)"
            />
            <Button title="SUBMIT" onPress={handleSubmit} />
        </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    input: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
    },
    text: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: 'bold',
    }
});

