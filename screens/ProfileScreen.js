import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../data/restaurants';

const MenuItem = ({ icon, label, value, onPress, danger }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.menuIcon, danger && styles.menuIconDanger]}>
      <Ionicons name={icon} size={18} color={danger ? COLORS.red : COLORS.gold} />
    </View>
    <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
    {value && <Text style={styles.menuValue}>{value}</Text>}
    <Ionicons name="chevron-forward" size={16} color={COLORS.gray} />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>Y</Text>
            <View style={styles.avatarBadge}>
              <Ionicons name="camera" size={12} color={COLORS.dark} />
            </View>
          </View>
          <Text style={styles.userName}>Yassine</Text>
          <Text style={styles.userPhone}>+212 6 XX XX XX XX</Text>
          <View style={styles.memberBadge}>
            <Ionicons name="star" size={12} color={COLORS.dark} />
            <Text style={styles.memberBadgeText}>Membre Gold</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { value: '12', label: 'Commandes' },
            { value: '4.8', label: 'Note' },
            { value: '3', label: 'Favoris' },
          ].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mon compte</Text>
          <MenuItem icon="person-outline" label="Informations personnelles" />
          <MenuItem icon="location-outline" label="Mes adresses" />
          <MenuItem icon="card-outline" label="Moyens de paiement" />
          <MenuItem icon="receipt-outline" label="Historique commandes" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Préférences</Text>
          <MenuItem icon="notifications-outline" label="Notifications" value="Actif" />
          <MenuItem icon="language-outline" label="Langue" value="Français" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <MenuItem icon="help-circle-outline" label="Aide & FAQ" />
          <MenuItem icon="chatbubble-outline" label="Contacter le support" />
          <MenuItem icon="star-outline" label="Noter l'application" />
        </View>

        <View style={styles.section}>
          <MenuItem icon="log-out-outline" label="Se déconnecter" danger />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>🏰 TINGHIR EATS</Text>
          <Text style={styles.footerVersion}>Version 1.0.0</Text>
          <Text style={styles.footerTagline}>Le goût authentique de Tinghir,{'\n'}livré à votre porte.</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  header: { padding: 20, paddingBottom: 8 },
  headerTitle: { color: COLORS.white, fontSize: 22, fontWeight: '900' },

  // Avatar
  avatarSection: { alignItems: 'center', paddingBottom: 20, paddingTop: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.gold, justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 3, borderColor: COLORS.goldDark },
  avatarText: { color: COLORS.dark, fontSize: 32, fontWeight: '900' },
  avatarBadge: { position: 'absolute', bottom: 0, right: 0, width: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.gold, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.dark },
  userName: { color: COLORS.white, fontSize: 20, fontWeight: '800', marginBottom: 4 },
  userPhone: { color: COLORS.gray, fontSize: 13, marginBottom: 10 },
  memberBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: COLORS.gold, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  memberBadgeText: { color: COLORS.dark, fontSize: 12, fontWeight: '800' },

  // Stats
  statsRow: { flexDirection: 'row', marginHorizontal: 16, backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 16, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: COLORS.gold, fontSize: 20, fontWeight: '900', marginBottom: 2 },
  statLabel: { color: COLORS.gray, fontSize: 11 },

  // Section
  section: { marginHorizontal: 16, marginTop: 12, backgroundColor: COLORS.darkCard, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  sectionTitle: { color: COLORS.gold, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },

  // Menu Item
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, borderTopWidth: 1, borderTopColor: COLORS.border, gap: 12 },
  menuIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: 'rgba(201,149,42,0.12)', justifyContent: 'center', alignItems: 'center' },
  menuIconDanger: { backgroundColor: 'rgba(231,76,60,0.12)' },
  menuLabel: { flex: 1, color: COLORS.white, fontSize: 14, fontWeight: '600' },
  menuLabelDanger: { color: COLORS.red },
  menuValue: { color: COLORS.gray, fontSize: 13, marginRight: 4 },

  // Footer
  footer: { alignItems: 'center', paddingVertical: 30, paddingTop: 20 },
  footerLogo: { color: COLORS.gold, fontSize: 14, fontWeight: '900', letterSpacing: 2, marginBottom: 4 },
  footerVersion: { color: COLORS.gray, fontSize: 11, marginBottom: 8 },
  footerTagline: { color: COLORS.gray, fontSize: 12, textAlign: 'center', lineHeight: 18 },
});
