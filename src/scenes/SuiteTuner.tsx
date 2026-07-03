import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ClimateControl, LightingControl} from '../atelier/RoomControls';
import {
  ConfirmationModal,
  GlowCard,
  PremiumBackground,
  ScreenScroll,
  SectionHeader,
  SegmentedPicker,
  palette,
} from '../atelier/PremiumKit';
import type {StayMemory} from '../ledger/resortTypes';

export const SuiteTuner = ({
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
  const [mode, setMode] = useState<'Climate' | 'Lighting'>('Climate');
  const [confirmed, setConfirmed] = useState('');

  return (
    <PremiumBackground topInset={topInset}>
      <ScreenScroll bottomInset={bottomInset}>
        <SectionHeader eyebrow="Room Comfort" title="Suite controls" />
        <GlowCard style={styles.statusCard}>
          <View>
            <Text style={styles.statusLabel}>Current ambience</Text>
            <Text style={styles.statusTitle}>{memory.roomClimate.desiredTemperature}° · {memory.roomLighting.mode}</Text>
          </View>
          <Text style={styles.statusBadge}>{memory.roomLighting.power ? 'Live' : 'Off'}</Text>
        </GlowCard>
        <SegmentedPicker values={['Climate', 'Lighting']} value={mode} onChange={value => setMode(value as 'Climate' | 'Lighting')} />
        {mode === 'Climate' ? (
          <ClimateControl
            value={memory.roomClimate}
            onChange={roomClimate => updateMemory({roomClimate})}
            onApply={() => setConfirmed('Climate settings have been applied.')}
          />
        ) : (
          <LightingControl
            value={memory.roomLighting}
            onChange={roomLighting => updateMemory({roomLighting})}
            onApply={() => setConfirmed('Lighting settings have been applied.')}
          />
        )}
      </ScreenScroll>
      <ConfirmationModal
        visible={confirmed.length > 0}
        title="Suite Updated"
        message={confirmed}
        onClose={() => setConfirmed('')}
      />
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  statusLabel: {
    color: palette.muted,
    fontSize: 12,
    marginBottom: 5,
  },
  statusTitle: {
    color: palette.white,
    fontSize: 24,
    fontWeight: '900',
  },
  statusBadge: {
    color: palette.white,
    backgroundColor: 'rgba(62,210,123,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(62,210,123,0.34)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    overflow: 'hidden',
    fontWeight: '900',
  },
});
