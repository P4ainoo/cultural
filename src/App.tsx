import { useRef, useState } from 'react';
import { ArtifactsView } from './components/ArtifactsView';
import { Castle3DView } from './components/Castle3DView';
import {
  DocumentaryPlayRequest,
  DocumentaryView,
} from './components/DocumentaryView';
import { ExplorationView } from './components/ExplorationView';
import { GoldDustCanvas } from './components/GoldDustCanvas';
import { SpecimenModal } from './components/SpecimenModal';
import { TopBar } from './components/TopBar';
import {
  AppMode,
  DOCUMENTARY_CHAPTERS,
  ExplorationTab,
} from './data/documentaryData';
import { ARTIFACTS, ArtifactSpecimen } from './data/exhibitionData';

export default function App() {
  const [activeMode, setActiveMode] = useState<AppMode>('documentary');
  const [explorationTab, setExplorationTab] = useState<ExplorationTab>('village');
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [unlockedChapterIds, setUnlockedChapterIds] = useState<string[]>([]);
  const [castleFromChapter02, setCastleFromChapter02] = useState(false);

  const [selectedSpecimen, setSelectedSpecimen] =
    useState<ArtifactSpecimen | null>(null);
  const [playRequest, setPlayRequest] = useState<DocumentaryPlayRequest | null>(
    null
  );
  const [chapter023DActive, setChapter023DActive] = useState(false);
  const reqCounterRef = useRef(0);

  const handleUnlockChapter = (chapterId: string) => {
    setUnlockedChapterIds((prev) =>
      prev.includes(chapterId) ? prev : [...prev, chapterId]
    );
  };

  const handleResetUnlockedChapters = () => {
    setUnlockedChapterIds([]);
  };

  const handleNavigate = (mode: AppMode) => {
    if (mode === 'castle3d') {
      setCastleFromChapter02(false);
    }
    if (mode !== 'documentary') {
      setChapter023DActive(false);
    }
    setActiveMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartDocumentary = () => {
    reqCounterRef.current += 1;
    setActiveMode('documentary');
    setPlayRequest({ requestId: reqCounterRef.current });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayChapterInDocumentary = (chapterId: string) => {
    reqCounterRef.current += 1;
    setActiveMode('documentary');
    setPlayRequest({
      requestId: reqCounterRef.current,
      chapterId,
      skipIntro: true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCastle3D = (fromChapter02: boolean) => {
    setChapter023DActive(false);
    setCastleFromChapter02(fromChapter02);
    setActiveMode('castle3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnFromCastle3D = () => {
    if (castleFromChapter02) {
      const ch2Index = DOCUMENTARY_CHAPTERS.findIndex(
        (c) => c.id === 'chapter-02'
      );
      if (ch2Index >= 0) {
        setActiveChapterIndex(ch2Index);
      }
    }
    setCastleFromChapter02(false);
    setActiveMode('documentary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F5EBDD] relative flex flex-col">
      {activeMode !== 'castle3d' && !chapter023DActive && <GoldDustCanvas />}

      <TopBar
        activeMode={activeMode}
        onNavigate={handleNavigate}
        onStartDocumentary={handleStartDocumentary}
      />

      <main className="relative z-10 flex-1 flex flex-col">
        {activeMode === 'documentary' && (
          <DocumentaryView
            unlockedChapterIds={unlockedChapterIds}
            onUnlockChapter={handleUnlockChapter}
            onResetUnlockedChapters={handleResetUnlockedChapters}
            onOpenCastle3D={handleOpenCastle3D}
            onOpenExploration={() => handleNavigate('exploration')}
            activeChapterIndex={activeChapterIndex}
            onChangeChapterIndex={setActiveChapterIndex}
            playRequest={playRequest}
            onChapter023DActiveChange={setChapter023DActive}
          />
        )}

        {activeMode === 'castle3d' && (
          <Castle3DView
            fromChapter02={castleFromChapter02}
            onReturnToDocumentary={handleReturnFromCastle3D}
          />
        )}

        {activeMode === 'exploration' && (
          <ExplorationView
            activeTab={explorationTab}
            onChangeTab={setExplorationTab}
            unlockedChapterIds={unlockedChapterIds}
            onPlayChapterInDocumentary={handlePlayChapterInDocumentary}
            onOpenCastle3D={() => handleOpenCastle3D(false)}
            onOpenContext={() => handleNavigate('context')}
          />
        )}

        {activeMode === 'context' && (
          <div className="space-y-4">
            <div className="max-w-[1440px] mx-auto px-5 md:px-12 pt-8">
              <div className="bg-[#151515] border border-[#C6A15B]/25 rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                    Material Contextual Opcional · Museo y Cueva de los Murciélagos
                  </p>
                  <p className="text-xs text-[#C9BBA5] max-w-2xl">
                    Catálogo complementario de piezas y enclaves etnográficos de
                    Zuheros. Este archivo es opcional y no interrumpe los cinco
                    capítulos del documental principal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('documentary')}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors shrink-0 cursor-pointer"
                >
                  Volver al Documental
                </button>
              </div>
            </div>

            <ArtifactsView
              artifacts={ARTIFACTS}
              initialEraFilter={null}
              onClearEraFilter={() => {}}
              onSelectSpecimen={setSelectedSpecimen}
            />
          </div>
        )}
      </main>

      <footer className="relative z-10 border-t border-[#C6A15B]/15 bg-[#101010] py-7 px-5 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C9BBA5]/70">
          <p className="font-display text-sm text-[#F5EBDD]">
            Zuheros — La Llave del Tiempo
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => handleNavigate('documentary')}
              className="hover:text-[#E9C178] transition-colors cursor-pointer"
            >
              Documental
            </button>
            <button
              type="button"
              onClick={() => handleOpenCastle3D(false)}
              className="hover:text-[#E9C178] transition-colors cursor-pointer"
            >
              Castillo 3D
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('exploration')}
              className="hover:text-[#E9C178] transition-colors cursor-pointer"
            >
              Exploración
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('context')}
              className="hover:text-[#E9C178] transition-colors cursor-pointer"
            >
              Contexto
            </button>
          </div>
          <p className="tabular-nums">Sierras Subbéticas · Córdoba · 656 m</p>
        </div>
      </footer>

      <SpecimenModal
        specimen={selectedSpecimen}
        allSpecimens={ARTIFACTS}
        onClose={() => setSelectedSpecimen(null)}
        onSelectSpecimen={setSelectedSpecimen}
      />
    </div>
  );
}
