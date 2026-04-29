import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WalletScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Purple Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
          <Text style={styles.balanceAmount}>$1,248.50</Text>
          
          <View style={styles.cardActions}>
            <TouchableOpacity style={styles.addFundsBtn}>
              <Text style={styles.addFundsIcon}>⊕</Text>
              <Text style={styles.addFundsText}>Add Funds</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sendBtn}>
              <Text style={styles.sendIcon}>▻</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Linked Methods */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Linked Methods</Text>
          <TouchableOpacity>
            <Text style={styles.manageText}>MANAGE {'>'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.methodCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#F0F0FF' }]}>
            <Text style={styles.bankIcon}>🏦</Text>
          </View>
          <View style={styles.methodDetails}>
            <Text style={styles.methodName}>Chase Platinum</Text>
            <Text style={styles.methodSub}>•••• 8829</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.methodCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#F0E5FF' }]}>
            <Text style={styles.upiIcon}>⎊</Text>
          </View>
          <View style={styles.methodDetails}>
            <Text style={styles.methodName}>UPI Wallet</Text>
            <Text style={styles.methodSub}>zipride@okaxis</Text>
          </View>
        </TouchableOpacity>

        {/* Recent Activity */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.filterIcon}>≑</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.activityContainer}>
          <ActivityItem 
            icon="🚘" 
            title="Downtown Express" 
            date="Oct 24 • ID: #ZR-9921" 
            amount="-$42.20" 
            amountColor="#D32F2F" 
          />
          <ActivityItem 
            icon="⊕" 
            title="Wallet Top-up" 
            date="Oct 22 • Bank Transfer" 
            amount="+$500.00" 
            amountColor="#3B28CC" 
          />
          <ActivityItem 
            icon="🚘" 
            title="Airport Premium" 
            date="Oct 21 • ID: #ZR-8840" 
            amount="-$68.50" 
            amountColor="#D32F2F" 
          />
          <ActivityItem 
            icon="🚘" 
            title="Evening Commute" 
            date="Oct 20 • ID: #ZR-7712" 
            amount="-$18.90" 
            amountColor="#D32F2F" 
          />
          
          <TouchableOpacity style={styles.viewAllBtn}>
            <Text style={styles.viewAllText}>VIEW ALL TRANSACTIONS</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const ActivityItem = ({ icon, title, date, amount, amountColor }: any) => (
  <View style={styles.activityItem}>
    <View style={styles.activityIconContainer}>
      <Text style={styles.activityIcon}>{icon}</Text>
    </View>
    <View style={styles.activityDetails}>
      <Text style={styles.activityTitle}>{title}</Text>
      <Text style={styles.activityDate}>{date}</Text>
    </View>
    <Text style={[styles.activityAmount, { color: amountColor }]}>{amount}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFBFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FCFBFF',
  },
  headerButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#3B28CC',
  },
  menuIcon: {
    fontSize: 24,
    color: '#666',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  balanceCard: {
    backgroundColor: '#4F26E9',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#4F26E9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  balanceLabel: {
    color: '#D0C4FF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 12,
  },
  addFundsBtn: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
  },
  addFundsIcon: {
    color: '#4F26E9',
    fontSize: 18,
    marginRight: 6,
    fontWeight: 'bold',
  },
  addFundsText: {
    color: '#4F26E9',
    fontSize: 16,
    fontWeight: '600',
  },
  sendBtn: {
    backgroundColor: '#6C48F2',
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  sendIcon: {
    color: '#fff',
    fontSize: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
  },
  manageText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B28CC',
    letterSpacing: 0.5,
  },
  filterIcon: {
    fontSize: 20,
    color: '#666',
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  bankIcon: {
    fontSize: 24,
    color: '#3B28CC',
  },
  upiIcon: {
    fontSize: 24,
    color: '#8B4513',
  },
  methodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111',
    marginBottom: 4,
  },
  methodSub: {
    fontSize: 14,
    color: '#666',
  },
  activityContainer: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  activityIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityIcon: {
    fontSize: 20,
  },
  activityDetails: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#111',
    marginBottom: 4,
  },
  activityDate: {
    fontSize: 12,
    color: '#888',
  },
  activityAmount: {
    fontSize: 15,
    fontWeight: '500',
  },
  viewAllBtn: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4F26E9',
    letterSpacing: 1,
  },
});

export default WalletScreen;
