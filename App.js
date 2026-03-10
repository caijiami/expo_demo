import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Navigation from './navigation';
import { GlobalModal } from './components/Modal';

export default function App() {
  return (
    <>
      <Navigation />
      <GlobalModal />
      <StatusBar style="auto" />
    </>
  );
}
