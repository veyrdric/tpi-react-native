import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function MediaCard({ item, onEdit }) {
  
  const getStatusConfig = (status) => {
    switch(status) {
      case 'viendo':
        return { label: 'Viendo', color: colors.accent };
      case 'visto':
        return { label: 'Visto', color: colors.success };
      case 'pendiente':
        return { label: 'Pendiente', color: '#F59E0B' }; // Orange
      default:
        return { label: 'Pendiente', color: '#F59E0B' };
    }
  };

  const statusConfig = getStatusConfig(item.status);

  return (
    <BlurView intensity={40} tint="dark" style={styles.cardContainer}>
      <View style={styles.imageWrapper}>
        <Image 
          source={{ uri: item.imageUrl }} 
          style={styles.coverImage}
          resizeMode="cover"
        />
        {/* Etiqueta flotante de estado sobre la imagen */}
        <View style={[styles.statusBadge, { backgroundColor: statusConfig.color }]}>
          <Text style={styles.statusText}>{statusConfig.label}</Text>
        </View>
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.titleText} numberOfLines={1}>{item.title}</Text>
          {onEdit && (
            <TouchableOpacity onPress={() => onEdit(item)} style={styles.editButton} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Ionicons name="pencil" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>★ {item.rating}</Text>
          </View>
        </View>
        <Text style={styles.descriptionText} numberOfLines={3}>
          {item.description}
        </Text>
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    // Sombras sutiles para profundidad
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 3,
  },
  imageWrapper: {
    position: 'relative',
  },
  coverImage: {
    width: 110,
    height: 140,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contentContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleText: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginRight: 8,
    letterSpacing: -0.3,
  },
  editButton: {
    marginRight: 8,
    alignSelf: 'center',
  },
  ratingBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  descriptionText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  }
});
