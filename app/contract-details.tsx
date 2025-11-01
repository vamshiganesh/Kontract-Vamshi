import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '@/constants/colors';
import { mockAgreements } from '../constants/mockdata';

type Tab = 'details' | 'preview';

export default function ContractDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('details');
  
  const agreement = mockAgreements.find((a) => a.id === id) || mockAgreements[0];

  const [formData, setFormData] = useState({
    propertyAddress: agreement.propertyAddress,
    rentAmount: agreement.monthlyRent.toString(),
    securityDeposit: agreement.securityDeposit.toString(),
    leaseTerm: agreement.leaseTerm.toString(),
    leaseStartDate: agreement.leaseStartDate,
    leaseEndDate: agreement.leaseEndDate,
  });

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={colors.dark} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Agreement with {agreement.tenantName}</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'details' && styles.tabActive]}
          onPress={() => setActiveTab('details')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'details' && styles.tabTextActive,
            ]}
          >
            Editable Details
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'preview' && styles.tabActive]}
          onPress={() => setActiveTab('preview')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'preview' && styles.tabTextActive,
            ]}
          >
            Contract Preview
          </Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'details' ? (
          <>
            <Text style={styles.sectionHeader}>Agreement Terms</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Property Address</Text>
              <TextInput
                style={styles.input}
                value={formData.propertyAddress}
                onChangeText={(value) => updateField('propertyAddress', value)}
                placeholder="Enter property address"
                placeholderTextColor={colors.textLight}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Rent Amount</Text>
                <View style={styles.inputWrapper}>
                  <Text style={styles.currencySymbol}>$</Text>
                  <TextInput
                    style={[styles.input, styles.inputWithPrefix]}
                    value={formData.rentAmount}
                    onChangeText={(value) => updateField('rentAmount', value)}
                    placeholder="0.00"
                    placeholderTextColor={colors.textLight}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Security Deposit</Text>
                <View style={styles.inputWrapper}>
                  <Text style={styles.currencySymbol}>$</Text>
                  <TextInput
                    style={[styles.input, styles.inputWithPrefix]}
                    value={formData.securityDeposit}
                    onChangeText={(value) =>
                      updateField('securityDeposit', value)
                    }
                    placeholder="0.00"
                    placeholderTextColor={colors.textLight}
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Lease Term (months)</Text>
              <TextInput
                style={styles.input}
                value={formData.leaseTerm}
                onChangeText={(value) => updateField('leaseTerm', value)}
                placeholder="12"
                placeholderTextColor={colors.textLight}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Lease Start Date</Text>
                <TextInput
                  style={styles.input}
                  value={formData.leaseStartDate}
                  onChangeText={(value) => updateField('leaseStartDate', value)}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={colors.textLight}
                />
              </View>

              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Lease End Date</Text>
                <TextInput
                  style={styles.input}
                  value={formData.leaseEndDate}
                  onChangeText={(value) => updateField('leaseEndDate', value)}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.autoPayButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => router.push('/')}
            >
              <Text style={styles.autoPayButtonText}>Set Up Auto-Pay</Text>
            </Pressable>
          </>
        ) : (
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Contract Preview</Text>
            <View style={styles.previewBox}>
              <Text style={styles.previewText}>
                📄 Contract document preview would appear here with all the
                terms, clauses, and signatures displayed in a formatted view.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
  },
  placeholder: {
    width: 40,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.dark,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.dark,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.dark,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.dark,
    borderWidth: 2,
    borderColor: colors.border,
  },
  inputWrapper: {
    position: 'relative',
  },
  inputWithPrefix: {
    paddingLeft: 36,
  },
  currencySymbol: {
    position: 'absolute',
    left: 16,
    top: 14,
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
    zIndex: 1,
  },
  autoPayButton: {
    backgroundColor: colors.dark,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  autoPayButtonText: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.white,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  previewContainer: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 24,
  },
  previewBox: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 32,
    minHeight: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
