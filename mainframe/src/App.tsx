/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navbar, type DrawerMode } from './components/Navbar';
import { ScrubVideo } from './components/ScrubVideo';
import { ShowcaseDrawer } from './components/ShowcaseDrawer';
import { TierShowcase, type TierFilter } from './components/TierShowcase';
import {
  DEFAULT_GAMEMODES,
  DEFAULT_PROFILE,
  loadStoredProfile,
  loadStoredTiers,
  saveStoredProfile,
  saveStoredTiers,
  type GamemodeTier,
  type PlayerProfile,
} from './data/tiers';

export default function App() {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadStoredProfile());
  const [tiers, setTiers] = useState<GamemodeTier[]>(() => loadStoredTiers());
  const [filter, setFilter] = useState<TierFilter>('All');
  const [drawer, setDrawer] = useState<DrawerMode>(null);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewAllTiers = () => {
    setFilter('All');
    scrollToSection('tiers');
  };

  const handleViewTierOne = () => {
    setFilter('Tier 1');
    scrollToSection('tiers');
  };

  const handleUpdateTier = (updated: GamemodeTier) => {
    setTiers((prev) => {
      const next = prev.map((item) => (item.id === updated.id ? updated : item));
      saveStoredTiers(next);
      return next;
    });
  };

  const handleUpdateProfile = (updated: PlayerProfile) => {
    setProfile(updated);
    saveStoredProfile(updated);
  };

  const handleResetDefaults = () => {
    setProfile(DEFAULT_PROFILE);
    setTiers(DEFAULT_GAMEMODES);
    saveStoredProfile(DEFAULT_PROFILE);
    saveStoredTiers(DEFAULT_GAMEMODES);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <ScrubVideo />
      <Navbar
        profile={profile}
        onScrollToSection={scrollToSection}
        onOpenDrawer={setDrawer}
      />
      <main>
        <Hero
          profile={profile}
          tiers={tiers}
          onViewAllTiers={handleViewAllTiers}
          onViewTierOne={handleViewTierOne}
          onOpenDrawer={setDrawer}
        />
        <TierShowcase
          profile={profile}
          tiers={tiers}
          filter={filter}
          onFilterChange={setFilter}
          onOpenDrawer={setDrawer}
          onBackToTop={() => scrollToSection('top')}
        />
      </main>
      <ShowcaseDrawer
        drawer={drawer}
        profile={profile}
        tiers={tiers}
        onClose={() => setDrawer(null)}
        onUpdateTier={handleUpdateTier}
        onUpdateProfile={handleUpdateProfile}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
