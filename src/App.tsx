import { useState } from 'react';
import { ArrowLeftRight, Image as ImageIcon, Menu, X } from 'lucide-react';
import { AcupointAtlas } from './components/AcupointAtlas';
import { BioelectricityPioneersLab } from './components/BioelectricityPioneersLab';
import { FiveElementsPentagram } from './components/FiveElementsPentagram';
import { FractalBodyGeometryLab } from './components/FractalBodyGeometryLab';
import { KiikoPulseIntakeLab } from './components/KiikoPulseIntakeLab';
import { OrganExplorerLens, OrganMeridianExplorer } from './components/OrganMeridianExplorer';
import { SaitoMeridiansLab } from './components/SaitoMeridiansLab';
import { SubstancesEtiologyCanvas } from './components/SubstancesEtiologyCanvas';
import { TriadHexagramLab, TriadLabTab } from './components/TriadHexagramLab';
import { YinYangEightPatternsLab } from './components/YinYangEightPatternsLab';
import { WorkspacePlatesProvider, useWorkspacePlates } from './context/WorkspacePlatesContext';
import { TRIAD_VISUAL_PLATES } from './data/meridianMastery/batch3VisualPlates';
import {
  ClassicalView,
  CurriculumTrack,
  ElementId,
  FractalView,
  MeridianCode,
  WorkspaceView,
} from './types/meridian';

const CLASSICAL_NAV_ITEMS: { id: ClassicalView; label: string }[] = [
  { id: 'elements', label: 'Five Elements' },
  { id: 'yinyang', label: 'Yin-Yang & Patterns' },
  { id: 'substances', label: 'Substances & Etiology' },
  { id: 'organs', label: 'Organ Pairs' },
  { id: 'acupoints', label: 'Acupoint Atlas' },
];

const FRACTAL_NAV_ITEMS: { id: FractalView; label: string }[] = [
  { id: 'triad-hexagrams', label: 'Triad & 64 Hexagrams' },
  { id: 'saito-meridians', label: 'Meridians & Fascia' },
  { id: 'kiiko-pulse', label: 'Pulse & Intake' },
  { id: 'fractal-geometry', label: 'Fractal & Geometry' },
  { id: 'bioelectricity-pioneers', label: 'Bioelectricity & Neidan' },
];

const ELEMENT_TO_DEFAULT_PAIR: Record<ElementId, string> = {
  wood: 'lv-gb',
  fire: 'ht-si',
  earth: 'sp-st',
  metal: 'lu-li',
  water: 'ki-bl',
};

function AppShell() {
  const { totalLoadedCount } = useWorkspacePlates();
  const [activeTrack, setActiveTrack] = useState<CurriculumTrack>('fractal');
  const [view, setView] = useState<WorkspaceView>('triad-hexagrams');
  const [lastClassicalView, setLastClassicalView] = useState<ClassicalView>('elements');
  const [lastFractalView, setLastFractalView] = useState<FractalView>('triad-hexagrams');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedElement, setSelectedElement] = useState<ElementId>('wood');
  const [selectedPairId, setSelectedPairId] = useState<string>('lv-gb');
  const [organKey, setOrganKey] = useState(0);
  const [organInitialLens, setOrganInitialLens] = useState<OrganExplorerLens>('classical');
  const [atlasKey, setAtlasKey] = useState(0);
  const [atlasInitialMeridian, setAtlasInitialMeridian] = useState<MeridianCode | 'ALL'>('ALL');
  const [atlasInitialSearch, setAtlasInitialSearch] = useState<string>('');
  const [triadKey, setTriadKey] = useState(0);
  const [triadInitialTab, setTriadInitialTab] = useState<TriadLabTab>('hexagrams');

  const activeNavItems = activeTrack === 'classical' ? CLASSICAL_NAV_ITEMS : FRACTAL_NAV_ITEMS;
  const totalReferenced = TRIAD_VISUAL_PLATES.length;

  const handleOpenWorkspacePlates = () => {
    setTriadInitialTab('plates');
    setTriadKey((k) => k + 1);
    setActiveTrack('fractal');
    setLastFractalView('triad-hexagrams');
    setView('triad-hexagrams');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchTrack = (nextTrack: CurriculumTrack) => {
    if (nextTrack === activeTrack) return;
    setActiveTrack(nextTrack);
    setView(nextTrack === 'classical' ? lastClassicalView : lastFractalView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToOrganPair = (elementId: ElementId) => {
    setSelectedPairId(ELEMENT_TO_DEFAULT_PAIR[elementId]);
    setOrganInitialLens('classical');
    setOrganKey((k) => k + 1);
    setActiveTrack('classical');
    setLastClassicalView('organs');
    setView('organs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToOrganPairById = (pairId: string) => {
    setSelectedPairId(pairId);
    setOrganInitialLens('classical');
    setOrganKey((k) => k + 1);
    setActiveTrack('classical');
    setLastClassicalView('organs');
    setView('organs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToOrganClock = () => {
    setOrganInitialLens('clock');
    setOrganKey((k) => k + 1);
    setActiveTrack('classical');
    setLastClassicalView('organs');
    setView('organs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToPoint = (meridian: MeridianCode, pointCode: string) => {
    setAtlasInitialMeridian(meridian);
    setAtlasInitialSearch(pointCode);
    setAtlasKey((k) => k + 1);
    setActiveTrack('classical');
    setLastClassicalView('acupoints');
    setView('acupoints');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNav = (nextView: WorkspaceView) => {
    const isClassical = CLASSICAL_NAV_ITEMS.some((item) => item.id === nextView);
    if (isClassical) {
      if (nextView === 'acupoints' && view !== 'acupoints') {
        setAtlasInitialMeridian('ALL');
        setAtlasInitialSearch('');
        setAtlasKey((k) => k + 1);
      }
      if (nextView === 'organs' && view !== 'organs') {
        setOrganInitialLens('classical');
        setOrganKey((k) => k + 1);
      }
      setActiveTrack('classical');
      setLastClassicalView(nextView as ClassicalView);
    } else {
      if (nextView === 'triad-hexagrams' && view !== 'triad-hexagrams') {
        setTriadInitialTab('hexagrams');
        setTriadKey((k) => k + 1);
      }
      setActiveTrack('fractal');
      setLastFractalView(nextView as FractalView);
    }
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      {/* Strict 3-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() =>
              handleSelectNav(activeTrack === 'classical' ? 'elements' : 'triad-hexagrams')
            }
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
              <polygon
                points="14,2 25,14 14,26 3,14"
                fill="#0F766E"
                fillOpacity="0.12"
                stroke="#0F766E"
                strokeWidth="1.75"
              />
              <polygon
                points="14,6 21,14 14,22 7,14"
                fill="none"
                stroke="#0F766E"
                strokeWidth="1.25"
              />
              <circle cx="14" cy="14" r="2.2" fill="#0F766E" />
            </svg>
            <span className="font-display text-lg font-semibold tracking-tight text-[#1C1917] whitespace-nowrap">
              Meridian Mastery
            </span>
          </button>

          {/* Zone 2: 4–5 concise single-line module links for active track */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Active curriculum track modules"
          >
            {activeNavItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0F766E] border-[#0F766E]'
                      : 'text-[#57534E] border-transparent hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary track-switch action + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleSwitchTrack(activeTrack === 'classical' ? 'fractal' : 'classical')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              {activeTrack === 'classical' ? 'Fractal & Science' : 'Classical TCM'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-[#E5E2DC] bg-white text-[#1C1917] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E2DC] bg-white px-4 py-3 space-y-1">
            {activeNavItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[#F0FDFA] text-[#0F766E]'
                      : 'text-[#44403C] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Interactive Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Workspace 2-Track Switcher Bar (below header to preserve 3-zone Top Bar contract) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E5E2DC]">
          <div
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE6] rounded-xl self-start"
            role="tablist"
            aria-label="Curriculum tracks"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'classical'}
              onClick={() => handleSwitchTrack('classical')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTrack === 'classical'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Classical TCM
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'fractal'}
              onClick={() => handleSwitchTrack('fractal')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTrack === 'fractal'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Fractal, Science &amp; Triad
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#78716C]">
            <span>Classical TCM &amp; Triad Blueprint Curriculum</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {activeTrack === 'classical' ? '5 Classical Modules' : '5 Science & Triad Labs'}
            </span>
            <button
              type="button"
              onClick={handleOpenWorkspacePlates}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0F766E]/30 bg-white text-[#0F766E] hover:bg-[#F0FDFA] font-medium transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums">
                {totalLoadedCount > totalReferenced
                  ? `Visual Plates · ${totalLoadedCount}`
                  : `Visual Plates · ${totalLoadedCount}/${totalReferenced}`}
              </span>
            </button>
          </div>
        </div>

        {/* Track 1: Classical TCM Views */}
        {view === 'elements' && (
          <FiveElementsPentagram
            selectedElement={selectedElement}
            onSelectElement={setSelectedElement}
            onJumpToOrganPair={handleJumpToOrganPair}
          />
        )}

        {view === 'yinyang' && <YinYangEightPatternsLab />}

        {view === 'substances' && <SubstancesEtiologyCanvas />}

        {view === 'organs' && (
          <OrganMeridianExplorer
            key={organKey}
            selectedPairId={selectedPairId}
            onSelectPairId={setSelectedPairId}
            onJumpToPoint={handleJumpToPoint}
            initialLens={organInitialLens}
          />
        )}

        {view === 'acupoints' && (
          <AcupointAtlas
            key={atlasKey}
            initialMeridian={atlasInitialMeridian}
            initialSearch={atlasInitialSearch}
          />
        )}

        {/* Track 2: Fractal, Science & Triad Views */}
        {view === 'triad-hexagrams' && (
          <TriadHexagramLab
            key={triadKey}
            initialTab={triadInitialTab}
            onJumpToPoint={handleJumpToPoint}
            onJumpToOrganClock={handleJumpToOrganClock}
          />
        )}

        {view === 'saito-meridians' && (
          <SaitoMeridiansLab
            onJumpToOrganPairById={handleJumpToOrganPairById}
            onJumpToPoint={handleJumpToPoint}
          />
        )}

        {view === 'kiiko-pulse' && (
          <KiikoPulseIntakeLab onJumpToOrganPairById={handleJumpToOrganPairById} />
        )}

        {view === 'fractal-geometry' && (
          <FractalBodyGeometryLab onJumpToPoint={handleJumpToPoint} />
        )}

        {view === 'bioelectricity-pioneers' && <BioelectricityPioneersLab />}
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#E5E2DC] bg-white/70 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#78716C]">
          <p>
            Meridian Mastery Interactive Atlas · Classical TCM, Dr. Hammer Profiles &amp; Triad
            Blueprint (I-Ching · Chinese Medicine · Kungfu)
          </p>
          <p className="font-mono tabular-nums">
            All 3 Batches Integrated · 64 Hexagrams · 52 Visual Plate Slots
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <WorkspacePlatesProvider>
      <AppShell />
    </WorkspacePlatesProvider>
  );
}
