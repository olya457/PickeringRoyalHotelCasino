import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {resortEvents} from '../ledger/resortRecords';
import type {ResortEvent} from '../ledger/resortTypes';
import {
  EventCard,
  GlowCard,
  PremiumBackground,
  ScreenScroll,
  SectionHeader,
  palette,
} from '../atelier/PremiumKit';

export const RitualGallery = ({
  topInset,
  bottomInset,
  initialEvent,
  onViewed,
}: {
  topInset: number;
  bottomInset: number;
  initialEvent: ResortEvent | null;
  onViewed: () => void;
}) => {
  const [detail, setDetail] = useState<ResortEvent | null>(initialEvent);
  const shownDetail = detail ?? initialEvent;

  if (shownDetail) {
    return (
      <PremiumBackground topInset={topInset}>
        <ScreenScroll bottomInset={bottomInset}>
          <Pressable
            onPress={() => {
              setDetail(null);
              onViewed();
            }}
            style={styles.backButton}>
            <Text style={styles.backText}>‹ Back to Events</Text>
          </Pressable>
          <GlowCard compact style={styles.detailCard}>
            <Image source={shownDetail.image} style={styles.detailImage} resizeMode="cover" />
            <View style={styles.detailBody}>
              <Text style={styles.detailTitle}>{shownDetail.title}</Text>
              <View style={styles.metaLine}>
                <Text style={styles.metaText}>📍 {shownDetail.location}</Text>
                <Text style={styles.metaText}>🕘 {shownDetail.time}</Text>
              </View>
              {shownDetail.paragraphs.map(paragraph => (
                <Text key={paragraph} style={styles.paragraph}>
                  {paragraph}
                </Text>
              ))}
            </View>
          </GlowCard>
        </ScreenScroll>
      </PremiumBackground>
    );
  }

  return (
    <PremiumBackground topInset={topInset}>
      <ScreenScroll bottomInset={bottomInset}>
        <SectionHeader eyebrow="Resort Calendar" title="Experiences today" />
        <View style={styles.list}>
          {resortEvents.map(event => (
            <EventCard key={event.id} event={event} onMore={setDetail} />
          ))}
        </View>
      </ScreenScroll>
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 42,
    justifyContent: 'center',
  },
  backText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '900',
  },
  detailCard: {
    padding: 0,
  },
  detailImage: {
    width: '100%',
    height: 292,
    backgroundColor: palette.ink,
  },
  detailBody: {
    padding: 18,
    gap: 14,
  },
  detailTitle: {
    color: palette.white,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  metaLine: {
    gap: 5,
  },
  metaText: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  paragraph: {
    color: palette.text,
    fontSize: 15,
    lineHeight: 23,
  },
});
