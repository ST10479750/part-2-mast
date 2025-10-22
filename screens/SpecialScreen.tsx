// screens/SpecialsScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MenuItem } from '../App';

const THEME_ACCENT = '#FFD700';
const THEME_BUTTON_BG = '#F5F5F5';

// Placeholder data for demonstration (normally passed via navigation params)
const currentSpecial: MenuItem = {
    id: 'sp1',
    dishName: 'The Phoenix Burger',
    description: 'A legendary main course: house-ground beef, chipotle aioli, crispy fried onions, and melted cheddar.',
    type: 'Dish',
    course: 'Main',
    price: 155.00
}

const suggestedItem: MenuItem = {
    id: 'sug1',
    dishName: 'Christoffel’s Signature Fries',
    description: 'Perfectly seasoned thick-cut fries with a side of truffle mayo.',
    type: 'Dish',
    course: 'Starter',
    price: 45.00
}


interface SpecialsScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
}

const SpecialsScreen: React.FC<SpecialsScreenProps> = ({ navigation }) => {

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
    
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.header}>🔥 Today's Kitchen Feature 🔥</Text>
        
        {/* Special Item Display */}
        <View style={styles.itemCard}>
            <Text style={styles.itemName}>{currentSpecial.dishName}</Text>
            <Text style={styles.itemPrice}>R{currentSpecial.price.toFixed(2)}</Text>
            <Text style={styles.itemDesc}>{currentSpecial.description}</Text>
            
            {/* Action button matching the design */}
            <CustomButton 
                title="ORDER NOW" 
                onPress={() => navigation.navigate('Order')} 
                style={styles.orderButton}
            />
        </View>

        <Text style={styles.suggestionHeader}>The Chef Recommends...</Text>

        {/* Suggested Item Display */}
        <View style={styles.suggestionCard}>
            <Text style={styles.itemName}>{suggestedItem.dishName}</Text>
            <Text style={styles.itemPriceSmall}>R{suggestedItem.price.toFixed(2)}</Text>
            <Text style={styles.itemDescSmall}>{suggestedItem.description}</Text>
            <CustomButton 
                title="Add Suggestion" 
                onPress={() => navigation.navigate('Order')} 
                style={styles.suggestionButton}
            />
        </View>

        {/* Navigation buttons */}
        <CustomButton 
            title="View Full Menu" 
            onPress={() => navigation.navigate('Menu')} 
            style={styles.fullMenuButton}
        />
        <CustomButton 
            title="Back to Welcome Screen" 
            onPress={() => navigation.navigate('Home')} 
            style={styles.backButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  header: { fontSize: 28, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 25, textTransform: 'uppercase' },
  itemCard: { backgroundColor: '#333', padding: 20, borderRadius: 10, marginBottom: 30, borderWidth: 3, borderColor: 'red' },
  itemName: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 5, textTransform: 'uppercase' },
  itemPrice: { fontSize: 22, fontWeight: 'bold', color: THEME_ACCENT, marginBottom: 15 },
  itemDesc: { fontSize: 16, color: '#D0D0D0', marginBottom: 20 },
  
  suggestionHeader: { fontSize: 20, fontWeight: 'bold', color: 'white', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: THEME_ACCENT, paddingTop: 10 },
  suggestionCard: { backgroundColor: '#282828', padding: 15, borderRadius: 8, marginBottom: 20 },
  itemPriceSmall: { fontSize: 18, fontWeight: 'bold', color: THEME_ACCENT },
  itemDescSmall: { fontSize: 14, color: '#D0D0D0', marginTop: 5 },

  button: { paddingVertical: 12, borderRadius: 25, marginBottom: 10 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  orderButton: { backgroundColor: THEME_ACCENT, marginTop: 15, borderRadius: 8 },
  suggestionButton: { backgroundColor: THEME_BUTTON_BG, marginTop: 10, borderRadius: 8 },
  fullMenuButton: { backgroundColor: THEME_BUTTON_BG, marginTop: 20 },
  backButton: { backgroundColor: '#666' }
});

export default SpecialsScreen;