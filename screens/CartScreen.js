import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, SafeAreaView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../data/restaurants';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { cartItems, currentRestaurant, addToCart, removeFromCart, clearCart, subtotal, deliveryFee, total, totalItems } = useCart();
  const [promoCode, setPromoCode] = useState('');

  const handleOrder = () => {
    Alert.alert(
      '✅ Commande confirmée !',
      `Votre commande chez ${currentRestaurant?.name} a été passée.\nMontant : ${total} DH\n\nSuivez votre commande en temps réel.`,
      [
        {
          text: 'Suivre ma commande',
          onPress: () => {
            clearCart();
            navigation.navigate('Commandes');
          }
        }
      ]
    );
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Votre panier</Text>
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Panier vide</Text>
          <Text style={styles.emptySub}>Ajoutez des articles depuis vos restaurants préférés</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => navigation.navigate('Accueil')}>
            <Text style={styles.browseBtnText}>Parcourir les restaurants</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Votre panier</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Vider</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Restaurant Info */}
        {currentRestaurant && (
          <View style={styles.restaurantBanner}>
            <Ionicons name="storefront" size={18} color={COLORS.gold} />
            <Text style={styles.restaurantBannerText}>{currentRestaurant.name}</Text>
            <Text style={styles.restaurantBannerMeta}>{currentRestaurant.deliveryTime}</Text>
          </View>
        )}

        {/* Cart Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nos spécialités</Text>
          {cartItems.map(item => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.cartItemImage} />
              <View style={styles.cartItemInfo}>
                <Text style={styles.cartItemName}>{item.name}</Text>
                <Text style={styles.cartItemPrice}>{item.price} DH</Text>
              </View>
              <View style={styles.qtyControl}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                  <Ionicons name="remove" size={16} color={COLORS.gold} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item, currentRestaurant)}>
                  <Ionicons name="add" size={16} color={COLORS.gold} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Promo Code */}
        <View style={styles.promoSection}>
          <View style={styles.promoRow}>
            <Ionicons name="pricetag-outline" size={18} color={COLORS.gold} />
            <TextInput
              style={styles.promoInput}
              placeholder="Code promo"
              placeholderTextColor={COLORS.gray}
              value={promoCode}
              onChangeText={setPromoCode}
            />
            <TouchableOpacity style={styles.promoBtn}>
              <Text style={styles.promoBtnText}>Ajouter</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sous-total</Text>
            <Text style={styles.summaryValue}>{subtotal} DH</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Livraison</Text>
            <Text style={styles.summaryValue}>{deliveryFee} DH</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{total} DH</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.checkoutContainer}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleOrder} activeOpacity={0.9}>
          <View style={styles.checkoutBadge}>
            <Text style={styles.checkoutBadgeText}>{totalItems}</Text>
          </View>
          <Text style={styles.checkoutText}>Valider la commande</Text>
          <Text style={styles.checkoutPrice}>{total} DH</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 12 },
  headerTitle: { color: COLORS.white, fontSize: 22, fontWeight: '900' },
  clearText: { color: COLORS.red, fontSize: 14, fontWeight: '600' },

  // Empty
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { color: COLORS.white, fontSize: 22, fontWeight: '800', marginBottom: 8 },
  emptySub: { color: COLORS.gray, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  browseBtn: { backgroundColor: COLORS.gold, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 25 },
  browseBtnText: { color: COLORS.dark, fontSize: 15, fontWeight: '800' },

  // Restaurant Banner
  restaurantBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: COLORS.darkCard, marginHorizontal: 16, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: COLORS.border, marginBottom: 4 },
  restaurantBannerText: { flex: 1, color: COLORS.white, fontSize: 15, fontWeight: '700' },
  restaurantBannerMeta: { color: COLORS.gray, fontSize: 12 },

  // Section
  section: { padding: 16 },
  sectionTitle: { color: COLORS.gold, fontSize: 11, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 },

  // Cart Item
  cartItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.darkCard, borderRadius: 14, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  cartItemImage: { width: 60, height: 60, borderRadius: 10 },
  cartItemInfo: { flex: 1 },
  cartItemName: { color: COLORS.white, fontSize: 14, fontWeight: '700', marginBottom: 4 },
  cartItemPrice: { color: COLORS.gold, fontSize: 14, fontWeight: '800' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.dark, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: COLORS.gold },
  qtyBtn: { padding: 2 },
  qtyText: { color: COLORS.white, fontSize: 14, fontWeight: '700', minWidth: 16, textAlign: 'center' },

  // Promo
  promoSection: { marginHorizontal: 16, marginBottom: 8 },
  promoRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.darkCard, borderRadius: 12, padding: 12, gap: 8, borderWidth: 1, borderColor: COLORS.border },
  promoInput: { flex: 1, color: COLORS.white, fontSize: 14 },
  promoBtn: { backgroundColor: COLORS.darkCard2, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: COLORS.gold },
  promoBtnText: { color: COLORS.gold, fontSize: 13, fontWeight: '700' },

  // Summary
  summarySection: { marginHorizontal: 16, backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { color: COLORS.gray, fontSize: 14 },
  summaryValue: { color: COLORS.white, fontSize: 14, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 10 },
  totalLabel: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  totalValue: { color: COLORS.gold, fontSize: 18, fontWeight: '900' },

  // Checkout
  checkoutContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: COLORS.dark, borderTopWidth: 1, borderTopColor: COLORS.border },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.gold, borderRadius: 16, padding: 16, shadowColor: COLORS.gold, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  checkoutBadge: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.dark, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  checkoutBadgeText: { color: COLORS.gold, fontSize: 12, fontWeight: '900' },
  checkoutText: { flex: 1, color: COLORS.dark, fontSize: 16, fontWeight: '800' },
  checkoutPrice: { color: COLORS.dark, fontSize: 17, fontWeight: '900' },
});
