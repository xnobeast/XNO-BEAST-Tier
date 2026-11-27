/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ScrubVideo } from './components/ScrubVideo';
import { ShowcaseDrawer } from './components/ShowcaseDrawer';
import { TierShowcase, type TierFilter } from './components/TierShowcase';
import { GAMEMODE_TIERS, PLAYER_PROFILE } from './data/tiers';

export default function App() {
  const [filter, setFilter] = useState<TierFilter>('All');
  const [challengeOpen, setChallengeOpen] = useState(false);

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

  const handleViewLoadouts = () => {
    scrollToSection('loadouts');
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <ScrubVideo />
      <Navbar
        profile={PLAYER_PROFILE}
        onScrollToSection={scrollToSection}
        onOpenChallenge={() => setChallengeOpen(true)}
      />
      <main>
        <Hero
          profile={PLAYER_PROFILE}
          tiers={GAMEMODE_TIERS}
          onViewAllTiers={handleViewAllTiers}
          onViewTierOne={handleViewTierOne}
          onViewLoadouts={handleViewLoadouts}
          onOpenChallenge={() => setChallengeOpen(true)}
        />
        <TierShowcase
          profile={PLAYER_PROFILE}
          tiers={GAMEMODE_TIERS}
          filter={filter}
          onFilterChange={setFilter}
          onOpenChallenge={() => setChallengeOpen(true)}
          onBackToTop={() => scrollToSection('top')}
        />
      </main>
      <ShowcaseDrawer
        isOpen={challengeOpen}
        profile={PLAYER_PROFILE}
        tiers={GAMEMODE_TIERS}
        onClose={() => setChallengeOpen(false)}
      />
    </div>
  );
}
