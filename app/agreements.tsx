import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface Agreement {
  id: string;
  title: string;
  status: 'Active' | 'Pending';
  date: string;
}

// Temporary mock data - replace with actual data from your API
const mockAgreements: Agreement[] = [
  {
    id: '1',
    title: 'Apartment Lease Agreement',
    status: 'Active',
    date: '2025-10-15',
  },
  {
    id: '2',
    title: 'Commercial Space Lease',
    status: 'Pending',
    date: '2025-10-20',
  },
];

export default function AgreementsScreen() {
  const router = useRouter();

  const Header = () => (
    <View style={styles.agreementsHeader}>
      <Text style={styles.agreementsTitle}>Agreements</Text>
      <TouchableOpacity onPress={() => router.push('/profile')}>
        <Ionicons name="person-circle-outline" size={28} color="#000" />
      </TouchableOpacity>
    </View>
  );

  const renderAgreement = ({ item }: { item: Agreement }) => (
    <TouchableOpacity 
      style={styles.agreementCard}
      onPress={() => router.push({
        pathname: '/contract-details' as never,
        params: { id: item.id }
      })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.agreementTitle}>{item.title}</Text>
        <Text style={[styles.status, { color: item.status === 'Active' ? '#4CAF50' : '#FFA000' }]}>
          {item.status}
        </Text>
      </View>
      <Text style={styles.date}>Created: {item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header />
      <FlatList
        data={mockAgreements}
        renderItem={renderAgreement}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContainer: {
    padding: 16,
    gap: 12,
  },
  agreementCard: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  agreementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  status: {
    fontSize: 14,
    fontWeight: '500',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  agreementsHeader: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  agreementsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
});