import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function HomeScreen({ mediaList, onEdit }) {
  // Filtrar solo las que están viendo
  const watchingList = mediaList.filter(item => item.status === 'viendo');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 19) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const renderWatchingItem = ({ item }) => (
    <View style={{ alignSelf: 'flex-start' }}>
      <BlurView intensity={40} tint="dark" style={styles.cardContainer}>
        <Image 
          source={{ uri: item.imageUrl }} 
          style={styles.coverImage}
          resizeMode="cover"
        />
        <View style={styles.cardContent}>
          <View style={styles.headerRow}>
            <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
            {onEdit && (
              <TouchableOpacity onPress={() => onEdit(item)} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Ionicons name="pencil" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.cardSubtitle}>Continuar viendo</Text>
        </View>
      </BlurView>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>{getGreeting()} 👋</Text>
      <Text style={styles.subGreeting}>¿Qué vas a ver hoy?</Text>

      <Text style={styles.sectionTitle}>Continuar Viendo</Text>
      
      <FlatList
        data={watchingList}
        keyExtractor={(item) => item.id}
        renderItem={renderWatchingItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No estás viendo nada actualmente.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.textPrimary,
    marginHorizontal: 20,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subGreeting: {
    fontSize: 16,
    color: colors.textSecondary,
    marginHorizontal: 20,
    marginTop: 4,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  listContent: {
    paddingHorizontal: 10,
  },
  cardContainer: {
    width: 160,
    marginHorizontal: 10,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  coverImage: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  cardTitle: {
    flex: 1,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 16,
    marginRight: 8,
  },
  cardSubtitle: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    padding: 20,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontStyle: 'italic',
  }
});
