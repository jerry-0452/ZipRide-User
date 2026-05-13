import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LocationSearchScreen = ({ navigation }: any) => {
  const [pickup, setPickup] = useState('Current Location');
  const [destination, setDestination] = useState('');

  const recentDestinations = [
    { id: '1', name: 'Grand Central Terminal', address: '89 E 42nd St, New York' },
    { id: '2', name: 'The Ritz-Carlton', address: '50 Central Park S, New York' },
    { id: '3', name: 'JFK International Airport', address: 'Queens, NY 11430' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Where to?</Text>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.inputSection}>
          <View style={styles.timelineContainer}>
            <View style={styles.timelineDot} />
            <View style={styles.timelineLine} />
            <View style={styles.timelineSquare} />
          </View>
          
          <View style={styles.inputsContainer}>
            {/* Pickup Input Group */}
            <View style={styles.pickupGroup}>
              <TextInput
                style={styles.locationInput}
                value={pickup}
                onChangeText={setPickup}
                placeholder="Current Location (Add Tower/Flat No.)"
                placeholderTextColor="#999"
              />
            </View>

            {/* Destination Input */}
            <View style={styles.destinationWrapper}>
              <TextInput
                style={[styles.locationInput, styles.destinationInput]}
                value={destination}
                onChangeText={setDestination}
                placeholder="Search destination"
                placeholderTextColor="#666"
                autoFocus
              />
            </View>
          </View>
        </View>

        <View style={styles.recentSection}>
          <Text style={styles.recentTitle}>Recent Destinations</Text>
          
          <FlatList
            data={recentDestinations}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.recentItem}
                onPress={() => navigation.navigate('VehicleSelect', {
                  pickup: pickup || 'Current Location',
                  destination: item.name,
                })}
              >
                <View style={styles.recentIconContainer}>
                  <Text style={styles.recentIcon}>🕒</Text>
                </View>
                <View style={styles.recentTextContainer}>
                  <Text style={styles.recentName}>{item.name}</Text>
                  <Text style={styles.recentAddress}>{item.address}</Text>
                </View>
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
  },
  inputSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    zIndex: 10,
  },
  timelineContainer: {
    alignItems: 'center',
    marginRight: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4C36E4',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E2E2E2',
    marginVertical: 4,
  },
  timelineSquare: {
    width: 10,
    height: 10,
    backgroundColor: '#111',
  },
  inputsContainer: {
    flex: 1,
  },
  pickupGroup: {
    marginBottom: 12,
  },
  locationInput: {
    backgroundColor: '#F5F4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 16,
    color: '#111',
    fontWeight: '500',
  },
  destinationWrapper: {
    shadowColor: '#4C36E4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  destinationInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#4C36E4',
    fontSize: 18,
    height: 54,
    fontWeight: 'bold',
    color: '#111',
  },
  recentSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  recentIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  recentIcon: {
    fontSize: 16,
  },
  recentTextContainer: {
    flex: 1,
  },
  recentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },
  recentAddress: {
    fontSize: 13,
    color: '#666',
  },
});

export default LocationSearchScreen;
