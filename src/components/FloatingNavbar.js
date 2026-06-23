import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function FloatingNavbar({ activeTab, onTabChange }) {
  return (
    <View style={styles.container}>
      {/* Background Blur positioned absolutely behind the content */}
      <BlurView intensity={40} tint="dark" style={styles.blurBackground} />

      {/* Foreground Content */}
      <View style={styles.navContent}>
        {/* Left Tab: Home */}
        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => onTabChange('Home')}
        >
          <Ionicons 
            name={activeTab === 'Home' ? 'home' : 'home-outline'} 
            size={24} 
            color={activeTab === 'Home' ? colors.accent : colors.textSecondary} 
          />
        </TouchableOpacity>

        {/* Center Tab: Add (Floating action button style) */}
        <View style={styles.centerButtonWrapper}>
          <TouchableOpacity 
            style={[styles.centerButton, activeTab === 'Add' && styles.centerButtonActive]} 
            onPress={() => onTabChange('Add')}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={32} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Right Tab: Catalog */}
        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => onTabChange('Catalog')}
        >
          <Ionicons 
            name={activeTab === 'Catalog' ? 'library' : 'library-outline'} 
            size={24} 
            color={activeTab === 'Catalog' ? colors.accent : colors.textSecondary} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 70,
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden', // It's fine here because children aren't inside
  },
  navContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  centerButtonWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.2)',
    marginTop: -30, // Elevated out of the bar
  },
  centerButtonActive: {
    transform: [{ scale: 1.1 }],
    backgroundColor: '#60A5FA', // Lighter blue when active
  }
});
