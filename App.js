import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from './src/theme/colors';

import FloatingNavbar from './src/components/FloatingNavbar';
import HomeScreen from './src/screens/HomeScreen';
import AddScreen from './src/screens/AddScreen';
import CatalogScreen from './src/screens/CatalogScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [mediaList, setMediaList] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null); // Nuevo estado para editar

  // Cargar datos locales al iniciar
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('@media_list');
        if (storedData) {
          setMediaList(JSON.parse(storedData));
        }
      } catch (e) {
        console.error('Error loading data', e);
      }
    };
    loadData();
  }, []);

  const handleAddMedia = async (newMedia) => {
    try {
      const updatedList = [newMedia, ...mediaList];
      setMediaList(updatedList);
      await AsyncStorage.setItem('@media_list', JSON.stringify(updatedList));
      setActiveTab('Catalog'); // Cambiar a la pestaña de catálogo al agregar
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  const handleUpdateMedia = async (updatedMedia) => {
    try {
      const updatedList = mediaList.map(item => item.id === updatedMedia.id ? updatedMedia : item);
      setMediaList(updatedList);
      await AsyncStorage.setItem('@media_list', JSON.stringify(updatedList));
      setItemToEdit(null);
      setActiveTab('Catalog');
    } catch (e) {
      console.error('Error updating data', e);
    }
  };

  const openEditScreen = (item) => {
    setItemToEdit(item);
    setActiveTab('Add');
  };

  const handleTabChange = (tab) => {
    if (tab !== 'Add') setItemToEdit(null); // Limpiar modo edición si cambia de pestaña
    setActiveTab(tab);
  };

  const renderScreen = () => {
    switch(activeTab) {
      case 'Home':
        return <HomeScreen mediaList={mediaList} onEdit={openEditScreen} />;
      case 'Add':
        return <AddScreen onAdd={handleAddMedia} onUpdate={handleUpdateMedia} itemToEdit={itemToEdit} />;
      case 'Catalog':
        return <CatalogScreen mediaList={mediaList} onEdit={openEditScreen} />;
      default:
        return <HomeScreen mediaList={mediaList} onEdit={openEditScreen} />;
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <SafeAreaView style={styles.safeArea}>
        {renderScreen()}
        <FloatingNavbar activeTab={activeTab} onTabChange={handleTabChange} />
      </SafeAreaView>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  }
});
