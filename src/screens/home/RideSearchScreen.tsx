import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RideSearchScreen = ({ navigation }: any) => {
  const [bookingFor, setBookingFor] = useState('MYSELF');

  return (
    <View style={styles.container}>
      {/* Background Map Placeholder */}
      <View style={styles.mapBackground}>
        {/* Simple grid lines to simulate map */}
        <View style={styles.gridLineV1} />
        <View style={styles.gridLineV2} />
        <View style={styles.gridLineH1} />
        <View style={styles.gridLineH2} />
        <View style={styles.gridLineD1} />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.profileAvatar} onPress={() => navigation.navigate('Profile')}>
              <Text style={styles.avatarEmoji}>👨</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Zipride</Text>
          </View>
          <TouchableOpacity style={styles.bellButton}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Search Card */}
          <View style={styles.searchCard}>
            <View style={styles.searchRow}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Where to?"
                placeholderTextColor="#666"
              />
              <View style={styles.divider} />
              <TouchableOpacity style={styles.timeSelector}>
                <Text style={styles.timeIcon}>🕒</Text>
                <Text style={styles.timeText}>NOW</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.toggleContainer}>
              <TouchableOpacity 
                style={[styles.toggleBtn, bookingFor === 'MYSELF' && styles.toggleBtnActive]}
                onPress={() => setBookingFor('MYSELF')}
              >
                <Text style={[styles.toggleText, bookingFor === 'MYSELF' && styles.toggleTextActive]}>MYSELF</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.toggleBtn, bookingFor === 'SOMEONE ELSE' && styles.toggleBtnActive]}
                onPress={() => setBookingFor('SOMEONE ELSE')}
              >
                <Text style={[styles.toggleText, bookingFor === 'SOMEONE ELSE' && styles.toggleTextActive]}>SOMEONE ELSE</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Scheduled Captains Card */}
          <View style={styles.scheduledCard}>
            <View style={styles.scheduledImageContainer}>
              <View style={styles.scheduledOverlay} />
              <Text style={styles.scheduledTitle}>Scheduled Captains</Text>
              <Text style={styles.scheduledDesc}>Premium executive drivers for your schedule</Text>
            </View>
            
            <View style={styles.scheduledContent}>
              <View style={styles.avatarsRow}>
                <View style={styles.avatarGroup}>
                  <View style={[styles.miniAvatar, { zIndex: 3, backgroundColor: '#0A3B5C' }]}><Text style={styles.miniAvatarText}>👨</Text></View>
                  <View style={[styles.miniAvatar, { zIndex: 2, marginLeft: -12, backgroundColor: '#2E3539' }]}><Text style={styles.miniAvatarText}>👮</Text></View>
                  <View style={[styles.moreAvatar, { zIndex: 1, marginLeft: -12 }]}><Text style={styles.moreAvatarText}>+12</Text></View>
                </View>
                <View style={styles.topRatedContainer}>
                  <Text style={styles.topRatedText}>TOP RATED</Text>
                  <Text style={styles.instantText}>INSTANT AVAILABILITY</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.bookBtn}
                onPress={() => navigation.navigate('ScheduleRide')}
              >
                <Text style={styles.bookBtnIcon}>📅</Text>
                <Text style={styles.bookBtnText}>Book a Captain</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Places Row */}
          <View style={styles.placesRow}>
            <TouchableOpacity style={styles.placeCard}>
              <View style={styles.placeIconContainer}>
                <Text style={styles.placeIconPurple}>🏠</Text>
              </View>
              <View style={styles.placeTextContainer}>
                <Text style={styles.placeTitle}>Home</Text>
                <Text style={styles.placeSub}>242 Madison...</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.placeCard}>
              <View style={[styles.placeIconContainer, { backgroundColor: '#FFF0E6' }]}>
                <Text style={styles.placeIconOrange}>💼</Text>
              </View>
              <View style={styles.placeTextContainer}>
                <Text style={styles.placeTitle}>Work</Text>
                <Text style={styles.placeSub}>Tech Park...</Text>
              </View>
            </TouchableOpacity>
          </View>
          
        </ScrollView>

        {/* Floating Action Button */}
        <TouchableOpacity style={styles.fab}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEBEE',
  },
  mapBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#D1D5DB', // Gray map-like bg
    opacity: 0.6,
  },
  gridLineV1: { position: 'absolute', width: 2, height: '100%', backgroundColor: '#fff', left: '30%' },
  gridLineV2: { position: 'absolute', width: 4, height: '100%', backgroundColor: '#fff', left: '70%' },
  gridLineH1: { position: 'absolute', height: 2, width: '100%', backgroundColor: '#fff', top: '40%' },
  gridLineH2: { position: 'absolute', height: 4, width: '100%', backgroundColor: '#fff', top: '75%' },
  gridLineD1: { position: 'absolute', height: '150%', width: 2, backgroundColor: '#fff', left: '50%', transform: [{ rotate: '45deg' }] },
  
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0A3B5C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarEmoji: {
    fontSize: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#311B92',
    letterSpacing: -0.5,
  },
  bellButton: {
    padding: 4,
  },
  bellIcon: {
    fontSize: 20,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  searchCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FB',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    marginBottom: 8,
  },
  searchIcon: {
    fontSize: 20,
    color: '#311B92',
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 12,
  },
  timeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  timeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 0.5,
  },
  toggleContainer: {
    flexDirection: 'row',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
  },
  toggleBtnActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
    letterSpacing: 0.5,
  },
  toggleTextActive: {
    color: '#311B92',
  },
  scheduledCard: {
    backgroundColor: '#fff',
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  scheduledImageContainer: {
    height: 180,
    backgroundColor: '#1A1A1A', // Dark placeholder for car interior
    justifyContent: 'flex-end',
    padding: 20,
  },
  scheduledOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  scheduledTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
    zIndex: 1,
  },
  scheduledDesc: {
    fontSize: 14,
    color: '#E0E0E0',
    zIndex: 1,
  },
  scheduledContent: {
    padding: 24,
  },
  avatarsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniAvatarText: {
    fontSize: 20,
  },
  moreAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EEF0FF',
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreAvatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#311B92',
  },
  topRatedContainer: {
    alignItems: 'flex-end',
  },
  topRatedText: {
    fontSize: 18,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#311B92',
    marginBottom: 2,
  },
  instantText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#888',
    letterSpacing: 0.5,
  },
  bookBtn: {
    backgroundColor: '#311B92',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 20,
  },
  bookBtnIcon: {
    fontSize: 20,
    marginRight: 10,
    color: '#fff',
  },
  bookBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  placesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  placeCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 24,
    padding: 12,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  placeIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  placeIconPurple: {
    fontSize: 18,
    color: '#311B92',
  },
  placeIconOrange: {
    fontSize: 18,
    color: '#E65100',
  },
  placeTextContainer: {
    flex: 1,
  },
  placeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },
  placeSub: {
    fontSize: 12,
    color: '#666',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#432CDE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#432CDE',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 10,
  },
  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
    marginTop: -4,
  },
});

export default RideSearchScreen;
