import { router } from 'expo-router';
import { AlertCircle, Plus } from 'lucide-react-native';
import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../constants/colors';
import { mockAgreements, type Agreement } from '../constants/mockdata';

function AgreementCard({ agreement }: { agreement: Agreement }) {
  const statusColors = {
    PAID: colors.success,
    PENDING: colors.warning,
    OVERDUE: colors.error,
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.agreementCard,
        pressed && styles.cardPressed,
      ]}
      onPress={() => router.push(`/contract-details?id=${agreement.id}`)}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.propertyAddress}>{agreement.propertyAddress}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColors[agreement.status] + '20' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: statusColors[agreement.status] },
              ]}
            >
              {agreement.status}
            </Text>
          </View>
        </View>
        <Text style={styles.rentAmount}>
          ${agreement.monthlyRent.toLocaleString()}/Month
        </Text>
        <Text style={styles.nextPayment}>
          Next Payment: {new Date(agreement.nextPaymentDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
        </Text>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Active Agreements</Text>
          <Pressable
            style={({ pressed }) => [
              styles.reportButton,
              pressed && styles.reportButtonPressed,
            ]}
            onPress={() => router.push('/report-issue')}
          >
            <AlertCircle size={20} color={colors.error} strokeWidth={2.5} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={mockAgreements}
        renderItem={({ item }) => <AgreementCard agreement={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        onPress={() => router.push('/new-agreement')}
      >
        <Plus size={32} color={colors.white} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: colors.white,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportButtonPressed: {
    opacity: 0.7,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: colors.dark,
    letterSpacing: -0.5,
  },
  listContent: {
    padding: 24,
    paddingBottom: 100,
  },
  agreementCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardContent: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  propertyAddress: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
    flex: 1,
    marginRight: 12,
    lineHeight: 22,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  rentAmount: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 8,
  },
  nextPayment: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.dark,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabPressed: {
    transform: [{ scale: 0.95 }],
  },
});
