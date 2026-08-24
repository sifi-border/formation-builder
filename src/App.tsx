import { useRef, useState } from 'react';
import { FORMATIONS, playersFromFormation } from './data/formations';
import { FormationSelector } from './components/FormationSelector';
import { Pitch } from './components/Pitch';
import { ExportButton } from './components/ExportButton';
import type { Player } from './types';
import './App.css';

function App() {
  const [formationId, setFormationId] = useState(FORMATIONS[0].id);
  const [players, setPlayers] = useState<Player[]>(() =>
    playersFromFormation(FORMATIONS[0]),
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const pitchRef = useRef<HTMLDivElement>(null);

  function handleFormationChange(id: string) {
    const formation = FORMATIONS.find((f) => f.id === id);
    if (!formation) return;
    setFormationId(id);
    setPlayers(playersFromFormation(formation));
    setEditingId(null);
  }

  function updatePlayer(id: string, patch: Partial<Player>) {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  return (
    <div className="app">
      <header className="app-header no-export">
        <h1>Lineup Builder</h1>
        <p>フォーメーションを選び、選手をドラッグして配置・名前を編集しましょう</p>
      </header>

      <FormationSelector
        formations={FORMATIONS}
        selectedId={formationId}
        onChange={handleFormationChange}
      />

      <div className="pitch-wrapper">
        <Pitch
          ref={pitchRef}
          players={players}
          editingId={editingId}
          onUpdatePosition={(id, x, y) => updatePlayer(id, { x, y })}
          onUpdateName={(id, name) => updatePlayer(id, { name })}
          onUpdateNumber={(id, number) => updatePlayer(id, { number })}
          onUpdatePhoto={(id, photoUrl) => updatePlayer(id, { photoUrl })}
          onStartEdit={setEditingId}
          onStopEdit={() => setEditingId(null)}
        />
      </div>

      <div className="actions no-export">
        <ExportButton
          pitchRef={pitchRef}
          formationId={formationId}
          onBeforeExport={() => setEditingId(null)}
        />
      </div>
    </div>
  );
}

export default App;
