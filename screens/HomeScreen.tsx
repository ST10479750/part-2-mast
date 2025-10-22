// screens/HomeScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 
import { MenuItem, SortKey } from '../App';

const THEME_ACCENT = '#FFD700'; // Gold/Yellow accent color
const THEME_BUTTON_BG = '#F5F5F5'; // Light button background

interface HomeScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  menuItems: MenuItem[];
  sortKey: SortKey;
  setSortKey: (key: SortKey) => void;
}

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: 'Sort by Course/Category', value: 'course' },
  { label: 'Sort by Name (A-Z)', value: 'name' },
  { label: 'Sort by Price (Low to High)', value: 'priceAsc' },
  { label: 'Sort by Price (High to Low)', value: 'priceDesc' },
  { label: 'Sort by Item Type (Dish/Bev)', value: 'type' },
];

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, menuItems, sortKey, setSortKey }) => {

  const totalItems = menuItems.length; //
  
  // Calculate average price (required for the full PoE)
  const averagePrice = totalItems > 0 
    ? menuItems.reduce((sum, item) => sum + item.price, 0) / totalItems
    : 0;

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: MenuItem }) => (
    //
    <TouchableOpacity 
      style={styles.menuItem} 
      // Example: Clicking a menu item leads to the specials/details screen
      onPress={() => navigation.navigate('Specials')}
    >
      <View style={styles.itemHeader}>
          <Text style={styles.dishName}>{item.dishName}</Text>
          <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
      </View>
      {/* Unique color coding for Dish vs Beverage */}
      <Text style={styles.courseTag}>{item.course} <Text style={{color: item.type === 'Dish' ? '#E9967A' : '#87CEEB'}}>({item.type})</Text></Text>
      <Text style={styles.description}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      
      <Text style={styles.brandTitle}>CHRISTOFFEL'S KITCHEN</Text>
      <Text style={styles.subTitle}>Chef's Dashboard</Text>
      
      {/* Chef Access Buttons */}
      <View style={styles.buttonRow}>
        <CustomButton
          title="Login"
          onPress={() => navigation.navigate('Login')}
          style={styles.manageButtonLeft}
        />
        <CustomButton
          title="Add New Item"
          onPress={() => navigation.navigate('AddDish')}
          style={styles.manageButtonRight}
        />
      </View>
      
      {/* Statistics Display */}
      <View style={styles.statsContainer}>
        <Text style={styles.statText}>
          Total Recipes: <Text style={styles.statValue}>{totalItems}</Text>
        </Text>
        <Text style={styles.statText}>
            Average Price: <Text style={styles.statValue}>R{averagePrice.toFixed(2)}</Text> 
        </Text>
      </View>
      
      {/* Sorting Control */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Sort View By:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={sortKey}
            onValueChange={(itemValue) => setSortKey(itemValue)}
            dropdownIconColor={THEME_ACCENT}
            style={styles.picker}
          >
            {SORT_OPTIONS.map(option => (
              <Picker.Item key={option.value} label={option.label} value={option.value} color="#000" />
            ))}
          </Picker>
        </View>
      </View>


      <Text style={styles.menuHeader}>Inventory & Status</Text>
      
      {/* FlatList for efficient menu item rendering */}
      {totalItems > 0 ? (
        <FlatList
          data={menuItems}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          style={styles.menuList}
        />
      ) : (
        <Text style={styles.emptyText}>The Kitchen is empty! Start cooking!</Text>
      )}

      <CustomButton
        title="View Live Customer Menu"
        onPress={() => navigation.navigate('Menu')}
        style={styles.viewMenuButton}
      />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  brandTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', textAlign: 'center', marginTop: 10, textTransform: 'uppercase' },
  subTitle: { fontSize: 16, color: THEME_ACCENT, textAlign: 'center', marginBottom: 20, fontStyle: 'italic' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  manageButtonLeft: { backgroundColor: '#666', minWidth: '48%' },
  manageButtonRight: { backgroundColor: THEME_ACCENT, minWidth: '48%' },
  button: { paddingVertical: 10, borderRadius: 25 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  statsContainer: { backgroundColor: '#333', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: THEME_ACCENT },
  statText: { fontSize: 16, color: '#D0D0D0' },
  statValue: { fontWeight: 'bold', color: THEME_ACCENT },
  sortContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  sortLabel: { color: 'white', marginRight: 10, fontSize: 16, textTransform: 'uppercase' },
  pickerContainer: { flex: 1, backgroundColor: '#333', borderRadius: 5, overflow: 'hidden' },
  picker: { color: 'white' },
  menuHeader: { fontSize: 20, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 15, paddingBottom: 5, borderBottomColor: THEME_ACCENT, borderBottomWidth: 2 },
  menuList: { flex: 1 },
  menuItem: { backgroundColor: '#282828', padding: 15, borderRadius: 8, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: THEME_ACCENT },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dishName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  price: { fontSize: 18, fontWeight: 'bold', color: THEME_ACCENT },
  courseTag: { fontSize: 12, color: '#888', marginBottom: 5 },
  description: { fontSize: 14, color: '#D0D0D0', marginTop: 5, marginBottom: 10 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' },
  viewMenuButton: { backgroundColor: '#3CB371', marginTop: 10, borderRadius: 8 },
});

export default HomeScreen;