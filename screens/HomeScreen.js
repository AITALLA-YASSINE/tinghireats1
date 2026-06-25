import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, TextInput, SafeAreaView, StatusBar, FlatList, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, RESTAURANTS, CATEGORIES } from '../data/restaurants';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

const Logo = () => (
  <View style={styles.logoContainer}>
    <View style={styles.logoIcon}>
      <Text style={styles.logoIconText}>🏰</Text>
    </View>
    <View>
      <Text style={styles.logoTitle}>TINGHIR</Text>
      <Text style={styles.logoSubtitle}>EATS</Text>
    </View>
  </View>
);

const RestaurantCard = ({ restaurant, onPress }) => (
  <TouchableOpacity style={styles.restaurantCard} onPress={() => onPress(restaurant)} activeOpacity={0.85}>
    <Image source={{ uri: restaurant.image }} style={styles.restaurantImage} />
    <LinearGradient
      colors={['transparent', 'rgba(0,0,0,0.85)']}
      style={styles.restaurantGradient}
    />
    <View style={styles.restaurantBadge}>
      <Text style={styles.restaurantBadgeText}>{restaurant.tags[0]}</Text>
    </View>
    <TouchableOpacity style={styles.heartBtn}>
      <Ionicons name="heart-outline" size={16} color="#fff" />
    </TouchableOpacity>
    <View style={styles.restaurantCardBottom}>
      <Text style={styles.restaurantCardName}>{restaurant.name}</Text>
      <View style={styles.restaurantCardMeta}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={COLORS.gold} />
          <Text style={styles.ratingText}>{restaurant.rating}</Text>
          <Text style={styles.reviewsText}>({restaurant.reviews}+)</Text>
        </View>
        <Text style={styles.dotSep}>•</Text>
        <Ionicons name="time-outline" size={12} color={COLORS.grayLight} />
        <Text style={styles.metaText}>{restaurant.deliveryTime}</Text>
        <Text style={styles.dotSep}>•</Text>
        <Ionicons name="bicycle-outline" size={12} color={COLORS.grayLight} />
        <Text style={styles.metaText}>{restaurant.deliveryFee}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const CategoryPill = ({ category, selected, onPress }) => (
  <TouchableOpacity
    onPress={() => onPress(category.id)}
    style={[styles.categoryPill, selected && styles.categoryPillActive]}
    activeOpacity={0.8}
  >
    <Text style={styles.categoryEmoji}>{category.icon}</Text>
    <Text style={[styles.categoryText, selected && styles.categoryTextActive]}>
      {category.name}
    </Text>
  </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchText, setSearchText] = useState('');
  const { totalItems } = useCart();

  const filteredRestaurants = RESTAURANTS.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchText.toLowerCase()) ||
      r.category.toLowerCase().includes(searchText.toLowerCase());
    return matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Logo />
            <TouchableOpacity style={styles.notifBtn}>
              <Ionicons name="notifications-outline" size={22} color={COLORS.gold} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>

          {/* Location */}
          <TouchableOpacity style={styles.locationRow}>
            <Ionicons name="location" size={16} color={COLORS.gold} />
            <Text style={styles.locationText}>Avenue Mohamed V, Tinghir</Text>
            <Ionicons name="chevron-down" size={14} color={COLORS.gold} />
          </TouchableOpacity>

          {/* Hero Banner */}
          <View style={styles.heroBanner}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=800' }}
              style={styles.heroImage}
            />
            <LinearGradient
              colors={['rgba(15,15,15,0.3)', 'rgba(15,15,15,0.85)']}
              style={styles.heroGradient}
            />
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Tinghir Eats,</Text>
              <Text style={styles.heroTitleGold}>le goût de chez nous,</Text>
              <Text style={styles.heroTitleGold}>livré chez vous.</Text>
              <Text style={styles.heroSub}>Vos restaurants préférés de Tinghir,{'\n'}livrés rapidement à votre porte.</Text>
              <TouchableOpacity style={styles.heroBtn}>
                <Text style={styles.heroBtnText}>Commander maintenant</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.dark} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="flash" size={16} color={COLORS.gold} />
              <View>
                <Text style={styles.statLabel}>Livraison rapide</Text>
                <Text style={styles.statValue}>en moins de 45 min</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="storefront" size={16} color={COLORS.gold} />
              <View>
                <Text style={styles.statLabel}>Restaurants locaux</Text>
                <Text style={styles.statValue}>soutenez Tinghir</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="shield-checkmark" size={16} color={COLORS.gold} />
              <View>
                <Text style={styles.statLabel}>Paiement sécurisé</Text>
                <Text style={styles.statValue}>100% sécurisé</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Sticky Search + Categories */}
        <View style={styles.stickySection}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={COLORS.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un plat ou restaurant..."
              placeholderTextColor={COLORS.gray}
              value={searchText}
              onChangeText={setSearchText}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Ionicons name="close-circle" size={18} color={COLORS.gray} />
              </TouchableOpacity>
            )}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {CATEGORIES.map(cat => (
              <CategoryPill
                key={cat.id}
                category={cat}
                selected={selectedCategory === cat.id}
                onPress={setSelectedCategory}
              />
            ))}
          </ScrollView>
        </View>

        {/* Restaurants Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nos pépites de Tinghir</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          {filteredRestaurants.map(restaurant => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={(r) => navigation.navigate('RestaurantDetail', { restaurant: r })}
            />
          ))}
        </View>

        {/* Bottom Numbers */}
        <View style={styles.statsSection}>
          {[
            { value: '+50', label: 'Restaurants\npartenaires', icon: '🏪' },
            { value: '+10K', label: 'Clients\nsatisfaits', icon: '😊' },
            { value: '+30K', label: 'Commandes\nlivrées', icon: '🛵' },
            { value: '4.8 ★', label: 'Note\nmoyenne', icon: '⭐' },
          ].map((s, i) => (
            <View key={i} style={styles.bigStatItem}>
              <Text style={styles.bigStatIcon}>{s.icon}</Text>
              <Text style={styles.bigStatValue}>{s.value}</Text>
              <Text style={styles.bigStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },

  // Header
  header: { backgroundColor: COLORS.dark },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoIcon: { width: 36, height: 36, backgroundColor: COLORS.gold, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  logoIconText: { fontSize: 18 },
  logoTitle: { color: COLORS.white, fontSize: 15, fontWeight: '800', letterSpacing: 2, lineHeight: 17 },
  logoSubtitle: { color: COLORS.gold, fontSize: 12, fontWeight: '700', letterSpacing: 3, lineHeight: 14 },
  notifBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.darkCard, justifyContent: 'center', alignItems: 'center' },
  notifDot: { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.red },

  // Location
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 16, paddingBottom: 12 },
  locationText: { color: COLORS.white, fontSize: 13, fontWeight: '600' },

  // Hero
  heroBanner: { marginHorizontal: 16, borderRadius: 16, overflow: 'hidden', height: 220 },
  heroImage: { position: 'absolute', width: '100%', height: '100%' },
  heroGradient: { position: 'absolute', width: '100%', height: '100%' },
  heroContent: { padding: 20, justifyContent: 'flex-end', height: '100%' },
  heroTitle: { color: COLORS.white, fontSize: 20, fontWeight: '800' },
  heroTitleGold: { color: COLORS.gold, fontSize: 18, fontWeight: '700', lineHeight: 24 },
  heroSub: { color: '#ccc', fontSize: 12, marginTop: 6, marginBottom: 12, lineHeight: 17 },
  heroBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.gold, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 25, alignSelf: 'flex-start' },
  heroBtnText: { color: COLORS.dark, fontSize: 13, fontWeight: '700' },

  // Stats
  statsRow: { flexDirection: 'row', marginHorizontal: 16, marginTop: 12, backgroundColor: COLORS.darkCard, borderRadius: 12, padding: 12, marginBottom: 4 },
  statItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  statDivider: { width: 1, backgroundColor: COLORS.border, marginHorizontal: 4 },
  statLabel: { color: COLORS.gold, fontSize: 10, fontWeight: '700' },
  statValue: { color: COLORS.gray, fontSize: 9 },

  // Sticky
  stickySection: { backgroundColor: COLORS.dark, paddingTop: 8, paddingBottom: 4 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.darkCard, marginHorizontal: 16, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, gap: 8, borderWidth: 1, borderColor: COLORS.border },
  searchInput: { flex: 1, color: COLORS.white, fontSize: 14 },
  categoriesScroll: { paddingLeft: 16, marginTop: 10 },
  categoryPill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.darkCard, marginRight: 8, borderWidth: 1, borderColor: COLORS.border },
  categoryPillActive: { backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  categoryEmoji: { fontSize: 14 },
  categoryText: { color: COLORS.gray, fontSize: 12, fontWeight: '600' },
  categoryTextActive: { color: COLORS.dark },

  // Section
  section: { paddingHorizontal: 16, paddingTop: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  seeAll: { color: COLORS.gold, fontSize: 13, fontWeight: '600' },

  // Restaurant Card
  restaurantCard: { height: 200, borderRadius: 16, overflow: 'hidden', marginBottom: 16, backgroundColor: COLORS.darkCard },
  restaurantImage: { width: '100%', height: '100%' },
  restaurantGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '70%' },
  restaurantBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(201,149,42,0.9)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  restaurantBadgeText: { color: COLORS.dark, fontSize: 11, fontWeight: '700' },
  heartBtn: { position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  restaurantCardBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 14 },
  restaurantCardName: { color: COLORS.white, fontSize: 18, fontWeight: '800', marginBottom: 4 },
  restaurantCardMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { color: COLORS.gold, fontSize: 12, fontWeight: '700' },
  reviewsText: { color: COLORS.grayLight, fontSize: 11 },
  dotSep: { color: COLORS.gray, fontSize: 10 },
  metaText: { color: COLORS.grayLight, fontSize: 11 },

  // Big stats
  statsSection: { flexDirection: 'row', marginHorizontal: 16, marginTop: 8, backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 16, justifyContent: 'space-between' },
  bigStatItem: { alignItems: 'center', flex: 1 },
  bigStatIcon: { fontSize: 20, marginBottom: 4 },
  bigStatValue: { color: COLORS.gold, fontSize: 14, fontWeight: '800' },
  bigStatLabel: { color: COLORS.gray, fontSize: 9, textAlign: 'center', lineHeight: 13 },
});
