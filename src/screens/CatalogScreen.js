import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import MediaCard from '../components/MediaCard';

export default function CatalogScreen({ mediaList, onEdit }) {
  const [filter, setFilter] = useState('todos'); // 'todos', 'viendo', 'visto', 'pendiente'

  const filteredList = mediaList.filter(item => {
    if (filter === 'todos') return true;
    return item.status === filter;
  });

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Tu catálogo está vacío.</Text>
      <Text style={styles.emptySubtext}>Agrega películas, libros o series desde el botón central (+) para empezar.</Text>
    </View>
  );

  const FilterButton = ({ label, value }) => (
    <TouchableOpacity 
      style={[styles.filterButton, filter === value && styles.filterButtonActive]}
      onPress={() => setFilter(value)}
    >
      <Text style={[styles.filterText, filter === value && styles.filterTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.mainHeader}>Mi Biblioteca</Text>
      
      {/* Selector de Categorías */}
      <View style={styles.filtersContainer}>
        <FlatList 
          data={[
            { label: 'Todos', value: 'todos' },
            { label: 'Viendo', value: 'viendo' },
            { label: 'Pendiente', value: 'pendiente' },
            { label: 'Visto', value: 'visto' }
          ]}
          keyExtractor={(item) => item.value}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <FilterButton label={item.label} value={item.value} />}
          contentContainerStyle={styles.filtersContent}
        />
      </View>
      
      <FlatList
        data={filteredList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MediaCard item={item} onEdit={onEdit} />}
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  mainHeader: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.textPrimary,
    marginHorizontal: 20,
    marginBottom: 16,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingHorizontal: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 4,
  },
  filterButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterText: {
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 14,
  },
  filterTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 120, // Espacio para el navbar flotante
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  }
});
