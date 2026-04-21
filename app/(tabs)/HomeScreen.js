import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState("");

  const handleOrder = () => {
    Alert.alert("Order Placed ☕", `Thanks ${name || "Customer"}! Enjoy your drink.`);
  };

  const handleContact = () => {
    Alert.alert("Visit Us", "Kimmy Brew Haven Café - Open 8AM to 10PM");
  };

  const handlePromo = () => {
    Alert.alert("Promo ☕", "You selected Vanilla Cold Brew!");
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kimmy Brew Haven Coffee ☕</Text>
        <Text style={styles.headerSubtitle}>Warm. Cozy. Coffee.</Text>
      </View>

      {/* INPUT */}
      <TextInput
        style={styles.input}
        placeholder="Enter your name..."
        value={name}
        onChangeText={setName}
      />

      {/* PROMO SECTION */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Special</Text>

        <View style={styles.promoCard}>
          <Text style={styles.promoDrink}>Vanilla Cold Brew</Text>
          <Text style={styles.promoDesc}>
            Smooth, refreshing, and perfectly sweet for your day.
          </Text>

          <TouchableOpacity style={styles.promoButton} onPress={handlePromo}>
            <Text style={styles.buttonText}>Order Promo</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* FEATURED DRINK */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Drink</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Caramel Latte</Text>
          <Text style={styles.cardText}>Sweet, creamy, and comforting ☕</Text>
        </View>
      </View>

      {/* CATEGORIES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>

        <View style={styles.categoryCard}>
          <Text style={styles.categoryTitle}>🔥 Hot Coffee</Text>
          <Text style={styles.categoryItems}>Espresso • Cappuccino • Latte</Text>
        </View>

        <View style={styles.categoryCard}>
          <Text style={styles.categoryTitle}>🧊 Iced Coffee</Text>
          <Text style={styles.categoryItems}>Iced Latte • Cold Brew • Iced Mocha</Text>
        </View>

        <View style={styles.categoryCard}>
          <Text style={styles.categoryTitle}>🥐 Pantry</Text>
          <Text style={styles.categoryItems}>Croissant • Muffin • Cookies</Text>
        </View>

        <View style={styles.categoryCard}>
          <Text style={styles.categoryTitle}>🍵 Non-Coffee</Text>
          <Text style={styles.categoryItems}>Tea • Hot Chocolate • Matcha</Text>
        </View>
      </View>

      {/* CONTACT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visit Us</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>📍 Surigao City Open Daily: 8AM - 8PM</Text>
          <Text style={styles.cardText}>📞 0912-345-6789</Text>
        </View>
      </View>

      {/* BUTTONS */}
      <TouchableOpacity style={styles.buttonPrimary} onPress={handleOrder}>
        <Text style={styles.buttonText}>Order Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={handleContact}>
        <Text style={styles.buttonText}>Contact Us</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6D3'
  },

  header: {
    backgroundColor: '#6F4E37',
    padding: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF'
  },

  headerSubtitle: {
    color: '#EAD7C0',
    marginTop: 5
  },

  input: {
    backgroundColor: '#FFF',
    margin: 15,
    padding: 12,
    borderRadius: 10
  },

  section: {
    marginHorizontal: 15,
    marginBottom: 20
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4E342E',
    marginBottom: 10
  },

  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    elevation: 3
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6F4E37'
  },

  cardText: {
    color: '#5D4037',
    marginTop: 5
  },

  /* PROMO */
  promoCard: {
    backgroundColor: '#8D6E63',
    padding: 18,
    borderRadius: 15
  },

  promoDrink: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF'
  },

  promoDesc: {
    color: '#F5E6D3',
    marginVertical: 8
  },

  promoButton: {
    backgroundColor: '#3E2723',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  /* CATEGORY */
  categoryCard: {
    backgroundColor: '#D7CCC8',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10
  },

  categoryTitle: {
    fontWeight: 'bold',
    color: '#4E342E'
  },

  categoryItems: {
    marginTop: 5,
    color: '#5D4037'
  },

  buttonPrimary: {
    backgroundColor: '#6F4E37',
    padding: 15,
    margin: 15,
    borderRadius: 12,
    alignItems: 'center'
  },

  buttonSecondary: {
    backgroundColor: '#A1887F',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 30,
    borderRadius: 12,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold'
  }
});