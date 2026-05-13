import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CreateAccountScreen = ({ navigation }: any) => {
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isEmailOtpSent, setIsEmailOtpSent] = useState(false);
  const [isPhoneOtpSent, setIsPhoneOtpSent] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Zipride</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Top Text Section */}
          <View style={styles.topSection}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Experience the future of premium urban mobility. Please provide your details for verification.
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.inputLabel}>FULL NAME (AS PER ID)</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#999"
              />
            </View>

            <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
            <View style={styles.rowContainer}>
              <View style={[styles.inputContainer, { flex: 1, marginBottom: 0, marginRight: email.length > 0 && !isEmailOtpSent ? 12 : 0 }]}>
                <Text style={styles.inputIcon}>✉️</Text>
                <TextInput
                  style={styles.input}
                  placeholder="name@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              {email.length > 0 && !isEmailOtpSent && (
                <TouchableOpacity 
                  style={styles.verifyButton}
                  onPress={() => setIsEmailOtpSent(true)}
                >
                  <Text style={styles.verifyButtonText}>Verify</Text>
                </TouchableOpacity>
              )}
            </View>

            {isEmailOtpSent && (
              <View style={styles.otpSection}>
                <Text style={styles.inputLabel}>ENTER EMAIL OTP</Text>
                <View style={styles.otpContainer}>
                  {[1, 2, 3, 4].map((i) => (
                    <TextInput
                      key={`email-otp-${i}`}
                      style={styles.otpBox}
                      maxLength={1}
                      keyboardType="number-pad"
                      textAlign="center"
                    />
                  ))}
                </View>
              </View>
            )}

            <Text style={styles.inputLabel}>PHONE NUMBER</Text>
            <View style={styles.rowContainer}>
              <View style={[styles.inputContainer, { flex: 1, marginBottom: 0, marginRight: phone.length > 0 && !isPhoneOtpSent ? 12 : 0 }]}>
                <Text style={styles.inputIcon}>📱</Text>
                <Text style={styles.countryCode}>+91</Text>
                <TextInput
                  style={styles.input}
                  placeholder="(555) 000-0000"
                  keyboardType="phone-pad"
                  placeholderTextColor="#999"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
              {phone.length > 0 && !isPhoneOtpSent && (
                <TouchableOpacity 
                  style={styles.verifyButton}
                  onPress={() => setIsPhoneOtpSent(true)}
                >
                  <Text style={styles.verifyButtonText}>Verify</Text>
                </TouchableOpacity>
              )}
            </View>

            {isPhoneOtpSent && (
              <View style={styles.otpSection}>
                <Text style={styles.inputLabel}>ENTER PHONE OTP</Text>
                <View style={styles.otpContainer}>
                  {[1, 2, 3, 4].map((i) => (
                    <TextInput
                      key={`phone-otp-${i}`}
                      style={styles.otpBox}
                      maxLength={1}
                      keyboardType="number-pad"
                      textAlign="center"
                    />
                  ))}
                </View>
              </View>
            )}

            {/* Checkbox Section */}
            <TouchableOpacity 
              style={styles.checkboxContainer} 
              activeOpacity={0.7}
              onPress={() => setIsChecked(!isChecked)}
            >
              <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
                {isChecked && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.linkText}>Terms of Service</Text> and <Text style={styles.linkText}>Privacy Policy</Text>.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => navigation.replace('MainTabs')}
            >
              <Text style={styles.primaryButtonText}>Complete Registration →</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Links */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.loginRow}>
            <Text style={styles.regularText}>Already have an account? </Text>
            <Text style={styles.loginLinkText}>Log In</Text>
          </TouchableOpacity>
        </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#3B28CC',
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  topSection: {
    alignItems: 'center',
    marginVertical: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9FB',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    height: 56,
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  countryCode: {
    fontSize: 16,
    color: '#333',
    marginRight: 8,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  verifyButton: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  otpSection: {
    backgroundColor: '#F5F3FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    marginTop: -8,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  otpBox: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  helperText: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
    marginTop: -12,
    marginBottom: 24,
    marginLeft: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: '#EBEBF0',
    marginRight: 12,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#3B28CC',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  linkText: {
    color: '#3B28CC',
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#3B28CC',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  regularText: {
    color: '#666',
    fontSize: 16,
  },
  loginLinkText: {
    color: '#3B28CC',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CreateAccountScreen;
