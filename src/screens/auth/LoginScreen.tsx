import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        
        {/* Top Section with Logo */}
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>⚡</Text>
          </View>
          <Text style={styles.logoText}>Zipride</Text>
          <Text style={styles.tagline}>Premium urban mobility at your{"\n"}fingertips.</Text>
        </View>

        {/* Login Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back</Text>
          <Text style={styles.cardSubtitle}>Enter your details to continue your journey.</Text>

          <Text style={styles.inputLabel}>EMAIL OR PHONE NUMBER</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>@</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. rider@zipride.com"
              placeholderTextColor="#999"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.replace('MainTabs')}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
            <Text style={styles.arrowIcon}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Links */}
        <View style={styles.bottomSection}>
          <TouchableOpacity onPress={() => navigation.navigate('CreateAccount')} style={styles.signUpRow}>
            <Text style={styles.regularText}>New to Zipride? </Text>
            <Text style={styles.linkText}>Create account</Text>
          </TouchableOpacity>
          <View style={styles.footerLinks}>
            <Text style={styles.footerText}>Privacy Policy</Text>
            <Text style={styles.dot}> • </Text>
            <Text style={styles.footerText}>Terms of Service</Text>
          </View>
        </View>
        
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF', // Light purple background
  },
  keyboardView: {
    flex: 1,
  },
  topSection: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  logoContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#3B28CC',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 32,
    color: '#fff',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 24,
    lineHeight: 22,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
    height: 56,
  },
  inputIcon: {
    fontSize: 18,
    color: '#666',
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  primaryButton: {
    backgroundColor: '#3B28CC',
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  arrowIcon: {
    color: '#fff',
    fontSize: 20,
  },
  bottomSection: {
    marginTop: 40,
    alignItems: 'center',
  },
  signUpRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  regularText: {
    color: '#666',
    fontSize: 15,
  },
  linkText: {
    color: '#3B28CC',
    fontSize: 15,
    fontWeight: 'bold',
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    color: '#AAA',
    fontSize: 12,
    fontWeight: '600',
  },
  dot: {
    color: '#AAA',
    fontSize: 12,
    marginHorizontal: 8,
  },
});

export default LoginScreen;
