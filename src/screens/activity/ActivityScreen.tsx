import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ActivityScreen = ({ navigation }: any) => {
  const [filter, setFilter] = useState('All Rides'); // All Rides | Completed | Cancelled

  const filterTabs = ['All Rides', 'Completed', 'Cancelled'];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>≡</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Zipride</Text>
        <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>👤</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>Your Activity</Text>
          <Text style={styles.subtitle}>Manage and review your past journeys.</Text>
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterTabsContainer}>
          {filterTabs.map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.filterTab, filter === tab && styles.filterTabActive]}
              onPress={() => setFilter(tab)}
            >
              <Text style={[styles.filterTabText, filter === tab && styles.filterTabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Ride Card 1 - Completed */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.vehicleIconContainer, { backgroundColor: '#E6E6FA' }]}>
                <Text style={styles.vehicleIcon}>🚘</Text>
              </View>
              <View>
                <Text style={styles.dateText}>OCT 24, 2023 • 08:42 PM</Text>
                <Text style={styles.vehicleName}>Premium Sedan</Text>
              </View>
            </View>
            <View style={styles.cardHeaderRight}>
              <Text style={styles.priceText}>$42.50</Text>
              <View style={[styles.statusBadge, { backgroundColor: '#E6E6FA' }]}>
                <Text style={[styles.statusText, { color: '#3B28CC' }]}>COMPLETED</Text>
              </View>
            </View>
          </View>

          <View style={styles.locationSection}>
            <View style={styles.locationRow}>
              <View style={[styles.dot, { backgroundColor: '#3B28CC' }]} />
              <View style={styles.locationTextContainer}>
                <Text style={styles.locationLabel}>Pickup</Text>
                <Text style={styles.locationValue}>Grand Central Terminal, NY</Text>
              </View>
            </View>
            <View style={styles.line} />
            <View style={styles.locationRow}>
              <View style={[styles.dot, { backgroundColor: '#3B28CC' }]} />
              <View style={styles.locationTextContainer}>
                <Text style={styles.locationLabel}>Drop-off</Text>
                <Text style={styles.locationValue}>The Ritz-Carlton, Central Park</Text>
              </View>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.driverInfo}>
              <View style={styles.driverAvatar}>
                <Text>👨</Text>
              </View>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.viewReceiptBtn}>
              <Text style={styles.viewReceiptText}>View Receipt</Text>
              <Text style={styles.chevronIcon}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ride Card 2 - With Map */}
        <View style={[styles.card, { padding: 0, overflow: 'hidden' }]}>
          <View style={styles.mapPlaceholder}>
            <Text style={{color: '#fff', fontSize: 24}}>🗺️ Map View</Text>
          </View>
          <View style={{ padding: 16 }}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.dateText}>OCT 22, 2023 • 09:15 AM</Text>
                <Text style={styles.vehicleName}>Zipride Executive</Text>
              </View>
              <View style={styles.cardHeaderRight}>
                <Text style={[styles.priceText, { color: '#333' }]}>$58.00</Text>
                <View style={[styles.statusBadge, { backgroundColor: '#E6E6FA' }]}>
                  <Text style={[styles.statusText, { color: '#3B28CC' }]}>COMPLETED</Text>
                </View>
              </View>
            </View>

            <View style={styles.journeySummaryRow}>
              <View>
                <Text style={styles.journeyLabel}>JOURNEY SUMMARY</Text>
                <Text style={styles.journeyValue}>Wall Street → Hudson Yards</Text>
              </View>
              <TouchableOpacity style={styles.rebookBtn}>
                <Text style={styles.rebookIcon}>↻</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Ride Card 3 - Cancelled */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.vehicleIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Text style={styles.vehicleIcon}>✕</Text>
              </View>
              <View>
                <Text style={styles.dateText}>OCT 20, 2023 • 11:30 PM</Text>
                <Text style={styles.vehicleName}>Standard Ride</Text>
              </View>
            </View>
            <View style={styles.cardHeaderRight}>
              <Text style={[styles.priceText, { color: '#666' }]}>$0.00</Text>
              <View style={[styles.statusBadge, { backgroundColor: '#FFEBEE' }]}>
                <Text style={[styles.statusText, { color: '#D32F2F' }]}>CANCELLED</Text>
              </View>
            </View>
          </View>

          <View style={styles.errorBox}>
            <Text style={styles.errorIcon}>!</Text>
            <Text style={styles.errorText}>Driver was unable to reach pickup location due to road closure.</Text>
          </View>
        </View>

        {/* Ride Card 4 - Eco Lite */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.vehicleIconContainer, { backgroundColor: '#E6E6FA' }]}>
                <Text style={styles.vehicleIcon}>🔋</Text>
              </View>
              <View>
                <Text style={styles.dateText}>OCT 18, 2023 • 07:15 PM</Text>
                <Text style={styles.vehicleName}>Eco Lite</Text>
              </View>
            </View>
            <View style={styles.cardHeaderRight}>
              <Text style={styles.priceText}>$18.25</Text>
              <View style={[styles.statusBadge, { backgroundColor: '#E6E6FA' }]}>
                <Text style={[styles.statusText, { color: '#3B28CC' }]}>COMPLETED</Text>
              </View>
            </View>
          </View>

          <View style={styles.locationSectionHorizontal}>
            <View style={styles.locationBlock}>
              <Text style={styles.locationLabel}>Pickup</Text>
              <Text style={styles.locationValueSmall}>Chelsea Market</Text>
            </View>
            <View style={styles.locationBlock}>
              <Text style={styles.locationLabel}>Drop-off</Text>
              <Text style={styles.locationValueSmall}>The High Line</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.ecoTag}>
              <Text style={styles.ecoIcon}>🌱</Text>
              <Text style={styles.ecoText}>Saved 1.2kg CO2</Text>
            </View>
            <TouchableOpacity style={styles.viewReceiptBtn}>
              <Text style={styles.viewReceiptText}>Details</Text>
              <Text style={styles.chevronIcon}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Load Previous Months */}
        <TouchableOpacity style={styles.loadMoreBtn}>
          <Text style={styles.loadMoreText}>Load Previous Months</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9FB', // Lightest grey
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: '#fff',
  },
  menuButton: {
    padding: 8,
    marginLeft: -8,
  },
  menuIcon: {
    fontSize: 28,
    color: '#3B28CC',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#3B28CC',
    letterSpacing: -0.5,
  },
  profileButton: {
    padding: 4,
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: {
    fontSize: 18,
  },
  scrollContent: {
    padding: 16,
  },
  titleSection: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
  },
  filterTabsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  filterTab: {
    backgroundColor: '#EBEBF0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  filterTabActive: {
    backgroundColor: '#3B28CC',
  },
  filterTabText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  },
  filterTabTextActive: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vehicleIcon: {
    fontSize: 24,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  vehicleName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cardHeaderRight: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3B28CC',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  locationSection: {
    marginBottom: 16,
    paddingLeft: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 12,
  },
  line: {
    width: 2,
    height: 24,
    backgroundColor: '#EFEFEF',
    marginLeft: 3,
    marginVertical: 4,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  locationValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
    zIndex: 1,
    borderWidth: 2,
    borderColor: '#fff',
  },
  ratingBadge: {
    backgroundColor: '#4A66FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    paddingLeft: 12, // to account for overlap
  },
  ratingText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  viewReceiptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewReceiptText: {
    color: '#3B28CC',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  chevronIcon: {
    color: '#3B28CC',
    fontSize: 16,
  },
  mapPlaceholder: {
    height: 120,
    backgroundColor: '#2C5A65',
    alignItems: 'center',
    justifyContent: 'center',
  },
  journeySummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  journeyLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#999',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  journeyValue: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  rebookBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rebookIcon: {
    fontSize: 16,
    color: '#666',
  },
  errorBox: {
    flexDirection: 'row',
    backgroundColor: '#FAFAFA',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  errorIcon: {
    color: '#D32F2F',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D32F2F',
    textAlign: 'center',
    lineHeight: 18,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  locationSectionHorizontal: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  locationBlock: {
    flex: 1,
  },
  locationValueSmall: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  ecoTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ecoIcon: {
    marginRight: 4,
    fontSize: 12,
  },
  ecoText: {
    fontSize: 12,
    color: '#8B4513',
    fontWeight: '600',
  },
  loadMoreBtn: {
    borderWidth: 1,
    borderColor: '#D0D0E8',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  loadMoreText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ActivityScreen;
