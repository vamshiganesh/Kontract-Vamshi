import { router } from 'expo-router';
import { ArrowLeft, Camera, Lightbulb, X } from 'lucide-react-native';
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
import { mockAgreements, type Agreement } from '../constants/mockdata';

interface MediaItem {
  id: string;
  uri: string;
  timestamp: string;
}

function PropertyCard({
  property,
  isSelected,
  onSelect,
}: {
  property: Agreement;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Pressable
      style={[
        styles.propertyCard,
        isSelected && styles.propertyCardSelected,
      ]}
      onPress={onSelect}
    >
      <View style={styles.propertyCardContent}>
        <Text style={styles.propertyCardAddress} numberOfLines={2}>
          {property.propertyAddress}
        </Text>
        <Text style={styles.propertyCardRent}>
          ${property.monthlyRent.toLocaleString()}/mo
        </Text>
      </View>
      {isSelected && (
        <View style={styles.selectedBadge}>
          <Text style={styles.selectedBadgeText}>Selected</Text>
        </View>
      )}
    </Pressable>
  );
}

function MediaPreview({
  media,
  onRemove,
}: {
  media: MediaItem;
  onRemove: () => void;
}) {
  return (
    <View style={styles.mediaItem}>
      <View style={styles.mediaImageContainer}>
        <View style={styles.mediaPlaceholder}>
          <Camera size={32} color={colors.textLight} />
        </View>
        <Text style={styles.mediaTimestamp}>{media.timestamp}</Text>
      </View>
      <Pressable style={styles.removeButton} onPress={onRemove}>
        <X size={16} color={colors.white} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

export default function ReportIssueScreen() {
  const insets = useSafeAreaInsets();
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    mockAgreements[0].id
  );
  const [description, setDescription] = useState<string>('');
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    { id: '1', uri: '', timestamp: '10:30 AM' },
    { id: '2', uri: '', timestamp: '10:32 AM' },
  ]);

  const addMedia = () => {
    const newMedia: MediaItem = {
      id: Date.now().toString(),
      uri: '',
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setMediaItems([...mediaItems, newMedia]);
  };

  const removeMedia = (id: string) => {
    setMediaItems(mediaItems.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.dark} />
        </Pressable>
        <Text style={styles.headerTitle}>Report an Issue</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Which property is this issue related to?
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.propertyList}
          >
            {mockAgreements.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isSelected={selectedPropertyId === property.id}
                onSelect={() => setSelectedPropertyId(property.id)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Please provide a detailed description of the problem.
          </Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="e.g., The kitchen sink has been leaking since this morning..."
            placeholderTextColor={colors.textLight}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload photos or videos of the issue.</Text>
          <View style={styles.mediaGrid}>
            {mediaItems.map((item) => (
              <MediaPreview
                key={item.id}
                media={item}
                onRemove={() => removeMedia(item.id)}
              />
            ))}
            <Pressable
              style={({ pressed }) => [
                styles.addMediaButton,
                pressed && styles.addMediaButtonPressed,
              ]}
              onPress={addMedia}
            >
              <Camera size={32} color={colors.textSecondary} strokeWidth={2} />
              <Text style={styles.addMediaText}>Add Photo/Video</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.aiSection}>
          <View style={styles.aiHeader}>
            <Lightbulb size={24} color={colors.primary} fill={colors.primary} />
            <Text style={styles.aiTitle}>AI Suggested Resolution</Text>
          </View>

          <View style={styles.aiCard}>
            <Text style={styles.aiClause}>Per Clause 7.B of your contract:</Text>
            <Text style={styles.aiQuote}>
              &ldquo;The Landlord is responsible for repairs to plumbing and fixtures
              not caused by tenant negligence. The tenant must report such
              issues within 24 hours of discovery.&rdquo;
            </Text>
            <View style={styles.dividerSmall} />
            <Text style={styles.aiResolution}>
              Based on the provided evidence, the leaking sink falls under the
              landlord&apos;s responsibility as per your agreement. The landlord has
              been notified and is required to arrange for repairs within 48
              hours.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Submit Issue</Text>
        </Pressable>
      </View>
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
    backgroundColor: colors.white,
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
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 16,
  },
  propertyList: {
    gap: 12,
    paddingRight: 24,
  },
  propertyCard: {
    width: 200,
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  propertyCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '15',
  },
  propertyCardContent: {
    marginBottom: 8,
  },
  propertyCardAddress: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.dark,
    marginBottom: 8,
  },
  propertyCardRent: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: colors.dark,
  },
  selectedBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  selectedBadgeText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: colors.dark,
  },
  textArea: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.dark,
    borderWidth: 2,
    borderColor: colors.border,
    minHeight: 140,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  mediaItem: {
    width: 160,
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  mediaImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaTimestamp: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: colors.overlay,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: '600' as const,
    color: colors.white,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMediaButton: {
    width: 160,
    height: 160,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.borderDashed,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMediaButtonPressed: {
    opacity: 0.7,
  },
  addMediaText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.textSecondary,
    marginTop: 8,
  },
  aiSection: {
    padding: 24,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.dark,
  },
  aiCard: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  aiClause: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: colors.dark,
    marginBottom: 8,
  },
  aiQuote: {
    fontSize: 14,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.border,
  },
  dividerSmall: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  aiResolution: {
    fontSize: 14,
    color: colors.dark,
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  submitButton: {
    backgroundColor: colors.dark,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.white,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
