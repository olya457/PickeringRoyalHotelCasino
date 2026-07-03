import React from 'react';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {ResortTab} from '../ledger/resortTypes';
import {palette} from '../atelier/PremiumKit';

const tabItems: {key: ResortTab; label: string; icon: string}[] = [
  {key: 'hearth', label: 'Home', icon: '🏨'},
  {key: 'butler', label: 'Concierge', icon: '🛎️'},
  {key: 'calendar', label: 'Events', icon: '✨'},
  {key: 'comfort', label: 'Room', icon: '💡'},
  {key: 'journey', label: 'Transport', icon: '🚕'},
];

export const floatingPanelGap = Platform.OS === 'android' ? 30 : 20;
export const floatingPanelHeight = 76;

export const BottomNavigation = ({
  activeTab,
  onChange,
}: {
  activeTab: ResortTab;
  onChange: (tab: ResortTab) => void;
}) => {
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom + floatingPanelGap;

  return (
    <View pointerEvents="box-none" style={[styles.wrap, {bottom}]}>
      <View style={styles.panel}>
        {tabItems.map(item => {
          const active = activeTab === item.key;

          return (
            <Pressable
              key={item.key}
              onPress={() => onChange(item.key)}
              style={({pressed}) => [styles.tab, pressed && styles.pressed]}>
              <View style={[styles.iconHalo, active && styles.iconHaloActive]}>
                <Text style={styles.iconText}>{item.icon}</Text>
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]} numberOfLines={1}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: floatingPanelHeight,
  },
  panel: {
    flex: 1,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(17,20,27,0.94)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 7,
    shadowColor: palette.coral,
    shadowOpacity: 0.24,
    shadowRadius: 22,
    shadowOffset: {width: 0, height: 12},
    elevation: 14,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  pressed: {
    opacity: 0.7,
  },
  iconHalo: {
    width: 40,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconHaloActive: {
    backgroundColor: 'rgba(255,78,114,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,78,114,0.44)',
  },
  iconText: {
    fontSize: 20,
  },
  tabLabel: {
    color: palette.muted,
    fontSize: 10,
    fontWeight: '800',
  },
  tabLabelActive: {
    color: palette.coral,
  },
});
