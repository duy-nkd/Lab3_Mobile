import React, { useState } from "react";
import { BottomNavigation } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

import ProductList from "./Products/Products";
import Add from "./Products/Add";
import ProductDetail from "./Products/Product_Detail";
import ProductSearch from "./Products/Product_Search";

export default function App() {

  const [index, setIndex] = useState(0);

  const [routes] = useState([
    { key: "ProductList", title: "Products", focusedIcon: "view-list" },
    { key: "Product_Add", title: "Add", focusedIcon: "plus-circle" },
    { key: "ProductSearch", title: "Search", focusedIcon: "text-search" },
    { key: "Product_Detail", title: "Detail", focusedIcon: "information-outline" },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    ProductList: ProductList,
    Product_Add: Add,
    ProductSearch: ProductSearch,
    Product_Detail: ProductDetail,
  });

  return (
    <SafeAreaProvider>
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
      />
    </SafeAreaProvider>
  );
}