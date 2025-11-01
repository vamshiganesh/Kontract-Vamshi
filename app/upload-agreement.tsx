import { router } from 'expo-router';
import { ArrowLeft, FileText, Upload } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '@/constants/colors';

type Role = 'Owner' | 'Tenant';
type AgreementType = 'Lease' | 'Rental';

export default function UploadAgreementScreen() {
  const insets = useSafeAreaInsets();
  const [selectedRole, setSelectedRole] = useState<Role>('Owner');
  const [agreementType, setAgreementType] = useState<AgreementType>('Lease');
  const [fileName, setFileName] = useState<string>('');

  const handleFileSelect = () => {
    setFileName('rental_agreement.pdf');
  };

  const handleDigitize = () => {
    router.push({ pathname: '/contract-details', params: { id: 'new' } } as never);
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
        <Text style={styles.headerTitle}>Upload Agreement</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Your Role</Text>
          <View style={styles.toggleContainer}>
            <Pressable
              style={[
                styles.toggleOption,
                styles.toggleOptionLeft,
                selectedRole === 'Owner' && styles.toggleOptionActive,
              ]}
              onPress={() => setSelectedRole('Owner')}
            >
              <Text
                style={[
                  styles.toggleText,
                  selectedRole === 'Owner' && styles.toggleTextActive,
                ]}
              >
                Owner
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.toggleOption,
                styles.toggleOptionRight,
                selectedRole === 'Tenant' && styles.toggleOptionActive,
              ]}
              onPress={() => setSelectedRole('Tenant')}
            >
              <Text
                style={[
                  styles.toggleText,
                  selectedRole === 'Tenant' && styles.toggleTextActive,
                ]}
              >
                Tenant
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Agreement Type</Text>
          <View style={styles.toggleContainer}>
            <Pressable
              style={[
                styles.toggleOption,
                styles.toggleOptionLeft,
                agreementType === 'Lease' && styles.toggleOptionActive,
              ]}
              onPress={() => setAgreementType('Lease')}
            >
              <Text
                style={[
                  styles.toggleText,
                  agreementType === 'Lease' && styles.toggleTextActive,
                ]}
              >
                Lease
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.toggleOption,
                styles.toggleOptionRight,
                agreementType === 'Rental' && styles.toggleOptionActive,
              ]}
              onPress={() => setAgreementType('Rental')}
            >
              <Text
                style={[
                  styles.toggleText,
                  agreementType === 'Rental' && styles.toggleTextActive,
                ]}
              >
                Rental
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Your Contract</Text>
          <Text style={styles.sectionDescription}>
            Please upload a PDF file of your existing agreement. Our AI will
            digitize the key details for you.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.uploadBox,
              pressed && styles.uploadBoxPressed,
              fileName && styles.uploadBoxFilled,
            ]}
            onPress={handleFileSelect}
          >
            {fileName ? (
              <>
                <FileText size={48} color={colors.primary} strokeWidth={1.5} />
                <Text style={styles.fileNameText}>{fileName}</Text>
                <Text style={styles.uploadInstruction}>Tap to change file</Text>
              </>
            ) : (
              <>
                <Upload size={48} color={colors.textLight} strokeWidth={1.5} />
                <Text style={styles.uploadText}>Tap to select a PDF file</Text>
                <Text style={styles.uploadInstruction}>
                  Maximum file size: 10MB
                </Text>
              </>
            )}
          </Pressable>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              📋 Make sure your document includes all terms, digital signatures,
              and property details for accurate processing.
            </Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.digitizeButton,
            pressed && styles.buttonPressed,
            !fileName && styles.digitizeButtonDisabled,
          ]}
          onPress={handleDigitize}
          disabled={!fileName}
        >
          <Text
            style={[
              styles.digitizeButtonText,
              !fileName && styles.digitizeButtonTextDisabled,
            ]}
          >
            Digitize Document
          </Text>
        </Pressable>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: colors.dark,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
  },
  toggleOption: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  toggleOptionLeft: {
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  toggleOptionRight: {
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  toggleOptionActive: {
    backgroundColor: colors.dark,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
  },
  toggleTextActive: {
    color: colors.white,
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: colors.borderDashed,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  uploadBoxPressed: {
    opacity: 0.7,
  },
  uploadBoxFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
    marginTop: 16,
  },
  uploadInstruction: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  fileNameText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.dark,
    marginTop: 16,
  },
  infoBox: {
    backgroundColor: colors.background,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  digitizeButton: {
    backgroundColor: colors.dark,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  digitizeButtonDisabled: {
    backgroundColor: colors.border,
  },
  digitizeButtonText: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.white,
  },
  digitizeButtonTextDisabled: {
    color: colors.textLight,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
