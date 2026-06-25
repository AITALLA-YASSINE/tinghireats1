import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Image, SafeAreaView, TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RESTAURANTS, CATEGORIES } from '../data/restaurants';

export default function RestaurantsScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = RESTAURANTS.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Restaurants</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={20} color={COLORS.gold} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
          placeholderTextColor={COLORS.gray}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Category Filter */}
      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.categoriesRow}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, activeFilter === item.id && styles.filterChipActive]}
            onPress={() => setActiveFilter(item.id)}
          >
            <Text style={styles.filterChipEmoji}>{item.icon}</Text>
            <Text style={[styles.filterChipText, activeFilter === item.id && styles.filterChipTextActive]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('RestaurantDetail', { restaurant: item })}
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardCategory}>{item.category}</Text>
              <View style={styles.cardMeta}>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={12} color={COLORS.gold} />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
                <Text style={styles.dot}>·</Text>
                <Text style={styles.metaText}>{item.deliveryTime}</Text>
                <Text style={styles.dot}>·</Text>
                <Text style={styles.metaText}>{item.deliveryFee}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.noResults}>
            <Text style={styles.noResultsIcon}>🔍</Text>
            <Text style={styles.noResultsText}>Aucun restaurant trouvé</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 12 },
  headerTitle: { color: COLORS.white, fontSize: 22, fontWeight: '900' },
  filterBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.darkCard, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },

  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.darkCard, marginHorizontal: 16, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, gap: 8, borderWidth: 1, borderColor: COLORS.border, marginBottom: 12 },
  searchInput: { flex: 1, color: COLORS.white, fontSize: 14 },

  categoriesRow: { paddingLeft: 16, paddingBottom: 12, gap: 8 },
  filterChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.darkCard, borderWidth: 1, borderColor: COLORS.border },
  filterChipActive: { backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  filterChipEmoji: { fontSize: 13 },
  filterChipText: { color: COLORS.gray, fontSize: 12, fontWeight: '600' },
  filterChipTextActive: { color: COLORS.dark },

  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.darkCard, borderRadius: 14, padding: 12, marginBottom: 10, gap: 12, borderWidth: 1, borderColor: COLORS.border },
  cardImage: { width: 70, height: 70, borderRadius: 10 },
  cardBody: { flex: 1 },
  cardName: { color: COLORS.white, fontSize: 16, fontWeight: '800', marginBottom: 3 },
  cardCategory: { color: COLORS.gray, fontSize: 12, marginBottom: 6 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { color: COLORS.gold, fontSize: 12, fontWeight: '700' },
  dot: { color: COLORS.gray, fontSize: 12 },
  metaText: { color: COLORS.grayLight, fontSize: 12 },

  noResults: { alignItems: 'center', paddingTop: 60 },
  noResultsIcon: { fontSize: 40, marginBottom: 10 },
  noResultsText: { color: COLORS.gray, fontSize: 15 },
});
