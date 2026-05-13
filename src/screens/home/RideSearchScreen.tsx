import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RideSearchScreen = ({ navigation }: any) => {
  const [bookingFor, setBookingFor] = useState('Myself');

  return (
    <View style={styles.container}>
      {/* Background Map Placeholder */}
      <View style={styles.mapBackground}>
        {/* Simple grid lines to simulate map */}
        <View style={styles.gridLineV1} />
        <View style={styles.gridLineV2} />
        <View style={styles.gridLineV3} />
        <View style={styles.gridLineH1} />
        <View style={styles.gridLineH2} />
        <View style={styles.gridLineD1} />
        <View style={styles.gridLineD2} />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Zipride</Text>
          <TouchableOpacity style={styles.bellButton}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Top Search Card */}
          <View style={styles.searchCard}>
            <TouchableOpacity style={styles.searchRow} onPress={() => navigation.navigate('LocationSearch')}>
              <View style={styles.searchIconContainer}>
                <Text style={styles.searchIcon}>🔍</Text>
              </View>
              <Text style={styles.searchInputPlaceholder}>Where to?</Text>
              <Text style={styles.searchChevron}>→</Text>
            </TouchableOpacity>

            <View style={styles.toggleContainer}>
              <TouchableOpacity 
                style={[styles.toggleBtn, bookingFor === 'Myself' && styles.toggleBtnActive]}
                onPress={() => setBookingFor('Myself')}
              >
                <Text style={[styles.toggleText, bookingFor === 'Myself' && styles.toggleTextActive]}>Myself</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.toggleBtn, bookingFor === 'Someone else' && styles.toggleBtnActive]}
                onPress={() => setBookingFor('Someone else')}
              >
                <Text style={[styles.toggleText, bookingFor === 'Someone else' && styles.toggleTextActive]}>Someone else</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Scheduled Captains Card */}
          <View style={styles.scheduledCard}>
            <View style={styles.scheduledImageContainer}>
              <View style={styles.scheduledOverlay} />
              <Text style={styles.scheduledTitle}>Discover Scheduled Captains</Text>
              <Text style={styles.scheduledDesc}>Professional drivers ready for your executive needs</Text>
            </View>
            
            <View style={styles.scheduledContent}>
              <View style={styles.avatarsRow}>
                <View style={styles.avatarGroup}>
                  <View style={[styles.miniAvatar, { zIndex: 3, backgroundColor: '#0A3B5C' }]}><Text style={styles.miniAvatarText}>👨</Text></View>
                  <View style={[styles.miniAvatar, { zIndex: 2, marginLeft: -12, backgroundColor: '#2E3539' }]}><Text style={styles.miniAvatarText}>👮</Text></View>
                  <View style={[styles.moreAvatar, { zIndex: 1, marginLeft: -12 }]}><Text style={styles.moreAvatarText}>+12</Text></View>
                </View>
                <View style={styles.topRatedContainer}>
                  <Text style={styles.topRatedText}>Top Rated</Text>
                  <Text style={styles.instantText}>Available for pre-booking</Text>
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
                <Text style={styles.placeSub}>242 Madison Ave</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.placeCard}>
              <View style={[styles.placeIconContainer, { backgroundColor: '#FFF0E6' }]}>
                <Text style={styles.placeIconOrange}>💼</Text>
              </View>
              <View style={styles.placeTextContainer}>
                <Text style={styles.placeTitle}>Work</Text>
                <Text style={styles.placeSub}>Tech Plaza East</Text>
              </View>
            </TouchableOpacity>
          </View>
          
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  mapBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#C5C9D2', // Gray map-like bg
    opacity: 0.8,
  },
  gridLineV1: { position: 'absolute', width: 1.5, height: '100%', backgroundColor: 'rgba(255,255,255,0.4)', left: '25%' },
  gridLineV2: { position: 'absolute', width: 2, height: '100%', backgroundColor: 'rgba(255,255,255,0.6)', left: '60%' },
  gridLineV3: { position: 'absolute', width: 1, height: '100%', backgroundColor: 'rgba(255,255,255,0.3)', left: '85%' },
  gridLineH1: { position: 'absolute', height: 1.5, width: '100%', backgroundColor: 'rgba(255,255,255,0.4)', top: '30%' },
  gridLineH2: { position: 'absolute', height: 2, width: '100%', backgroundColor: 'rgba(255,255,255,0.6)', top: '70%' },
  gridLineD1: { position: 'absolute', height: '150%', width: 2, backgroundColor: 'rgba(255,255,255,0.2)', left: '40%', transform: [{ rotate: '30deg' }] },
  gridLineD2: { position: 'absolute', height: '150%', width: 1.5, backgroundColor: 'rgba(255,255,255,0.3)', left: '60%', transform: [{ rotate: '-45deg' }] },
  
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#4C36E4',
    letterSpacing: -0.5,
  },
  bellButton: {
    padding: 4,
  },
  bellIcon: {
    fontSize: 22,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  searchCard: {
    backgroundColor: '#F5F4FA',
    borderRadius: 24,
    padding: 12,
    marginBottom: 24,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    height: 60,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3EFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInputPlaceholder: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
  },
  searchChevron: {
    fontSize: 20,
    color: '#4C36E4',
    fontWeight: 'bold',
  },

  toggleContainer: {
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 16,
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
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  toggleTextActive: {
    color: '#4C36E4',
    fontWeight: '700',
  },
  scheduledCard: {
    backgroundColor: '#fff',
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  scheduledImageContainer: {
    height: 160,
    backgroundColor: '#111', 
    justifyContent: 'center',
    padding: 24,
  },
  scheduledOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(20,0,30,0.5)',
  },
  scheduledTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 6,
    zIndex: 1,
  },
  scheduledDesc: {
    fontSize: 14,
    color: '#E2E2E2',
    zIndex: 1,
    lineHeight: 20,
    paddingRight: 20,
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
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniAvatarText: {
    fontSize: 18,
  },
  moreAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EAEBFF',
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreAvatarText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#4C36E4',
  },
  topRatedContainer: {
    alignItems: 'flex-end',
  },
  topRatedText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4C36E4',
    marginBottom: 2,
  },
  instantText: {
    fontSize: 12,
    color: '#555',
  },
  bookBtn: {
    backgroundColor: '#4C36E4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
  },
  bookBtnIcon: {
    fontSize: 20,
    marginRight: 10,
    color: '#fff',
  },
  bookBtnText: {
    fontSize: 18,
    fontWeight: '500',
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
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  placeIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3EFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  placeIconPurple: {
    fontSize: 18,
    color: '#4C36E4',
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
    marginBottom: 2,
  },
  placeSub: {
    fontSize: 12,
    color: '#666',
  },
});

export default RideSearchScreen;
