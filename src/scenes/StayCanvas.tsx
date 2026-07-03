import React, {useState} from 'react';
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import {royalImagery} from '../ledger/royalImagery';
import {resortEvents} from '../ledger/resortRecords';
import type {ResortEvent, StayMemory} from '../ledger/resortTypes';
import {
  ConfirmationModal,
  EventCard,
  PremiumBackground,
  QuickActionButton,
  ReservationCard,
  ScreenScroll,
  SectionHeader,
  palette,
} from '../atelier/PremiumKit';

export const StayCanvas = ({
  topInset,
  bottomInset,
  memory,
  updateMemory,
  onOpenEvent,
}: {
  topInset: number;
  bottomInset: number;
  memory: StayMemory;
  updateMemory: (value: Partial<StayMemory> | ((current: StayMemory) => StayMemory)) => void;
  onOpenEvent: (event: ResortEvent) => void;
}) => {
  const [modalMessage, setModalMessage] = useState('');
  const featured = resortEvents.find(event => event.id === memory.featuredEventId) ?? resortEvents[0];

  const sendAccessRequest = () => {
    updateMemory({roomAccessRequest: true});
    setModalMessage('A room access assistant has been notified.');
  };

  const sendEmergencyRequest = () => {
    updateMemory({emergencyConciergeRequest: true});
    setModalMessage('Emergency concierge has been alerted.');
  };

  return (
    <PremiumBackground topInset={topInset}>
      <ScreenScroll bottomInset={bottomInset}>
        <ImageBackground source={royalImagery.atriumFirstLight} resizeMode="cover" style={styles.hero}>
          <View style={styles.heroShade} />
          <View style={styles.heroCopy}>
            <Text style={styles.kicker}>Good evening</Text>
            <Text style={styles.heroTitle}>Welcome back to your stay</Text>
            <Text style={styles.heroText}>Your suite, services, resort events, and transfers are ready when you are.</Text>
          </View>
        </ImageBackground>

        <ReservationCard />

        <SectionHeader eyebrow="Quick Actions" title="Stay support" />
        <View style={styles.actionsGrid}>
          <QuickActionButton
            icon="🌙"
            title="Do Not Disturb"
            subtitle={memory.doNotDisturb ? 'Suite privacy is active' : 'Tap to pause room visits'}
            active={memory.doNotDisturb}
            onPress={() => updateMemory({doNotDisturb: !memory.doNotDisturb})}
          />
          <QuickActionButton
            icon="🔑"
            title="Can't Access Room"
            subtitle={memory.roomAccessRequest ? 'Request already sent' : 'Ask the desk for help'}
            active={memory.roomAccessRequest}
            onPress={sendAccessRequest}
          />
          <QuickActionButton
            icon="🚨"
            title="Emergency Concierge"
            subtitle={memory.emergencyConciergeRequest ? 'Concierge alerted' : 'Send urgent assistance'}
            active={memory.emergencyConciergeRequest}
            onPress={sendEmergencyRequest}
          />
        </View>

        <SectionHeader eyebrow="Today" title="Featured event" />
        <EventCard event={featured} featured onMore={onOpenEvent} />
      </ScreenScroll>
      <ConfirmationModal
        visible={modalMessage.length > 0}
        title="Request Sent"
        message={modalMessage}
        onClose={() => setModalMessage('')}
      />
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  hero: {
    minHeight: 238,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: palette.ink,
    justifyContent: 'flex-end',
  },
  heroShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  heroCopy: {
    padding: 20,
    gap: 8,
  },
  kicker: {
    color: palette.gold,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.white,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  heroText: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 310,
  },
  actionsGrid: {
    gap: 12,
  },
});
