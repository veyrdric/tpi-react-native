import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator, Keyboard } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors } from '../theme/colors';

export default function AddMediaForm({ onAdd, onUpdate, itemToEdit }) {
  // Estados para búsqueda OMDb
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  // Estados del formulario manual
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState('pendiente'); // 'viendo', 'visto', 'pendiente'
  const [error, setError] = useState('');

  // Si hay un item para editar, cargar sus datos
  useEffect(() => {
    if (itemToEdit) {
      setTitle(itemToEdit.title);
      setDescription(itemToEdit.description);
      setRating(String(itemToEdit.rating));
      setImageUrl(itemToEdit.imageUrl || '');
      setStatus(itemToEdit.status || 'pendiente');
    } else {
      // Limpiar formulario si no estamos editando
      setTitle('');
      setDescription('');
      setRating('');
      setImageUrl('');
      setStatus('pendiente');
    }
  }, [itemToEdit]);

  const handleSearchOMDB = async () => {
    if (!searchQuery.trim()) return;
    
    Keyboard.dismiss();
    setIsSearching(true);
    setSearchError('');
    setError('');
    
    try {
      // Usamos la API KEY desde las variables de entorno
      const API_KEY = process.env.EXPO_PUBLIC_OMDB_API_KEY;
      const response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(searchQuery)}&apikey=${API_KEY}`);
      const data = await response.json();

      if (data.Response === 'True') {
        setTitle(data.Title || '');
        setDescription(data.Plot !== 'N/A' ? data.Plot : '');
        setImageUrl(data.Poster !== 'N/A' ? data.Poster : '');
        
        // Convertimos calificación de IMDb (1-10) a nuestra escala (1-5)
        if (data.imdbRating && data.imdbRating !== 'N/A') {
          const rating5 = Math.round(parseFloat(data.imdbRating) / 2);
          setRating(rating5.toString());
        }
        setSearchQuery(''); // Limpiamos la barra de búsqueda tras el éxito
      } else {
        setSearchError('No se encontró. Intenta con el nombre original en inglés.');
      }
    } catch (err) {
      setSearchError('Error de red al conectar con OMDb.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = () => {
    // Validación básica obligatoria
    if (!title.trim() || !description.trim() || !rating.trim()) {
      setError('Por favor completa todos los campos obligatorios.');
      return;
    }
    
    // Validación de la calificación
    const ratingNumber = parseFloat(rating);
    if (isNaN(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      setError('La calificación debe ser un número del 1 al 5.');
      return;
    }

    setError('');
    
    const mediaData = {
      id: itemToEdit ? itemToEdit.id : Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      rating: ratingNumber,
      status: status,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&q=80'
    };

    // Ejecutar callback para agregar o actualizar
    if (itemToEdit && onUpdate) {
      onUpdate(mediaData);
    } else {
      onAdd(mediaData);
    }

    // Limpiar formulario tras éxito (si no es edición o tras editar)
    setTitle('');
    setDescription('');
    setRating('');
    setImageUrl('');
    setStatus('pendiente');
  };

  const StatusButton = ({ label, value }) => (
    <TouchableOpacity 
      style={[styles.statusButton, status === value && styles.statusButtonActive]}
      onPress={() => setStatus(value)}
    >
      <Text style={[styles.statusText, status === value && styles.statusTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <BlurView intensity={40} tint="dark" style={styles.cardContainer}>
      <Text style={styles.sectionTitle}>
        {itemToEdit ? 'Editar Película / Serie' : 'Agregar Película / Serie'}
      </Text>

      {/* Buscador OMDb - Solo mostrar si no estamos editando */}
      {!itemToEdit && (
        <View style={styles.searchRow}>
          <TextInput
            style={[styles.inputField, styles.searchInput]}
            placeholder="Autocompletar de OMDb..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchOMDB}
          />
          <TouchableOpacity 
            style={styles.searchButton} 
            onPress={handleSearchOMDB}
            disabled={isSearching}
          >
            {isSearching ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.searchButtonText}>Buscar</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
      {searchError !== '' && <Text style={styles.errorMessage}>{searchError}</Text>}

      <View style={styles.divider} />

      {/* Formulario Manual */}
      {error !== '' && <Text style={styles.errorMessage}>{error}</Text>}

      <TextInput
        style={styles.inputField}
        placeholder="Título (ej. The Matrix)"
        placeholderTextColor={colors.textSecondary}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.inputField}
        placeholder="Descripción breve"
        placeholderTextColor={colors.textSecondary}
        value={description}
        onChangeText={setDescription}
        multiline
      />
      
      {/* Selector de Estado */}
      <Text style={styles.label}>Estado:</Text>
      <View style={styles.statusRow}>
        <StatusButton label="Pendiente" value="pendiente" />
        <StatusButton label="Viendo" value="viendo" />
        <StatusButton label="Visto" value="visto" />
      </View>

      <TextInput
        style={styles.inputField}
        placeholder="Calificación (1 al 5)"
        placeholderTextColor={colors.textSecondary}
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.inputField}
        placeholder="URL de la imagen de portada (opcional)"
        placeholderTextColor={colors.textSecondary}
        value={imageUrl}
        onChangeText={setImageUrl}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {itemToEdit ? 'Guardar Cambios' : 'Agregar al Catálogo'}
        </Text>
      </TouchableOpacity>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    // Sombra suave y amplia
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    marginBottom: 0,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    borderRightWidth: 0,
  },
  searchButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderLeftWidth: 0,
  },
  searchButtonText: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: 16,
  },
  inputField: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  primaryButton: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  errorMessage: {
    color: colors.error,
    marginBottom: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  label: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statusButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  statusText: {
    color: colors.textSecondary,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#FFF',
    fontWeight: '700',
  }
});
