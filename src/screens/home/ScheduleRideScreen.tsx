import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ScheduleRideScreen = ({ navigation }: any) => {
  // Mock data showing scheduled rides from captains within 1.5km radius
  const [scheduledRides] = useState([
    {
      id: '1',
      pickup: 'Koramangala, 5th Block',
      drop: 'Indiranagar, 100ft Road',
      vehicle: 'Hero Splendor (Bike)',
      time: '09:00 AM Today',
      price: '₹45',
      distance: '0.8 km away',
    },
    {
      id: '2',
      pickup: 'HSR Layout, Sector 2',
      drop: 'Marathahalli Bridge',
      vehicle: 'Bajaj RE (Auto)',
      time: '09:15 AM Today',
      price: '₹70',
      distance: '1.2 km away',
    },
    {
      id: '3',
      pickup: 'BTM Layout, 2nd Stage',
      drop: 'JP Nagar, 3rd Phase',
      vehicle: 'Honda Activa (Scooty)',
      time: '09:30 AM Today',
      price: '₹50',
      distance: '0.5 km away',
    }
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scheduled Rides Nearby</Text>
      </View>

      <View style={styles.infoBanner}>
        <Text style={styles.bannerText}>
          Showing captains with scheduled routes near your pickup and drop (within 1.5km radius)
        </Text>
      </View>

      <ScrollView style={styles.listContainer}>
        {scheduledRides.map((ride) => (
          <View key={ride.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.price}>{ride.price}</Text>
              <Text style={styles.distanceText}>{ride.distance}</Text>
            </View>

            <View style={styles.locationSection}>
              <View style={styles.locationRow}>
                <View style={[styles.dot, { backgroundColor: '#3B28CC' }]} />
                <Text style={styles.locationText}>{ride.pickup}</Text>
              </View>
              <View style={styles.line} />
              <View style={styles.locationRow}>
                <View style={[styles.dot, { backgroundColor: '#FF3B30' }]} />
                <Text style={styles.locationText}>{ride.drop}</Text>
              </View>
            </View>

            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Vehicle</Text>
                <Text style={styles.detailValue}>{ride.vehicle}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>{ride.time}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.requestButton}>
              <Text style={styles.requestButtonText}>View Details & Request</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  infoBanner: {
    backgroundColor: '#e6f0fa',
    padding: 12,
    margin: 16,
    borderRadius: 8,
  },
  bannerText: {
    color: '#004a99',
    fontSize: 14,
    textAlign: 'center',
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc',
  },
  distanceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  locationSection: {
    marginBottom: 16,
    paddingLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  line: {
    width: 2,
    height: 16,
    backgroundColor: '#EFEFEF',
    marginLeft: 3,
    marginVertical: 4,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  requestButton: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  requestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ScheduleRideScreen;
