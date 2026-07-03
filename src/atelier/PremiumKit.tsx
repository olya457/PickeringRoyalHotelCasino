import React, {ReactNode} from 'react';
import {
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Switch,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import type {ConciergeItem, ResortEvent, ShuttleDeparture, TaxiTier} from '../ledger/resortTypes';

export const palette = {
  night: '#090A0F',
  ink: '#11141B',
  steel: '#171B24',
  card: '#1E2430',
  cardLift: '#262D3B',
  coral: '#FF4E72',
  orange: '#FF9D2E',
  gold: '#FFC83A',
  purple: '#A96CFF',
  white: '#FFFFFF',
  text: '#C7CFDD',
  muted: '#8791A6',
  divider: '#2C3444',
  success: '#3ED27B',
  warning: '#FFB84A',
  alert: '#E34B56',
};

type PremiumBackgroundProps = {
  children: ReactNode;
  topInset?: number;
  style?: StyleProp<ViewStyle>;
};

export const PremiumBackground = ({children, topInset = 0, style}: PremiumBackgroundProps) => (
  <View style={[styles.background, style]}>
    <View style={styles.topWash} />
    <View style={styles.lowerWash} />
    <View style={[styles.backgroundInner, {paddingTop: topInset}]}>{children}</View>
  </View>
);

export const ScreenScroll = ({
  children,
  bottomInset,
}: {
  children: ReactNode;
  bottomInset: number;
}) => (
  <ScrollView
    contentContainerStyle={[styles.scrollContent, {paddingBottom: bottomInset}]}
    showsVerticalScrollIndicator={false}>
    {children}
  </ScrollView>
);

export const GlowCard = ({
  children,
  style,
  compact,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}) => (
  <View style={[styles.glowCard, compact && styles.glowCardCompact, style]}>
    <View style={styles.cardHighlight} />
    {children}
  </View>
);

export const PrimaryButton = ({
  title,
  onPress,
  style,
  disabled,
}: {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={({pressed}) => [
      styles.primaryButton,
      disabled && styles.disabledButton,
      pressed && !disabled && styles.pressed,
      style,
    ]}>
    <View style={styles.buttonWarmEdge} />
    <Text style={styles.primaryButtonText}>{title}</Text>
  </Pressable>
);

export const SecondaryButton = ({
  title,
  onPress,
  style,
}: {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) => (
  <Pressable onPress={onPress} style={({pressed}) => [styles.secondaryButton, pressed && styles.pressed, style]}>
    <Text style={styles.secondaryButtonText}>{title}</Text>
  </Pressable>
);

export const SectionHeader = ({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) => (
  <View style={styles.sectionHeader}>
    <View>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {action}
  </View>
);

export const ReservationCard = () => (
  <GlowCard>
    <View style={styles.reservationTop}>
      <View>
        <Text style={styles.cardKicker}>Reservation</Text>
        <Text style={styles.cardTitle}>Lakeview Signature Suite</Text>
      </View>
      <Text style={styles.badge}>Active</Text>
    </View>
    <View style={styles.infoGrid}>
      <InfoPill label="Booking Code" value="PRH-4827" />
      <InfoPill label="Stay Dates" value="Jul 3 - Jul 7" />
      <InfoPill label="Room Number" value="1806" />
    </View>
  </GlowCard>
);

export const QuickActionButton = ({
  icon,
  title,
  subtitle,
  active,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  active?: boolean;
  onPress: () => void;
}) => (
  <Pressable onPress={onPress} style={({pressed}) => [styles.quickAction, active && styles.quickActionActive, pressed && styles.pressed]}>
    <Text style={styles.quickIcon}>{icon}</Text>
    <View style={styles.quickCopy}>
      <Text style={styles.quickTitle}>{title}</Text>
      <Text style={styles.quickSubtitle}>{subtitle}</Text>
    </View>
  </Pressable>
);

export const ConciergeRequestCard = ({
  item,
  onOrder,
}: {
  item: ConciergeItem;
  onOrder: (item: ConciergeItem) => void;
}) => (
  <GlowCard compact style={styles.serviceCard}>
    <View style={styles.serviceImageFrame}>
      <Image source={item.image} style={styles.serviceImage} resizeMode="contain" />
    </View>
    <View style={styles.serviceCopy}>
      <Text style={styles.tileTitle}>{item.title}</Text>
      <Text style={styles.tileText}>{item.description}</Text>
      <PrimaryButton title="Order" onPress={() => onOrder(item)} style={styles.tileButton} />
    </View>
  </GlowCard>
);

export const EventCard = ({
  event,
  onMore,
  featured,
}: {
  event: ResortEvent;
  onMore: (event: ResortEvent) => void;
  featured?: boolean;
}) => (
  <Pressable onPress={() => onMore(event)} style={({pressed}) => [pressed && styles.pressed]}>
    <GlowCard compact style={featured ? styles.featuredCard : undefined}>
      <Image source={event.image} style={featured ? styles.featuredImage : styles.eventImage} resizeMode="cover" />
      <View style={styles.eventBody}>
        {featured ? <Text style={styles.cardKicker}>Featured Event of the Day</Text> : null}
        <Text style={styles.tileTitle}>{event.title}</Text>
        <Text style={styles.tileText}>{event.short}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>📍 {event.location}</Text>
          <Text style={styles.metaText}>🕘 {event.time}</Text>
        </View>
        <SecondaryButton title="See More" onPress={() => onMore(event)} style={styles.smallSecondary} />
      </View>
    </GlowCard>
  </Pressable>
);

export const TaxiCard = ({
  taxi,
  selected,
  onSelect,
  onBook,
}: {
  taxi: TaxiTier;
  selected: boolean;
  onSelect: () => void;
  onBook: () => void;
}) => (
  <GlowCard compact style={[styles.taxiCard, selected && styles.selectedCard]}>
    <Pressable onPress={onSelect} style={({pressed}) => [styles.taxiPress, pressed && styles.pressed]}>
      <View style={styles.taxiImageFrame}>
        <Image source={taxi.image} style={styles.taxiImage} resizeMode="cover" />
      </View>
      <View style={styles.taxiCopy}>
        <View style={styles.reservationTop}>
          <Text style={styles.tileTitle}>{taxi.title}</Text>
          <Text style={styles.badge}>{taxi.waitingTime}</Text>
        </View>
        <Text style={styles.tileText}>{taxi.description}</Text>
        <Text style={styles.priceText}>{taxi.pricePerKm}</Text>
        <PrimaryButton title="Book" onPress={onBook} style={styles.tileButton} />
      </View>
    </Pressable>
  </GlowCard>
);

export const AirportShuttleCard = ({
  departure,
  favorite,
  onToggle,
}: {
  departure: ShuttleDeparture;
  favorite: boolean;
  onToggle: () => void;
}) => (
  <Pressable onPress={onToggle} style={({pressed}) => [styles.shuttleCard, favorite && styles.shuttleFavorite, pressed && styles.pressed]}>
    <View>
      <Text style={styles.shuttleTime}>{departure.time}</Text>
      <Text style={styles.metaText}>{departure.terminal}</Text>
    </View>
    <View style={styles.shuttleDetails}>
      <Text style={styles.tileText}>{departure.seats} seats</Text>
      <Text style={styles.metaText}>Platform {departure.platform}</Text>
    </View>
    <Text style={styles.favoriteStar}>{favorite ? '★' : '☆'}</Text>
  </Pressable>
);

export const ConfirmationModal = ({
  visible,
  title,
  message,
  onClose,
}: {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
}) => (
  <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
    <View style={styles.modalBackdrop}>
      <GlowCard style={styles.modalCard}>
        <Text style={styles.modalMark}>✓</Text>
        <Text style={styles.modalTitle}>{title}</Text>
        <Text style={styles.modalMessage}>{message}</Text>
        <PrimaryButton title="Continue" onPress={onClose} style={styles.modalButton} />
      </GlowCard>
    </View>
  </Modal>
);

export const SegmentedPicker = ({
  values,
  value,
  onChange,
}: {
  values: string[];
  value: string;
  onChange: (value: string) => void;
}) => (
  <View style={styles.segmented}>
    {values.map(option => (
      <Pressable
        key={option}
        onPress={() => onChange(option)}
        style={[styles.segment, value === option && styles.segmentActive]}>
        <Text style={[styles.segmentText, value === option && styles.segmentTextActive]}>{option}</Text>
      </Pressable>
    ))}
  </View>
);

export const TemperatureSelector = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) => (
  <View style={styles.temperatureBox}>
    <Pressable onPress={() => onChange(Math.max(16, value - 1))} style={styles.stepButton}>
      <Text style={styles.stepText}>−</Text>
    </Pressable>
    <View style={styles.temperatureReadout}>
      <Text style={styles.temperatureValue}>{value}°</Text>
      <Text style={styles.metaText}>Desired</Text>
    </View>
    <Pressable onPress={() => onChange(Math.min(28, value + 1))} style={styles.stepButton}>
      <Text style={styles.stepText}>+</Text>
    </Pressable>
  </View>
);

export const BrightnessSlider = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) => (
  <View style={styles.brightnessWrap}>
    {[20, 40, 60, 80, 100].map(level => (
      <Pressable
        key={level}
        onPress={() => onChange(level)}
        style={[styles.brightnessStep, value >= level && styles.brightnessStepActive]}>
        <Text style={[styles.brightnessText, value >= level && styles.brightnessTextActive]}>{level}</Text>
      </Pressable>
    ))}
  </View>
);

export const TimerPicker = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <View style={styles.timerRow}>
    <Text style={styles.timerLabel}>{label}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.timerOptions}>
      {['Now', '30 min', '1 hr', '2 hrs', '11:30 PM', 'None'].map(option => (
        <Pressable key={option} onPress={() => onChange(option)} style={[styles.timerChip, value === option && styles.timerChipActive]}>
          <Text style={[styles.timerChipText, value === option && styles.timerChipTextActive]}>{option}</Text>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);

export const RowSwitch = ({
  title,
  subtitle,
  value,
  onValueChange,
}: {
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) => (
  <View style={styles.switchRow}>
    <View style={styles.switchCopy}>
      <Text style={styles.tileTitle}>{title}</Text>
      <Text style={styles.tileText}>{subtitle}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{false: palette.divider, true: palette.coral}}
      thumbColor={Platform.OS === 'android' ? palette.white : undefined}
    />
  </View>
);

const InfoPill = ({label, value}: {label: string; value: string}) => (
  <View style={styles.infoPill}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

export const useCompactLayout = () => {
  const {height, width} = useWindowDimensions();
  return height < 760 || width < 375;
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: palette.night,
    overflow: 'hidden',
  },
  topWash: {
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    height: 260,
    backgroundColor: '#201124',
    opacity: 0.72,
  },
  lowerWash: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -90,
    height: 300,
    backgroundColor: '#251322',
    opacity: 0.48,
  },
  backgroundInner: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    gap: 18,
  },
  glowCard: {
    backgroundColor: 'rgba(30,36,48,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255,200,58,0.14)',
    borderRadius: 24,
    padding: 18,
    shadowColor: palette.coral,
    shadowOpacity: 0.22,
    shadowRadius: 22,
    shadowOffset: {width: 0, height: 12},
    elevation: 8,
    overflow: 'hidden',
  },
  glowCardCompact: {
    padding: 12,
    borderRadius: 22,
  },
  cardHighlight: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    backgroundColor: 'rgba(255,157,46,0.56)',
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.coral,
    overflow: 'hidden',
    shadowColor: palette.coral,
    shadowOpacity: 0.42,
    shadowRadius: 16,
    shadowOffset: {width: 0, height: 8},
    elevation: 6,
  },
  disabledButton: {
    opacity: 0.46,
  },
  buttonWarmEdge: {
    position: 'absolute',
    right: -24,
    top: 0,
    bottom: 0,
    width: 128,
    backgroundColor: palette.gold,
    opacity: 0.86,
  },
  primaryButtonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    minHeight: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,78,114,0.42)',
    backgroundColor: 'rgba(255,78,114,0.08)',
    paddingHorizontal: 18,
  },
  secondaryButtonText: {
    color: palette.white,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.76,
    transform: [{scale: 0.99}],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 16,
  },
  eyebrow: {
    color: palette.gold,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0,
    marginBottom: 6,
  },
  sectionTitle: {
    color: palette.white,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
  },
  reservationTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardKicker: {
    color: palette.orange,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0,
    marginBottom: 6,
  },
  cardTitle: {
    color: palette.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '900',
  },
  badge: {
    color: palette.white,
    backgroundColor: 'rgba(62,210,123,0.16)',
    borderColor: 'rgba(62,210,123,0.32)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: 'hidden',
    fontSize: 12,
    fontWeight: '800',
  },
  infoGrid: {
    marginTop: 18,
    gap: 10,
  },
  infoPill: {
    backgroundColor: 'rgba(9,10,15,0.42)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.08)',
    padding: 14,
  },
  infoLabel: {
    color: palette.muted,
    fontSize: 12,
    marginBottom: 5,
  },
  infoValue: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '800',
  },
  quickAction: {
    minHeight: 82,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.1)',
    backgroundColor: 'rgba(30,36,48,0.72)',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickActionActive: {
    borderColor: 'rgba(255,78,114,0.54)',
    backgroundColor: 'rgba(255,78,114,0.16)',
  },
  quickIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: 'rgba(255,78,114,0.14)',
    color: palette.white,
    fontSize: 21,
    overflow: 'hidden',
    paddingTop: Platform.OS === 'ios' ? 8 : 5,
  },
  quickCopy: {
    flex: 1,
  },
  quickTitle: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  quickSubtitle: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 154,
  },
  serviceImageFrame: {
    width: 112,
    height: 132,
    borderRadius: 18,
    backgroundColor: palette.ink,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceImage: {
    width: 106,
    height: 126,
    borderRadius: 16,
  },
  serviceCopy: {
    flex: 1,
    minHeight: 132,
    justifyContent: 'space-between',
    gap: 10,
  },
  tileTitle: {
    color: palette.white,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
  },
  tileText: {
    color: palette.text,
    fontSize: 13,
    lineHeight: 19,
  },
  tileButton: {
    minHeight: 42,
    alignSelf: 'stretch',
  },
  featuredCard: {
    padding: 0,
  },
  featuredImage: {
    width: '100%',
    height: 190,
    backgroundColor: palette.ink,
  },
  eventImage: {
    width: '100%',
    height: 152,
    borderRadius: 18,
    backgroundColor: palette.ink,
  },
  eventBody: {
    padding: 14,
    gap: 8,
  },
  metaRow: {
    gap: 5,
    marginTop: 2,
  },
  metaText: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  smallSecondary: {
    marginTop: 4,
    alignSelf: 'flex-start',
    minHeight: 38,
  },
  taxiCard: {
    padding: 0,
  },
  selectedCard: {
    borderColor: 'rgba(255,78,114,0.72)',
  },
  taxiPress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    minHeight: 174,
  },
  taxiImageFrame: {
    width: 104,
    height: 150,
    borderRadius: 18,
    backgroundColor: palette.ink,
    overflow: 'hidden',
  },
  taxiImage: {
    width: '100%',
    height: '100%',
  },
  taxiCopy: {
    flex: 1,
    minHeight: 150,
    gap: 8,
    justifyContent: 'space-between',
  },
  priceText: {
    color: palette.gold,
    fontSize: 15,
    fontWeight: '900',
  },
  shuttleCard: {
    minHeight: 76,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.1)',
    backgroundColor: 'rgba(30,36,48,0.68)',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  shuttleFavorite: {
    borderColor: 'rgba(255,200,58,0.5)',
    backgroundColor: 'rgba(255,200,58,0.08)',
  },
  shuttleTime: {
    color: palette.white,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4,
  },
  shuttleDetails: {
    alignItems: 'flex-end',
    flex: 1,
  },
  favoriteStar: {
    color: palette.gold,
    fontSize: 24,
    width: 28,
    textAlign: 'right',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  modalMark: {
    width: 74,
    height: 74,
    borderRadius: 37,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: palette.white,
    backgroundColor: palette.success,
    fontSize: 38,
    fontWeight: '900',
    overflow: 'hidden',
    paddingTop: Platform.OS === 'ios' ? 14 : 8,
    shadowColor: palette.success,
    shadowOpacity: 0.34,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 10},
    elevation: 8,
  },
  modalTitle: {
    color: palette.white,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 6,
  },
  modalMessage: {
    color: palette.text,
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginBottom: 6,
  },
  modalButton: {
    alignSelf: 'stretch',
    marginTop: 4,
  },
  segmented: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: 'rgba(9,10,15,0.42)',
    borderRadius: 24,
    padding: 5,
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.08)',
  },
  segment: {
    flex: 1,
    minHeight: 42,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  segmentActive: {
    backgroundColor: palette.coral,
  },
  segmentText: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '800',
  },
  segmentTextActive: {
    color: palette.white,
  },
  temperatureBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  stepButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,78,114,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,78,114,0.34)',
  },
  stepText: {
    color: palette.white,
    fontSize: 28,
    fontWeight: '800',
  },
  temperatureReadout: {
    flex: 1,
    alignItems: 'center',
  },
  temperatureValue: {
    color: palette.white,
    fontSize: 54,
    fontWeight: '900',
  },
  brightnessWrap: {
    flexDirection: 'row',
    gap: 8,
  },
  brightnessStep: {
    flex: 1,
    minHeight: 48,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(9,10,15,0.48)',
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.08)',
  },
  brightnessStepActive: {
    backgroundColor: 'rgba(255,157,46,0.26)',
    borderColor: 'rgba(255,200,58,0.42)',
  },
  brightnessText: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  brightnessTextActive: {
    color: palette.white,
  },
  timerRow: {
    gap: 9,
  },
  timerLabel: {
    color: palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
  timerOptions: {
    gap: 8,
  },
  timerChip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(9,10,15,0.42)',
    borderWidth: 1,
    borderColor: 'rgba(199,207,221,0.08)',
  },
  timerChipActive: {
    backgroundColor: 'rgba(255,78,114,0.2)',
    borderColor: 'rgba(255,78,114,0.46)',
  },
  timerChipText: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  timerChipTextActive: {
    color: palette.white,
  },
  switchRow: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  switchCopy: {
    flex: 1,
    gap: 5,
  },
});
