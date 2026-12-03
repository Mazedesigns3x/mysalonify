import type { Metadata } from 'next';
import NeuHomeClient from './NeuHomeClient';

export const metadata: Metadata = {
  title: 'MySalonify — Neue Hauptseite (Vorschau /neu)',
  description:
    'Moderne Websites für Friseursalons und Barbershops in 3 Werktagen — mobil optimiert, mit deinem Buchungslink und klaren Festpreisen.',
  robots: { index: false, follow: false },
};

export default function NeuHomePage() {
  return <NeuHomeClient />;
}
