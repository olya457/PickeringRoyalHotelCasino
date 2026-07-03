import React, {useEffect, useRef} from 'react';
import {Animated, Image, ImageBackground, StyleSheet, Text, View} from 'react-native';
import {royalImagery} from '../ledger/royalImagery';
import {palette, useCompactLayout} from '../atelier/PremiumKit';

export const VelvetGate = () => {
  const pulse = useRef(new Animated.Value(0)).current;
  const compact = useCompactLayout();

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {toValue: 1, duration: 1300, useNativeDriver: true}),
        Animated.timing(pulse, {toValue: 0, duration: 1300, useNativeDriver: true}),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.045],
  });

  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.74],
  });

  return (
    <ImageBackground source={royalImagery.arrivalBackdrop} style={styles.root} resizeMode="cover">
      <View style={styles.scrim} />
      <View style={styles.center}>
        <Animated.View style={[styles.glow, {opacity: glowOpacity, transform: [{scale}]}]} />
        <Animated.View style={[styles.logoWrap, {transform: [{scale}]}]}>
          <Image source={royalImagery.constellationSeal} style={styles.logo} resizeMode="cover" />
        </Animated.View>
        <Text style={[styles.title, compact && styles.titleCompact]}>Pickering Royal{'\n'}Hotel Casino</Text>
        <Text style={styles.subtitle}>Resort Services & Events</Text>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotPurple]} />
          <View style={[styles.dot, styles.dotCoral]} />
          <View style={[styles.dot, styles.dotGold]} />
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
    backgroundColor: 'rgba(0,0,0,0.24)',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingBottom: 28,
  },
  glow: {
    position: 'absolute',
    width: 286,
    height: 286,
    borderRadius: 143,
    backgroundColor: 'rgba(255,78,114,0.22)',
  },
  logoWrap: {
    width: 252,
    height: 252,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    backgroundColor: palette.night,
    shadowColor: palette.coral,
    shadowOpacity: 0.44,
    shadowRadius: 26,
    shadowOffset: {width: 0, height: 14},
    elevation: 14,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: palette.white,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '800',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 34,
    textShadowColor: 'rgba(255,78,114,0.45)',
    textShadowRadius: 12,
  },
  titleCompact: {
    fontSize: 28,
    lineHeight: 34,
    marginTop: 24,
  },
  subtitle: {
    color: palette.white,
    opacity: 0.9,
    fontSize: 16,
    fontWeight: '700',
    fontStyle: 'italic',
    marginTop: 36,
  },
  dots: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 106,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  dotPurple: {
    backgroundColor: '#EC1FFF',
  },
  dotCoral: {
    backgroundColor: palette.coral,
  },
  dotGold: {
    backgroundColor: palette.gold,
  },
});
