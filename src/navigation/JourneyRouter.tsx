import React, {useEffect, useState} from 'react';
import {Platform, StatusBar, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {ResortEvent, ResortTab} from '../ledger/resortTypes';
import {useStayMemory} from '../vault/stayMemory';
import {ArrivalPrelude} from '../scenes/ArrivalPrelude';
import {CareAtelier} from '../scenes/CareAtelier';
import {RitualGallery} from '../scenes/RitualGallery';
import {RouteValet} from '../scenes/RouteValet';
import {StayCanvas} from '../scenes/StayCanvas';
import {SuiteTuner} from '../scenes/SuiteTuner';
import {VelvetGate} from '../scenes/VelvetGate';
import {BottomNavigation, floatingPanelGap, floatingPanelHeight} from './BottomNavigation';

type JourneyPhase = 'loading' | 'arrival' | 'resort';

export const JourneyRouter = () => {
  const {memory, ready, updateMemory} = useStayMemory();
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<JourneyPhase>('loading');
  const [activeTab, setActiveTab] = useState<ResortTab>('hearth');
  const [focusedEvent, setFocusedEvent] = useState<ResortEvent | null>(null);

  useEffect(() => {
    if (!ready) {
      return;
    }

    const timer = setTimeout(() => {
      setPhase(memory.onboardingComplete ? 'resort' : 'arrival');
    }, 5000);

    return () => clearTimeout(timer);
  }, [memory.onboardingComplete, ready]);

  const enterResort = () => {
    updateMemory({onboardingComplete: true});
    setPhase('resort');
  };

  const openEvent = (event: ResortEvent) => {
    setFocusedEvent(event);
    setActiveTab('calendar');
  };

  const topInset = insets.top + (Platform.OS === 'android' ? 30 : 0);
  const bottomInset = insets.bottom + floatingPanelGap + floatingPanelHeight + 28;

  if (phase === 'loading') {
    return <VelvetGate />;
  }

  if (phase === 'arrival') {
    return <ArrivalPrelude onEnter={enterResort} />;
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      {activeTab === 'hearth' ? (
        <StayCanvas
          topInset={topInset}
          bottomInset={bottomInset}
          memory={memory}
          updateMemory={updateMemory}
          onOpenEvent={openEvent}
        />
      ) : null}
      {activeTab === 'butler' ? (
        <CareAtelier topInset={topInset} bottomInset={bottomInset} memory={memory} updateMemory={updateMemory} />
      ) : null}
      {activeTab === 'calendar' ? (
        <RitualGallery
          topInset={topInset}
          bottomInset={bottomInset}
          initialEvent={focusedEvent}
          onViewed={() => setFocusedEvent(null)}
        />
      ) : null}
      {activeTab === 'comfort' ? (
        <SuiteTuner topInset={topInset} bottomInset={bottomInset} memory={memory} updateMemory={updateMemory} />
      ) : null}
      {activeTab === 'journey' ? (
        <RouteValet topInset={topInset} bottomInset={bottomInset} memory={memory} updateMemory={updateMemory} />
      ) : null}
      <BottomNavigation activeTab={activeTab} onChange={tab => {
        if (tab !== 'calendar') {
          setFocusedEvent(null);
        }
        setActiveTab(tab);
      }} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
