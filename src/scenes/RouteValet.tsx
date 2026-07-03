import React, {useMemo, useState} from 'react';
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import {royalImagery} from '../ledger/royalImagery';
import {shuttleDays, taxiTiers} from '../ledger/resortRecords';
import type {StayMemory, TaxiTier} from '../ledger/resortTypes';
import {
  AirportShuttleCard,
  ConfirmationModal,
  GlowCard,
  PremiumBackground,
  PrimaryButton,
  ScreenScroll,
  SectionHeader,
  SegmentedPicker,
  TaxiCard,
  palette,
} from '../atelier/PremiumKit';

export const RouteValet = ({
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
  const [transportTab, setTransportTab] = useState<'Taxi' | 'Airport Shuttle'>('Taxi');
  const [selectedTaxi, setSelectedTaxi] = useState(taxiTiers[0].id);
  const [rideMode, setRideMode] = useState<'Book Now' | 'Schedule'>('Book Now');
  const [scheduleDay, setScheduleDay] = useState('Today');
  const [scheduleTime, setScheduleTime] = useState('6:30 PM');
  const [confirmed, setConfirmed] = useState(false);
  const activeTaxi = useMemo(() => taxiTiers.find(item => item.id === selectedTaxi) ?? taxiTiers[0], [selectedTaxi]);

  const rememberTaxi = (taxi: TaxiTier) => {
    setSelectedTaxi(taxi.id);
    updateMemory(current => ({
      ...current,
      taxiSelections: current.taxiSelections.includes(taxi.id)
        ? current.taxiSelections
        : [taxi.id, ...current.taxiSelections],
    }));
  };

  const bookTaxi = (taxi: TaxiTier) => {
    const booking = {
      id: `${taxi.id}-${Date.now()}`,
      taxiId: taxi.id,
      title: taxi.title,
      mode: rideMode,
      scheduledAt: rideMode === 'Schedule' ? `${scheduleDay}, ${scheduleTime}` : undefined,
      createdAt: new Date().toISOString(),
    };

    updateMemory(current => ({
      ...current,
      taxiSelections: current.taxiSelections.includes(taxi.id)
        ? current.taxiSelections
        : [taxi.id, ...current.taxiSelections],
      taxiBookings: [booking, ...current.taxiBookings],
      scheduledTaxi: rideMode === 'Schedule' ? booking : current.scheduledTaxi,
    }));
    setConfirmed(true);
  };

  const toggleFavorite = (id: string) => {
    updateMemory(current => ({
      ...current,
      airportShuttleFavorites: current.airportShuttleFavorites.includes(id)
        ? current.airportShuttleFavorites.filter(item => item !== id)
        : [id, ...current.airportShuttleFavorites],
    }));
  };

  return (
    <PremiumBackground topInset={topInset}>
      <ScreenScroll bottomInset={bottomInset}>
        <SectionHeader eyebrow="Transport" title="Arrivals and transfers" />
        <ImageBackground source={royalImagery.suiteStarlitComfort} resizeMode="cover" style={styles.routeHero}>
          <View style={styles.routeShade} />
          <View style={styles.routeCopy}>
            <Text style={styles.routeTitle}>Premium rides, calm timing</Text>
            <Text style={styles.routeText}>Arrange a taxi or review airport shuttle departures from your guest companion.</Text>
          </View>
        </ImageBackground>
        <SegmentedPicker
          values={['Taxi', 'Airport Shuttle']}
          value={transportTab}
          onChange={value => setTransportTab(value as 'Taxi' | 'Airport Shuttle')}
        />

        {transportTab === 'Taxi' ? (
          <View style={styles.stack}>
            <GlowCard style={styles.bookingCard}>
              <Text style={styles.cardTitle}>Ride options</Text>
              <SegmentedPicker values={['Book Now', 'Schedule']} value={rideMode} onChange={value => setRideMode(value as 'Book Now' | 'Schedule')} />
              {rideMode === 'Schedule' ? (
                <View style={styles.stack}>
                  <Text style={styles.label}>Choose date</Text>
                  <SegmentedPicker values={['Today', 'Tomorrow', 'Day After']} value={scheduleDay} onChange={setScheduleDay} />
                  <Text style={styles.label}>Choose time</Text>
                  <SegmentedPicker values={['8:00 AM', '12:30 PM', '6:30 PM']} value={scheduleTime} onChange={setScheduleTime} />
                </View>
              ) : null}
              <PrimaryButton title={`Book ${activeTaxi.title}`} onPress={() => bookTaxi(activeTaxi)} />
            </GlowCard>
            {taxiTiers.map(taxi => (
              <TaxiCard
                key={taxi.id}
                taxi={taxi}
                selected={selectedTaxi === taxi.id}
                onSelect={() => rememberTaxi(taxi)}
                onBook={() => {
                  rememberTaxi(taxi);
                  bookTaxi(taxi);
                }}
              />
            ))}
          </View>
        ) : (
          <View style={styles.stack}>
            {shuttleDays.map(day => (
              <View key={day.id} style={styles.stack}>
                <Text style={styles.dayTitle}>{day.label}</Text>
                {day.departures.map(departure => (
                  <AirportShuttleCard
                    key={departure.id}
                    departure={departure}
                    favorite={memory.airportShuttleFavorites.includes(departure.id)}
                    onToggle={() => toggleFavorite(departure.id)}
                  />
                ))}
              </View>
            ))}
          </View>
        )}
      </ScreenScroll>
      <ConfirmationModal
        visible={confirmed}
        title="Taxi Booked"
        message="Your taxi has been booked."
        onClose={() => setConfirmed(false)}
      />
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  routeHero: {
    minHeight: 208,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: palette.ink,
    justifyContent: 'flex-end',
  },
  routeShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  routeCopy: {
    padding: 18,
    gap: 8,
  },
  routeTitle: {
    color: palette.white,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
  },
  routeText: {
    color: palette.text,
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 310,
  },
  stack: {
    gap: 14,
  },
  bookingCard: {
    gap: 14,
  },
  cardTitle: {
    color: palette.white,
    fontSize: 20,
    fontWeight: '900',
  },
  label: {
    color: palette.white,
    fontSize: 14,
    fontWeight: '900',
  },
  dayTitle: {
    color: palette.white,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 4,
  },
});
