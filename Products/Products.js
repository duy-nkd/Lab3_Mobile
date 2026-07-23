import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Card, Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const Products = () => {
    const [data, setData] = useState([]);
    const filePath = 'https://dummyjson.com/products/';

    useEffect(() => {
        fetch(filePath)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then((d) => {
                setData(d.products);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    }, []);

    const renderItem = ({ item }) => (
        <Card style={styles.card}>
            <Card.Content style={styles.cardContent}>
                <View style={styles.row}>
                    {item.images && item.images.length > 0 ? (
                        <Card.Cover source={{ uri: item.images[0] }} style={styles.cardImage} />
                    ) : (
                        <View style={styles.cardImagePlaceholder} />
                    )}

                    <View style={styles.details}>
                        <Text variant="titleLarge" style={styles.title}>Title: {item.title}</Text>
                        <Text style={styles.text} numberOfLines={2}>Description: {item.description}</Text>
                        <Text style={styles.text}>Price: ${item.price}</Text>
                        <Text style={styles.discount}>Discount: {item.discountPercentage}% off</Text>
                        <Text style={styles.text}>Rating: {item.rating}</Text>
                        <Text style={styles.text}>Stock: {item.stock}</Text>
                        <Text style={styles.text}>Brand: {item.brand}</Text>
                        <Text style={styles.text}>Category: {item.category}</Text>

                        <Card.Actions style={styles.actions}>
                            <Button mode="contained" buttonColor="#2196F3" style={styles.button} labelStyle={styles.buttonLabel} onPress={() => { }}>
                                DETAIL
                            </Button>
                            <Button mode="contained" buttonColor="#2196F3" style={styles.button} labelStyle={styles.buttonLabel} onPress={() => { }}>
                                ADD
                            </Button>
                            <Button mode="contained" buttonColor="#2196F3" style={styles.button} labelStyle={styles.buttonLabel} onPress={() => { }}>
                                DELETE
                            </Button>
                        </Card.Actions>
                    </View>
                </View>
            </Card.Content>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text variant="headlineMedium" style={styles.headerTitle}>Product list</Text>
            <FlatList
                data={data.slice(0.10)} // Hiển thị 10 sản phẩm đầu tiên
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
            />
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5', // Màu nền xám nhạt cho toàn bộ màn hình
    },
    headerTitle: {
        textAlign: 'center',
        marginVertical: 15,
        fontWeight: 'bold',
    },
    listContainer: {
        paddingHorizontal: 10,
        paddingBottom: 20,
    },
    card: {
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 6,
    },
    cardContent: {
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    cardImage: {
        width: 86,
        height: 86,
        borderRadius: 4,
        marginRight: 12,
        backgroundColor: '#eee',
    },
    cardImagePlaceholder: {
        width: 86,
        height: 86,
        borderRadius: 4,
        marginRight: 12,
        backgroundColor: '#e0e0e0',
    },
    details: {
        flex: 1,
        minWidth: 0,
    },
    title: {
        fontWeight: 'bold',
        color: '#555',
        fontSize: 18,
        marginBottom: 2,
    },
    text: {
        fontSize: 13,
        color: '#777',
        lineHeight: 18,
    },
    discount: {
        fontSize: 13,
        color: 'green',
        marginTop: 2,
    },
    actions: {
        justifyContent: 'flex-start',
        paddingHorizontal: 0,
        paddingTop: 8,
        paddingBottom: 0,
        flexWrap: 'wrap',
        marginLeft: -4,
    },
    button: {
        borderRadius: 3,
        minWidth: 74,
        marginRight: 8,
        marginBottom: 6,
    },
    buttonLabel: {
        fontSize: 12,
        fontWeight: '700',
        marginHorizontal: 0,
    },
});

export default Products;