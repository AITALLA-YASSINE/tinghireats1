import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, SafeAreaView, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../data/restaurants';
import { useCart } from '../context/CartContext';

const MenuItem = ({ item, restaurant }) => {
  const { addToCart, removeFromCart, getItemQuantity } = useCart();
  const qty = getItemQuantity(item.id);

  return (
    <View style={styles.menuItem}>
      <Image source={{ uri: item.image }} style={styles.menuItemImage} />
      <View style={styles.menuItemInfo}>
        <Text style={styles.menuItemName}>{item.name}</Text>
        <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.menuItemFooter}>
          <Text style={styles.menuItemPrice}>{item.price} DH</Text>
          {qty === 0 ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(item, restaurant)}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={18} color={COLORS.dark} />
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyControl}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                <Ionicons name="remove" size={16} color={COLORS.gold} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{qty}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item, restaurant)}>
                <Ionicons name="add" size={16} color={COLORS.gold} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default function RestaurantDetailScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const [activeTab, setActiveTab] = useState('Menu');
  const { cartItems, totalItems, total } = useCart();

  const tabs = ['Menu', 'Avis', 'Infos'];

  const menuCategories = [...new Set(restaurant.menu.map(i => i.category))];

  return (
    <View style={styles.container}>
      {/* Cover */}
      <View style={styles.coverContainer}>
        <Image source={{ uri: restaurant.cover }} style={styles.coverImage} />
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(15,15,15,0.95)']}
          style={styles.coverGradient}
        />
        <SafeAreaView style={styles.coverHeader}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="heart-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </SafeAreaView>
        <View style={styles.coverInfo}>
          <View style={styles.restaurantTagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{restaurant.tags[0]}</Text>
            </View>
          </View>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <Text style={styles.restaurantCategory}>{restaurant.category}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaChip}>
              <Ionicons name="star" size={13} color={COLORS.gold} />
              <Text style={styles.metaChipText}>{restaurant.rating} ({restaurant.reviews}+)</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={13} color={COLORS.gold} />
              <Text style={styles.metaChipText}>{restaurant.deliveryTime}</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="bicycle-outline" size={13} color={COLORS.gold} />
              <Text style={styles.metaChipText}>{restaurant.deliveryFee}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Menu Content */}
      <ScrollView style={styles.menuScroll} showsVerticalScrollIndicator={false}>
        {activeTab === 'Menu' && menuCategories.map(cat => (
          <View key={cat} style={styles.menuCategory}>
            <Text style={styles.menuCategoryTitle}>{cat}</Text>
            {restaurant.menu
              .filter(i => i.category === cat)
              .map(item => (
                <MenuItem key={item.id} item={item} restaurant={restaurant} />
              ))
            }
          </View>
        ))}

        {activeTab === 'Avis' && (
          <View style={styles.reviewsPlaceholder}>
            <Text style={styles.reviewsEmoji}>⭐</Text>
            <Text style={styles.reviewsTitle}>Note : {restaurant.rating}/5</Text>
            <Text style={styles.reviewsSub}>{restaurant.reviews}+ avis clients satisfaits</Text>
          </View>
        )}

        {activeTab === 'Infos' && (
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>À propos</Text>
            <Text style={styles.infoText}>{restaurant.description}</Text>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={16} color={COLORS.gold} />
              <Text style={styles.infoText}>Tinghir, Maroc</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={16} color={COLORS.gold} />
              <Text style={styles.infoText}>Ouvert 7j/7 · 11h – 23h</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={16} color={COLORS.gold} />
              <Text style={styles.infoText}>+212 5 XX XX XX XX</Text>
            </View>
          </View>
        )}
        <View style={{ height: totalItems > 0 ? 100 : 20 }} />
      </ScrollView>

      {/* Cart Banner */}
      {totalItems > 0 && (
        <View style={styles.cartBanner}>
          <TouchableOpacity
            style={styles.cartBannerBtn}
            onPress={() => navigation.navigate('Panier')}
            activeOpacity={0.9}
          >
            <View style={styles.cartBannerBadge}>
              <Text style={styles.cartBannerBadgeText}>{totalItems}</Text>
            </View>
            <Text style={styles.cartBannerText}>Voir le panier</Text>
            <Text style={styles.cartBannerPrice}>{total} DH</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },

  // Cover
  coverContainer: { height: 280, position: 'relative' },
  coverImage: { position: 'absolute', width: '100%', height: '100%' },
  coverGradient: { position: 'absolute', width: '100%', height: '100%' },
  coverHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  shareBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  coverInfo: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  restaurantTagRow: { flexDirection: 'row', marginBottom: 6 },
  tag: { backgroundColor: 'rgba(201,149,42,0.85)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  tagText: { color: COLORS.dark, fontSize: 11, fontWeight: '700' },
  restaurantName: { color: '#fff', fontSize: 26, fontWeight: '900', marginBottom: 2 },
  restaurantCategory: { color: '#bbb', fontSize: 13, marginBottom: 10 },
  metaRow: { flexDirection: 'row', gap: 8 },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  metaChipText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  // Tabs
  tabs: { flexDirection: 'row', backgroundColor: COLORS.darkCard, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.gold },
  tabText: { color: COLORS.gray, fontSize: 14, fontWeight: '600' },
  tabTextActive: { color: COLORS.gold },

  // Menu
  menuScroll: { flex: 1 },
  menuCategory: { paddingHorizontal: 16, paddingTop: 20 },
  menuCategoryTitle: { color: COLORS.gold, fontSize: 13, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 },
  menuItem: { flexDirection: 'row', gap: 12, backgroundColor: COLORS.darkCard, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  menuItemImage: { width: 80, height: 80, borderRadius: 10 },
  menuItemInfo: { flex: 1 },
  menuItemName: { color: COLORS.white, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  menuItemDesc: { color: COLORS.gray, fontSize: 12, lineHeight: 16, marginBottom: 8 },
  menuItemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuItemPrice: { color: COLORS.gold, fontSize: 16, fontWeight: '800' },
  addBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.gold, justifyContent: 'center', alignItems: 'center' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.darkCard2, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: COLORS.gold },
  qtyBtn: { padding: 2 },
  qtyText: { color: COLORS.white, fontSize: 14, fontWeight: '700', minWidth: 16, textAlign: 'center' },

  // Reviews / Infos
  reviewsPlaceholder: { alignItems: 'center', padding: 40 },
  reviewsEmoji: { fontSize: 48, marginBottom: 12 },
  reviewsTitle: { color: COLORS.white, fontSize: 22, fontWeight: '800', marginBottom: 6 },
  reviewsSub: { color: COLORS.gray, fontSize: 14 },
  infoSection: { padding: 20, gap: 14 },
  infoTitle: { color: COLORS.white, fontSize: 16, fontWeight: '800', marginBottom: 4 },
  infoText: { color: COLORS.grayLight, fontSize: 13, lineHeight: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  // Cart Banner
  cartBanner: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  cartBannerBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.gold, borderRadius: 16, padding: 16, shadowColor: COLORS.gold, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  cartBannerBadge: { width: 26, height: 26, borderRadius: 13, backgroundColor: COLORS.dark, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  cartBannerBadgeText: { color: COLORS.gold, fontSize: 12, fontWeight: '800' },
  cartBannerText: { flex: 1, color: COLORS.dark, fontSize: 15, fontWeight: '800' },
  cartBannerPrice: { color: COLORS.dark, fontSize: 16, fontWeight: '900' },
});
