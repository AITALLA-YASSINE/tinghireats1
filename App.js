import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import RestaurantsScreen from './screens/RestaurantsScreen';
import RestaurantDetailScreen from './screens/RestaurantDetailScreen';
import CartScreen from './screens/CartScreen';
import OrderTrackingScreen from './screens/OrderTrackingScreen';
import ProfileScreen from './screens/ProfileScreen';

import { CartProvider } from './context/CartContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const COLORS = {
  gold: '#C9952A',
  dark: '#0F0F0F',
  darkCard: '#1A1A1A',
  white: '#FFFFFF',
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
    </Stack.Navigator>
  );
}

function RestaurantsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RestaurantsMain" component={RestaurantsScreen} />
      <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#1A1A1A',
              borderTopColor: '#2A2A2A',
              borderTopWidth: 1,
              height: 65,
              paddingBottom: 10,
              paddingTop: 8,
            },
            tabBarActiveTintColor: COLORS.gold,
            tabBarInactiveTintColor: '#666',
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
            },
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Accueil') iconName = focused ? 'home' : 'home-outline';
              else if (route.name === 'Recherche') iconName = focused ? 'search' : 'search-outline';
              else if (route.name === 'Panier') iconName = focused ? 'bag' : 'bag-outline';
              else if (route.name === 'Commandes') iconName = focused ? 'receipt' : 'receipt-outline';
              else if (route.name === 'Profil') iconName = focused ? 'person' : 'person-outline';
              return <Ionicons name={iconName} size={22} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Accueil" component={HomeStack} />
          <Tab.Screen name="Recherche" component={RestaurantsStack} />
          <Tab.Screen name="Panier" component={CartScreen} />
          <Tab.Screen name="Commandes" component={OrderTrackingScreen} />
          <Tab.Screen name="Profil" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
