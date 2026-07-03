import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {conciergeItems} from '../ledger/resortRecords';
import type {ConciergeItem, StayMemory} from '../ledger/resortTypes';
import {
  ConciergeRequestCard,
  ConfirmationModal,
  GlowCard,
  PremiumBackground,
  ScreenScroll,
  SectionHeader,
  palette,
} from '../atelier/PremiumKit';

export const CareAtelier = ({
  topInset,
  bottomInset,
  memory,
  updateMemory,
}: {
  topInset: number;
  bottomInset: number;
  memory: StayMemory;
  updateMemory: (value: Partial<StayMemory> | ((current: StayMemory) => StayMemory)) => void;
}) => {
  const [confirmed, setConfirmed] = useState(false);

  const orderService = (item: ConciergeItem) => {
    updateMemory(current => ({
      ...current,
      conciergeRequests: [
        {
          id: `${item.id}-${Date.now()}`,
          serviceId: item.id,
          title: item.title,
          createdAt: new Date().toISOString(),
        },
        ...current.conciergeRequests,
      ],
    }));
    setConfirmed(true);
  };

  return (
    <PremiumBackground topInset={topInset}>
      <ScreenScroll bottomInset={bottomInset}>
        <SectionHeader eyebrow="Concierge" title="Room essentials" />
        <GlowCard style={styles.summary}>
          <Text style={styles.summaryValue}>{memory.conciergeRequests.length}</Text>
          <View style={styles.summaryCopy}>
            <Text style={styles.summaryTitle}>Saved requests</Text>
            <Text style={styles.summaryText}>Every order remains stored locally for this guest device.</Text>
          </View>
        </GlowCard>
        <View style={styles.list}>
          {conciergeItems.map(item => (
            <ConciergeRequestCard key={item.id} item={item} onOrder={orderService} />
          ))}
        </View>
      </ScreenScroll>
      <ConfirmationModal
        visible={confirmed}
        title="Request Sent"
        message="Your request has been successfully sent."
        onClose={() => setConfirmed(false)}
      />
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  summaryValue: {
    color: palette.gold,
    fontSize: 46,
    fontWeight: '900',
    width: 70,
    textAlign: 'center',
  },
  summaryCopy: {
    flex: 1,
    gap: 5,
  },
  summaryTitle: {
    color: palette.white,
    fontSize: 18,
    fontWeight: '900',
  },
  summaryText: {
    color: palette.text,
    fontSize: 13,
    lineHeight: 19,
  },
  list: {
    gap: 14,
  },
});
