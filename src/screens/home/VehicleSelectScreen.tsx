import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// TODO: In production, fetch these vehicle options from the backend API
// based on user's pickup/drop location, time of day, and availability.
const vehicles = [
  {
    id: '1',
    name: 'ZipRide Bike',
    icon: '🛵',
    tagline: 'Quick, affordable rides',
    eta: '2 mins',
    drop: '5:44 PM',
    price: '₹85',
    seats: 1,
    badge: null,
  },
  {
    id: '2',
    name: 'ZipRide Auto',
    icon: '🛺',
    tagline: 'Comfortable & budget-friendly',
    eta: '3 mins',
    drop: '5:46 PM',
    price: '₹180',
    seats: 3,
    badge: null,
  },
  {
    id: '3',
    name: 'ZipRide Premium Auto',
    icon: '⚡',
    tagline: 'Faster pickup, quicker acceptance',
    eta: '3 mins',
    drop: '5:46 PM',
    price: '₹220',
    seats: 3,
    badge: 'Quickest',
  },
  {
    id: '4',
    name: 'ZipRide Executive',
    icon: '🚘',
    tagline: 'Premium sedan for business travel',
    eta: '5 mins',
    drop: '5:48 PM',
    price: '₹380',
    seats: 4,
    badge: null,
  },
];

const VehicleSelectScreen = ({ navigation, route }: any) => {
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[1].id);
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const pickup = route?.params?.pickup || 'Current Location';
  const destination = route?.params?.destination || 'Selected Destination';

  const selected = vehicles.find(v => v.id === selectedVehicle)!;

  return (
    <View style={styles.container}>
      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapBg}>
          {/* Simulated map grid */}
          <View style={[styles.road, { top: '30%', left: 0, right: 0, height: 10 }]} />
          <View style={[styles.road, { top: '60%', left: 0, right: 0, height: 6 }]} />
          <View style={[styles.road, { left: '35%', top: 0, bottom: 0, width: 10 }]} />
          <View style={[styles.road, { left: '70%', top: 0, bottom: 0, width: 6 }]} />
          {/* Route line */}
          <View style={styles.routeLine} />
          {/* Pickup dot */}
          <View style={styles.pickupDot} />
          {/* Drop dot */}
          <View style={styles.dropDot} />
        </View>

        {/* Back + Add Stop overlay buttons */}
        <SafeAreaView edges={['top']} style={styles.mapOverlay}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.mapBackBtn}>
            <Text style={styles.mapBackIcon}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addStopBtn}>
            <Text style={styles.addStopIcon}>◈</Text>
            <Text style={styles.addStopText}>Add stop</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Bottom Sheet */}
      <View style={styles.bottomSheet}>
        {/* Route summary pill */}
        <View style={styles.routeSummary}>
          <View style={styles.routeDot} />
          <Text style={styles.routeText} numberOfLines={1}>{pickup}</Text>
          <Text style={styles.routeArrow}>→</Text>
          <View style={styles.routeSquare} />
          <Text style={styles.routeText} numberOfLines={1}>{destination}</Text>
        </View>

        {/* Vehicle List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.vehicleList}
        >
          {vehicles.map(vehicle => {
            const isSelected = selectedVehicle === vehicle.id;
            return (
              <TouchableOpacity
                key={vehicle.id}
                style={[styles.vehicleCard, isSelected && styles.vehicleCardSelected]}
                onPress={() => setSelectedVehicle(vehicle.id)}
                activeOpacity={0.8}
              >
                {/* Vehicle Icon */}
                <View style={[styles.vehicleIconBox, isSelected && styles.vehicleIconBoxSelected]}>
                  <Text style={styles.vehicleIcon}>{vehicle.icon}</Text>
                </View>

                {/* Info */}
                <View style={styles.vehicleInfo}>
                  <View style={styles.vehicleNameRow}>
                    <Text style={[styles.vehicleName, isSelected && styles.vehicleNameSelected]}>
                      {vehicle.name}
                    </Text>
                    {vehicle.badge && (
                      <View style={styles.badgeContainer}>
                        <Text style={styles.badgeText}>{vehicle.badge}</Text>
                      </View>
                    )}
                    <View style={styles.seatsRow}>
                      <Text style={styles.seatsIcon}>👤</Text>
                      <Text style={styles.seatsText}>{vehicle.seats}</Text>
                    </View>
                  </View>
                  {isSelected ? (
                    <Text style={styles.vehicleTagline}>{vehicle.tagline}</Text>
                  ) : null}
                  <Text style={styles.vehicleEta}>
                    {vehicle.eta} away · Drop {vehicle.drop}
                  </Text>
                </View>

                {/* Price */}
                <Text style={[styles.vehiclePrice, isSelected && styles.vehiclePriceSelected]}>
                  {vehicle.price}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Payment + Offers */}
        <View style={styles.paymentRow}>
          <TouchableOpacity style={styles.paymentBtn}>
            <Text style={styles.paymentIcon}>💳</Text>
            <Text style={styles.paymentText}>{paymentMethod}</Text>
            <Text style={styles.paymentChevron}>›</Text>
          </TouchableOpacity>
          <View style={styles.dividerV} />
          <TouchableOpacity style={styles.offersBtn}>
            <Text style={styles.offersIcon}>%</Text>
            <Text style={styles.offersText}>Offers</Text>
            <Text style={styles.paymentChevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Book Button */}
        <TouchableOpacity style={styles.bookBtn} activeOpacity={0.85}>
          <Text style={styles.bookBtnText}>Book {selected.name}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PURPLE = '#4C36E4';
const PURPLE_LIGHT = '#F3EFFF';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  // MAP
  mapContainer: { height: 260, position: 'relative' },
  mapBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#D6E4F0',
    overflow: 'hidden',
  },
  road: {
    position: 'absolute',
    backgroundColor: '#fff',
    opacity: 0.8,
  },
  routeLine: {
    position: 'absolute',
    top: '32%',
    left: '20%',
    width: '50%',
    height: 4,
    backgroundColor: PURPLE,
    borderRadius: 2,
    transform: [{ rotate: '25deg' }],
  },
  pickupDot: {
    position: 'absolute',
    top: '26%',
    left: '20%',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: PURPLE,
    borderWidth: 3,
    borderColor: '#fff',
  },
  dropDot: {
    position: 'absolute',
    top: '45%',
    left: '62%',
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: '#111',
    borderWidth: 3,
    borderColor: '#fff',
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  mapBackBtn: {
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  mapBackIcon: { fontSize: 20, color: '#333' },
  addStopBtn: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  addStopIcon: { fontSize: 16, color: PURPLE, marginRight: 6 },
  addStopText: { fontSize: 13, fontWeight: '600', color: '#333' },

  // BOTTOM SHEET
  bottomSheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },
  routeSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    gap: 6,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PURPLE,
  },
  routeSquare: {
    width: 8,
    height: 8,
    backgroundColor: '#111',
  },
  routeText: {
    flex: 1,
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },
  routeArrow: { fontSize: 12, color: '#bbb', paddingHorizontal: 2 },

  // VEHICLE LIST
  vehicleList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: 6,
    borderWidth: 1.5,
    borderColor: 'transparent',
    backgroundColor: '#FAFAFA',
  },
  vehicleCardSelected: {
    borderColor: PURPLE,
    backgroundColor: '#F8F6FF',
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  vehicleIconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#EFEFEF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vehicleIconBoxSelected: {
    backgroundColor: PURPLE_LIGHT,
  },
  vehicleIcon: { fontSize: 26 },
  vehicleInfo: { flex: 1 },
  vehicleNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  vehicleName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  vehicleNameSelected: { color: PURPLE },
  badgeContainer: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: { fontSize: 10, fontWeight: '700', color: '#2E7D32' },
  seatsRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 4 },
  seatsIcon: { fontSize: 10 },
  seatsText: { fontSize: 11, color: '#888', marginLeft: 2 },
  vehicleTagline: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  vehicleEta: { fontSize: 11, color: '#888' },
  vehiclePrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    minWidth: 50,
    textAlign: 'right',
  },
  vehiclePriceSelected: { color: PURPLE },

  // PAYMENT
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 14,
    overflow: 'hidden',
  },
  paymentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  paymentIcon: { fontSize: 16 },
  paymentText: { flex: 1, fontSize: 14, fontWeight: '600', color: '#222' },
  paymentChevron: { fontSize: 20, color: '#bbb' },
  dividerV: { width: 1, height: '60%', backgroundColor: '#EFEFEF' },
  offersBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  offersIcon: { fontSize: 14, fontWeight: 'bold', color: PURPLE },
  offersText: { flex: 1, fontSize: 14, fontWeight: '600', color: '#222' },

  // BOOK
  bookBtn: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: PURPLE,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default VehicleSelectScreen;
