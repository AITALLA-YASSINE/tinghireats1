# 🏰 Tinghir Eats — React Native / Expo

> Le goût de chez nous, livré chez vous.

Application de livraison de repas pour Tinghir, Maroc. Thème sombre doré.

---

## 🚀 Installation rapide

### 1. Prérequis
- Node.js 18+
- Expo CLI : `npm install -g expo-cli`
- Expo Go sur votre téléphone (iOS App Store / Google Play)

### 2. Setup

```bash
# Copier ce dossier dans votre espace de travail, puis :
cd TinghirEats
npm install
npx expo start
```

### 3. Lancer sur téléphone
Scannez le QR code avec **Expo Go** (Android) ou **l'app Appareil photo** (iOS).

---

## 📱 Écrans inclus

| Écran | Description |
|-------|-------------|
| 🏠 Accueil | Hero banner, catégories, liste restaurants |
| 🔍 Recherche | Tous les restaurants + filtres catégorie |
| 🍽️ Restaurant | Menu, onglets Avis / Infos, ajout panier |
| 🛒 Panier | Items, code promo, résumé, validation |
| 📍 Commandes | Suivi temps réel avec étapes animées |
| 👤 Profil | Compte, préférences, stats |

## 🎨 Design
- Palette : `#0F0F0F` (fond) · `#C9952A` (or) · `#1A1A1A` (cartes)
- Navigation : Bottom tabs + Stack navigators
- State : React Context (panier global)

## 📦 Dépendances principales
```
expo ~51
@react-navigation/native
@react-navigation/bottom-tabs
@react-navigation/native-stack
expo-linear-gradient
@expo/vector-icons (Ionicons)
```

## 🗂️ Structure
```
TinghirEats/
├── App.js                   ← Navigation principale
├── app.json                 ← Config Expo
├── package.json
├── babel.config.js
├── context/
│   └── CartContext.js       ← Panier global
├── data/
│   └── restaurants.js       ← Données + couleurs
└── screens/
    ├── HomeScreen.js
    ├── RestaurantsScreen.js
    ├── RestaurantDetailScreen.js
    ├── CartScreen.js
    ├── OrderTrackingScreen.js
    └── ProfileScreen.js
```

## 🔧 Prochaines étapes
- [ ] Authentification (Firebase / Supabase)
- [ ] Vraies images hébergées localement
- [ ] Paiement (CMI / PayDunya)
- [ ] Notifications push (Expo Notifications)
- [ ] Backend API (Node.js / Laravel)
- [ ] Carte de suivi (react-native-maps)
