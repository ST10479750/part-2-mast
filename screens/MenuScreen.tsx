// screens/MenuScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MenuItem } from '../App';

const THEME_ACCENT = '#FFD700';
const THEME_BUTTON_BG = '#F5F5F5';

interface MenuScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  menuItems: MenuItem[]; // Sorted array passed from App.tsx
}

const MenuScreen: React.FC<MenuScreenProps> = ({ navigation, menuItems }) => {

  // Group items by type/course for a structured customer view
  const groupedItems = menuItems.reduce((acc, item) => {
    const key = `${item.type} - ${item.course}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>The Full Spread</Text>
      
      <ScrollView style={styles.menuScroll}>
        {Object.keys(groupedItems).map(groupTitle => (
          <View key={groupTitle} style={styles.groupContainer}>
            <Text style={styles.groupHeader}>{groupTitle.toUpperCase()}</Text>
            {groupedItems[groupTitle].map(item => (
              <View key={item.id} style={styles.menuItem}>
                <View style={styles.itemHeader}>
                  <Text style={styles.dishName}>{item.dishName}</Text>
                  <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
                </View>
                <Text style={styles.description}>{item.description}</Text>
                {/* Button to add item to Order (Screen 6) */}
                <CustomButton 
                    title="Add to Order" 
                    onPress={() => navigation.navigate('Order')} // For full implementation, pass item details here
                    style={styles.addToOrderButton}
                />
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Navigation buttons */}
      <CustomButton 
        title="View Order" 
        onPress={() => navigation.navigate('Order')} 
        style={styles.viewOrderButton}
      />
      <CustomButton 
        title="Back to Home" 
        onPress={() => navigation.navigate('Home')} 
        style={styles.backButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  brandTitle: { fontSize: 24, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 20, marginTop: 10, textTransform: 'uppercase' },
  menuScroll: { flex: 1 },
  groupContainer: { marginBottom: 20 },
  groupHeader: { fontSize: 20, fontWeight: 'bold', color: 'lightgray', borderBottomWidth: 1, borderBottomColor: THEME_ACCENT, paddingBottom: 5, marginBottom: 10 },
  menuItem: { backgroundColor: '#282828', padding: 15, borderRadius: 8, marginBottom: 10 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dishName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  price: { fontSize: 18, fontWeight: 'bold', color: THEME_ACCENT },
  description: { fontSize: 14, color: '#D0D0D0', marginTop: 5 },

  button: { paddingVertical: 8, borderRadius: 5, marginTop: 10 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  addToOrderButton: { backgroundColor: THEME_BUTTON_BG },
  viewOrderButton: { backgroundColor: '#3CB371', marginTop: 10 },
  backButton: { backgroundColor: '#666' }
});

export default MenuScreen;