import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const QRScannerScreen = ({ navigation }: any) => {
  const [scanned, setScanned] = useState(false);

  // Mock function to simulate scanning a QR code
  const handleSimulateScan = () => {
    setScanned(true);
    Alert.alert(
      'Payment Successful',
      '₹150 paid to Captain via Wallet. Commission reduced!',
      [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan to Pay Captain</Text>
      </View>

      <View style={styles.scannerContainer}>
        {/* Mocking the Camera Scanner View */}
        <View style={styles.mockCamera}>
          <View style={styles.scanFrame} />
          <Text style={styles.cameraText}>Camera View Placeholder</Text>
        </View>
        
        <Text style={styles.instruction}>
          Scan the QR Code on the Captain's app to complete the ride and pay directly.
        </Text>

        {!scanned && (
          <TouchableOpacity 
            style={styles.simulateButton}
            onPress={handleSimulateScan}
          >
            <Text style={styles.simulateButtonText}>Simulate Successful Scan</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  backButton: {
    marginRight: 16,
  },
  backText: {
    fontSize: 16,
    color: '#0066cc',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  scannerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  mockCamera: {
    width: 300,
    height: 300,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginBottom: 32,
    borderWidth: 2,
    borderColor: '#0066cc',
  },
  scanFrame: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: '#fff',
    borderStyle: 'dashed',
    position: 'absolute',
  },
  cameraText: {
    color: '#999',
  },
  instruction: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  simulateButton: {
    backgroundColor: '#0066cc',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  simulateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default QRScannerScreen;
