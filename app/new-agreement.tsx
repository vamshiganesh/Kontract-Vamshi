import { router } from 'expo-router';
import { ArrowLeft, FileText, UserPlus } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '@/constants/colors';

export default function NewAgreementScreen() {
  const insets = useSafeAreaInsets();
  const [roomCode, setRoomCode] = useState<string>('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={colors.dark} />
        </Pressable>
        <Text style={styles.headerTitle}>New Agreement</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={({ pressed }) => [
            styles.optionCard,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.push('/upload-agreement' as never)}
        >
          <View style={styles.iconContainer}>
            <FileText size={32} color={colors.primary} strokeWidth={2} />
          </View>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Create New Agreement</Text>
            <Text style={styles.optionDescription}>
              Start a new blockchain-backed contract as a landlord. Upload your
              lease document and set payment terms.
            </Text>
          </View>
        </Pressable>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.joinCard}>
          <View style={styles.iconContainer}>
            <UserPlus size={32} color={colors.primary} strokeWidth={2} />
          </View>
          <View style={styles.joinContent}>
            <Text style={styles.optionTitle}>Join Existing Agreement</Text>
            <Text style={styles.optionDescription}>
              Enter the unique room code provided by your landlord to join an
              existing contract.
            </Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. A91 2C3 04E"
              placeholderTextColor={colors.textLight}
              value={roomCode}
              onChangeText={setRoomCode}
              autoCapitalize="characters"
              autoCorrect={false}
            />

            <Pressable
              style={({ pressed }) => [
                styles.joinButton,
                pressed && styles.buttonPressed,
                !roomCode && styles.joinButtonDisabled,
              ]}
              onPress={() => {
                if (roomCode) {
                  router.push({ pathname: '/contract-details', params: { id: '1' } } as never);
                }
              }}
              disabled={!roomCode}
            >
              <Text
                style={[
                  styles.joinButtonText,
                  !roomCode && styles.joinButtonTextDisabled,
                ]}
              >
                Join
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  optionCard: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    gap: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  cardPressed: {
    opacity: 0.8,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.textLight,
  },
  joinCard: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    gap: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  joinContent: {
    flex: 1,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.dark,
    borderWidth: 2,
    borderColor: colors.border,
    marginTop: 16,
  },
  joinButton: {
    backgroundColor: colors.dark,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  joinButtonDisabled: {
    backgroundColor: colors.border,
  },
  joinButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.white,
  },
  joinButtonTextDisabled: {
    color: colors.textLight,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
