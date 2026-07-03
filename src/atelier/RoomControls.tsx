import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import type {RoomClimate, RoomLighting} from '../ledger/resortTypes';
import {
  BrightnessSlider,
  GlowCard,
  PrimaryButton,
  RowSwitch,
  SegmentedPicker,
  TemperatureSelector,
  TimerPicker,
  palette,
} from './PremiumKit';

export const ClimateControl = ({
  value,
  onChange,
  onApply,
}: {
  value: RoomClimate;
  onChange: (value: RoomClimate) => void;
  onApply: () => void;
}) => (
  <GlowCard style={styles.controlCard}>
    <View style={styles.temperatureHeader}>
      <View>
        <Text style={styles.kicker}>Current temperature</Text>
        <Text style={styles.currentTemp}>{value.currentTemperature}°</Text>
      </View>
      <Text style={styles.softBadge}>{value.mode}</Text>
    </View>
    <TemperatureSelector
      value={value.desiredTemperature}
      onChange={desiredTemperature => onChange({...value, desiredTemperature})}
    />
    <View style={styles.controlGap}>
      <Text style={styles.controlLabel}>Mode</Text>
      <SegmentedPicker values={['Cool', 'Heat', 'Eco']} value={value.mode} onChange={mode => onChange({...value, mode})} />
    </View>
    <View style={styles.controlGap}>
      <Text style={styles.controlLabel}>Fan speed</Text>
      <SegmentedPicker values={['Auto', 'Low', 'High']} value={value.fanSpeed} onChange={fanSpeed => onChange({...value, fanSpeed})} />
    </View>
    <TimerPicker label="Turn On timer" value={value.turnOnTimer} onChange={turnOnTimer => onChange({...value, turnOnTimer})} />
    <TimerPicker label="Turn Off timer" value={value.turnOffTimer} onChange={turnOffTimer => onChange({...value, turnOffTimer})} />
    <PrimaryButton title="Apply Climate" onPress={onApply} />
  </GlowCard>
);

export const LightingControl = ({
  value,
  onChange,
  onApply,
}: {
  value: RoomLighting;
  onChange: (value: RoomLighting) => void;
  onApply: () => void;
}) => (
  <GlowCard style={styles.controlCard}>
    <RowSwitch
      title="Lighting Power"
      subtitle={value.power ? 'Room lights are ready' : 'Lights are currently off'}
      value={value.power}
      onValueChange={power => onChange({...value, power})}
    />
    <View style={styles.controlGap}>
      <Text style={styles.controlLabel}>Brightness</Text>
      <BrightnessSlider value={value.brightness} onChange={brightness => onChange({...value, brightness})} />
    </View>
    <View style={styles.controlGap}>
      <Text style={styles.controlLabel}>Lighting mode</Text>
      <SegmentedPicker
        values={['Evening', 'Focus', 'Relax']}
        value={value.mode}
        onChange={mode => onChange({...value, mode})}
      />
    </View>
    <TimerPicker label="Turn On timer" value={value.turnOnTimer} onChange={turnOnTimer => onChange({...value, turnOnTimer})} />
    <TimerPicker label="Turn Off timer" value={value.turnOffTimer} onChange={turnOffTimer => onChange({...value, turnOffTimer})} />
    <PrimaryButton title="Apply Lighting" onPress={onApply} />
  </GlowCard>
);

const styles = StyleSheet.create({
  controlCard: {
    gap: 18,
  },
  temperatureHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  kicker: {
    color: palette.muted,
    fontSize: 12,
    marginBottom: 4,
  },
  currentTemp: {
    color: palette.white,
    fontSize: 28,
    fontWeight: '900',
  },
  softBadge: {
    color: palette.white,
    backgroundColor: 'rgba(169,108,255,0.18)',
    borderColor: 'rgba(169,108,255,0.34)',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    overflow: 'hidden',
    fontWeight: '800',
  },
  controlGap: {
    gap: 10,
  },
  controlLabel: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
});
