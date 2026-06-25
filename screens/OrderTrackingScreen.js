import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../data/restaurants';

const STEPS = [
  { id: 1, label: 'Confirmée', icon: 'checkmark-circle', desc: 'Commande reçue par le restaurant' },
  { id: 2, label: 'En préparation', icon: 'restaurant', desc: 'Le chef prépare votre commande' },
  { id: 3, label: 'En route', icon: 'bicycle', desc: 'Votre livreur est en chemin' },
  { id: 4, label: 'Livrée', icon: 'home', desc: 'Bonne dégustation !' },
];

export default function OrderTrackingScreen() {
  const [currentStep, setCurrentStep] = useState(2);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Suivi de commande</Text>
          <View style={styles.orderIdBadge}>
            <Text style={styles.orderId}>#12345</Text>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <Animated.View style={[styles.statusIcon, { transform: [{ scale: pulseAnim }] }]}>
            <Ionicons name="restaurant" size={32} color={COLORS.gold} />
          </Animated.View>
          <Text style={styles.statusTitle}>En préparation</Text>
          <Text style={styles.statusDesc}>Votre commande est en cours de préparation.</Text>
          <Text style={styles.statusTime}>Passée le 24 Mai 2024 à 19:30</Text>
        </View>

        {/* Progress Steps */}
        <View style={styles.stepsCard}>
          {STEPS.map((step, index) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            const isUpcoming = step.id > currentStep;

            return (
              <View key={step.id} style={styles.stepRow}>
                {/* Line */}
                <View style={styles.stepLeft}>
                  <View style={[
                    styles.stepCircle,
                    isCompleted && styles.stepCircleCompleted,
                    isActive && styles.stepCircleActive,
                    isUpcoming && styles.stepCircleUpcoming,
                  ]}>
                    {isCompleted ? (
                      <Ionicons name="checkmark" size={14} color={COLORS.dark} />
                    ) : (
                      <Ionicons name={step.icon} size={14} color={isActive ? COLORS.dark : COLORS.gray} />
                    )}
                  </View>
                  {index < STEPS.length - 1 && (
                    <View style={[styles.stepLine, isCompleted && styles.stepLineCompleted]} />
                  )}
                </View>

                {/* Content */}
                <View style={styles.stepContent}>
                  <Text style={[styles.stepLabel, isActive && styles.stepLabelActive, isUpcoming && styles.stepLabelUpcoming]}>
                    {step.label}
                  </Text>
                  <Text style={styles.stepDesc}>{step.desc}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Deliveryman Card */}
        <View style={styles.deliveryCard}>
          <View style={styles.deliveryAvatar}>
            <Text style={styles.deliveryAvatarText}>🛵</Text>
          </View>
          <View style={styles.deliveryInfo}>
            <Text style={styles.deliveryName}>Mohamed</Text>
            <View style={styles.deliveryRating}>
              <Ionicons name="star" size={13} color={COLORS.gold} />
              <Text style={styles.deliveryRatingText}>4.9 · Livreur</Text>
            </View>
          </View>
          <View style={styles.deliveryActions}>
            <TouchableOpacity style={styles.deliveryActionBtn}>
              <Ionicons name="call" size={18} color={COLORS.gold} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.deliveryActionBtn}>
              <Ionicons name="chatbubble" size={18} color={COLORS.gold} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <View style={styles.mapContent}>
            <Ionicons name="map" size={40} color={COLORS.gold} />
            <Text style={styles.mapText}>Carte de suivi en temps réel</Text>
            <Text style={styles.mapSub}>Tinghir, Maroc</Text>
          </View>
          <View style={styles.mapPin}>
            <Ionicons name="location" size={28} color={COLORS.gold} />
          </View>
        </View>

        {/* No Active Order State */}
        <View style={styles.noOrderSection}>
          <Text style={styles.noOrderTitle}>Pas d'autre commande active</Text>
          <Text style={styles.noOrderSub}>Vos commandes passées apparaîtront ici</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 12 },
  headerTitle: { color: COLORS.white, fontSize: 22, fontWeight: '900' },
  orderIdBadge: { backgroundColor: COLORS.darkCard, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: COLORS.gold },
  orderId: { color: COLORS.gold, fontSize: 13, fontWeight: '700' },

  // Status Card
  statusCard: { marginHorizontal: 16, backgroundColor: COLORS.darkCard, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  statusIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(201,149,42,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 2, borderColor: 'rgba(201,149,42,0.4)' },
  statusTitle: { color: COLORS.white, fontSize: 20, fontWeight: '900', marginBottom: 6 },
  statusDesc: { color: COLORS.gray, fontSize: 13, textAlign: 'center', lineHeight: 18, marginBottom: 8 },
  statusTime: { color: COLORS.gray, fontSize: 11 },

  // Steps
  stepsCard: { marginHorizontal: 16, backgroundColor: COLORS.darkCard, borderRadius: 20, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  stepRow: { flexDirection: 'row', marginBottom: 4 },
  stepLeft: { alignItems: 'center', marginRight: 14, width: 30 },
  stepCircle: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  stepCircleCompleted: { backgroundColor: COLORS.gold },
  stepCircleActive: { backgroundColor: COLORS.gold },
  stepCircleUpcoming: { backgroundColor: COLORS.darkCard2, borderWidth: 1, borderColor: COLORS.border },
  stepLine: { width: 2, flex: 1, backgroundColor: COLORS.border, marginVertical: 4, minHeight: 30 },
  stepLineCompleted: { backgroundColor: COLORS.gold },
  stepContent: { flex: 1, paddingBottom: 16 },
  stepLabel: { color: COLORS.white, fontSize: 14, fontWeight: '700', marginBottom: 2 },
  stepLabelActive: { color: COLORS.gold },
  stepLabelUpcoming: { color: COLORS.gray },
  stepDesc: { color: COLORS.gray, fontSize: 12, lineHeight: 16 },

  // Deliveryman
  deliveryCard: { marginHorizontal: 16, backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  deliveryAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(201,149,42,0.15)', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  deliveryAvatarText: { fontSize: 22 },
  deliveryInfo: { flex: 1 },
  deliveryName: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  deliveryRating: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  deliveryRatingText: { color: COLORS.gray, fontSize: 12 },
  deliveryActions: { flexDirection: 'row', gap: 8 },
  deliveryActionBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(201,149,42,0.15)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(201,149,42,0.3)' },

  // Map
  mapPlaceholder: { marginHorizontal: 16, height: 160, backgroundColor: COLORS.darkCard, borderRadius: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  mapContent: { alignItems: 'center' },
  mapText: { color: COLORS.white, fontSize: 14, fontWeight: '700', marginTop: 8 },
  mapSub: { color: COLORS.gray, fontSize: 12 },
  mapPin: { position: 'absolute', bottom: 16, right: 16 },

  // No Order
  noOrderSection: { marginHorizontal: 16, padding: 20, alignItems: 'center' },
  noOrderTitle: { color: COLORS.gray, fontSize: 14, fontWeight: '600', marginBottom: 4 },
  noOrderSub: { color: COLORS.border, fontSize: 12 },
});
