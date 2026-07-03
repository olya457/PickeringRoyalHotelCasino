import React, {useState} from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {arrivalSlides} from '../ledger/resortRecords';
import {PrimaryButton, palette, useCompactLayout} from '../atelier/PremiumKit';

export const ArrivalPrelude = ({onEnter}: {onEnter: () => void}) => {
  const [index, setIndex] = useState(0);
  const insets = useSafeAreaInsets();
  const compact = useCompactLayout();
  const slide = arrivalSlides[index];
  const last = index === arrivalSlides.length - 1;

  const goNext = () => {
    if (last) {
      onEnter();
      return;
    }

    setIndex(current => current + 1);
  };

  return (
    <ImageBackground source={slide.image} style={styles.root} resizeMode="cover">
      <View style={styles.scrim} />
      <View style={[styles.content, {paddingTop: insets.top + 18, paddingBottom: insets.bottom + 26}]}>
        <View style={styles.topBar}>
          <Text style={styles.brand}>Pickering Royal</Text>
          {!last ? <Pressable onPress={onEnter}><Text style={styles.skip}>Skip</Text></Pressable> : null}
        </View>
        <View style={styles.copyArea}>
          <Text style={[styles.title, compact && styles.titleCompact]}>{slide.title}</Text>
          <Text style={[styles.subtitle, compact && styles.subtitleCompact]}>{slide.subtitle}</Text>
        </View>
        <View style={styles.bottomArea}>
          <View style={styles.indicatorRow}>
            {arrivalSlides.map((item, itemIndex) => (
              <View key={item.id} style={[styles.indicator, index === itemIndex && styles.indicatorActive]} />
            ))}
          </View>
          <PrimaryButton title={last ? 'Enter App' : 'Next'} onPress={goNext} />
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.night,
  },
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.44)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
  skip: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  copyArea: {
    gap: 16,
    marginTop: 'auto',
    marginBottom: 28,
  },
  title: {
    color: palette.white,
    fontSize: 38,
    lineHeight: 45,
    fontWeight: '900',
    textShadowColor: 'rgba(255,78,114,0.38)',
    textShadowRadius: 14,
  },
  titleCompact: {
    fontSize: 31,
    lineHeight: 38,
  },
  subtitle: {
    color: palette.text,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    maxWidth: 340,
  },
  subtitleCompact: {
    fontSize: 14,
    lineHeight: 21,
  },
  bottomArea: {
    gap: 14,
  },
  indicatorRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 9,
    marginBottom: 4,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  indicatorActive: {
    width: 26,
    backgroundColor: palette.coral,
  },
});
