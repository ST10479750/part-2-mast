// App.tsx

import React, { useState, useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native'; // Core navigation component
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // Stack navigator for screen transitions
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import all screens
import HomeScreen from './screens/HomeScreen';
import AddDishScreen from './screens/AddDishScreen';
import LoginScreen from './screens/LoginScreen'; // Screen 4
import MenuScreen from './screens/MenuScreen'; // Screen 3
import SpecialsScreen from './screens/SpecialScreen'; // Screen 2
import OrderScreen from './screens/OrderScreen'; // Screen 6

const THEME_ACCENT = '#FFD700'; // Gold/Yellow accent color (used in header)

// --- DATA STRUCTURE (Attribution: IIE varsity module Mast5112) ---
// Defines the structure for a single menu item
export interface MenuItem {
  id: string; // Unique identifier
  dishName: string;
  description: string;
  type: 'Dish' | 'Beverage'; // Categorization for Chef input
  course: 'Starter' | 'Main' | 'Dessert' | 'Soft Drink' | 'Alcoholic' | 'Hot Beverage'; // Expanded course list
  price: number;
}

// Define possible sorting keys (New Feature)
export type SortKey = 'name' | 'priceAsc' | 'priceDesc' | 'course' | 'type';

// Data Type for Navigation Parameters (Ensures type safety in navigation)
export type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Specials: undefined; // Screen 2
  Order: undefined; // Screen 6
  AddDish: undefined; // Screen 5
  Login: undefined; // Screen 4
};

const Stack = createNativeStackNavigator();

// Navigation prop type
type NavigationProp = {
  navigation: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
};

const App = () => {
  // Application State: Holds the menu items
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>('course');

  // Function to add a new item to the array state
  const addItem = (newItem: Omit<MenuItem, 'id'>) => {
    const newItemWithId: MenuItem = { ...newItem, id: Date.now().toString() };
    setMenuItems(prevItems => [...prevItems, newItemWithId]); 
  };

  // --- SORTING LOGIC (New Feature) ---
  const sortedItems = useMemo(() => {
    const sorted = [...menuItems]; 
    sorted.sort((a, b) => { //
      if (sortKey === 'name') return a.dishName.localeCompare(b.dishName);
      if (sortKey === 'priceAsc') return a.price - b.price;
      if (sortKey === 'priceDesc') return b.price - a.price;
      if (sortKey === 'course') return a.course.localeCompare(b.course);
      if (sortKey === 'type') return a.type.localeCompare(b.type);
      return 0;
    });
    return sorted;
  }, [menuItems, sortKey]);

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: styles.header, // Apply styling based on design
          headerTintColor: 'white',
          headerTitleStyle: styles.headerTitle
        }}
      >
        {/* Screen 1: Home/Chef Dashboard */}
        <Stack.Screen name="Home" options={{ title: "Chef's Dashboard" }}>
          {(props: NavigationProp) => 
            <HomeScreen 
              {...props} 
              menuItems={sortedItems} // Pass sorted data
              sortKey={sortKey} 
              setSortKey={setSortKey} // Pass sorting control
            />}
        </Stack.Screen>

        {/* Screen 3: Customer Menu View */}
        <Stack.Screen name="Menu" options={{ title: "Our Full Menu" }}>
            {(props: NavigationProp) => <MenuScreen {...props} menuItems={sortedItems} />}
        </Stack.Screen>

        {/* Screen 2: Specials View */}
        <Stack.Screen name="Specials" component={SpecialsScreen} options={{ title: "Today's Special" }} />

        {/* Screen 6: Order Screen */}
        <Stack.Screen name="Order" component={OrderScreen} options={{ title: "Final Order" }} />

        {/* Screen 5: Add Dish/Beverage */}
        <Stack.Screen name="AddDish" options={{ title: "Add Dish/Beverage" }}>
          {(props: NavigationProp) => <AddDishScreen {...props} addItem={addItem} />}
        </Stack.Screen>

        {/* Screen 4: Login */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Chef Login" }} />

      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1E1E1E',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: THEME_ACCENT // Themed accent color
  }
});

export default App;