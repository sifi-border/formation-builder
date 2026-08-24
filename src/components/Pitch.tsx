import { forwardRef } from 'react';
import type { Player } from '../types';
import { PlayerToken } from './PlayerToken';
import styles from './Pitch.module.css';

interface PitchProps {
  players: Player[];
  editingId: string | null;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  onUpdateName: (id: string, name: string) => void;
  onUpdateNumber: (id: string, number: number) => void;
  onUpdatePhoto: (id: string, photoUrl: string | undefined) => void;
  onStartEdit: (id: string) => void;
  onStopEdit: () => void;
}

export const Pitch = forwardRef<HTMLDivElement, PitchProps>(function Pitch(
  { players, editingId, onUpdatePosition, onUpdateName, onUpdateNumber, onUpdatePhoto, onStartEdit, onStopEdit },
  ref,
) {
  return (
    <div className={styles.pitch} ref={ref}>
      <div className={styles.stripes} />
      <div className={styles.boundary} />
      <div className={styles.halfwayLine} />
      <div className={styles.centerCircle} />
      <div className={styles.spot} style={{ left: '50%', top: '50%' }} />
      <div className={styles.penaltyBoxTop} />
      <div className={styles.sixYardTop} />
      <div className={styles.spot} style={{ left: '50%', top: '12%' }} />
      <div className={styles.penaltyBoxBottom} />
      <div className={styles.sixYardBottom} />
      <div className={styles.spot} style={{ left: '50%', top: '89%' }} />
      {players.map((player) => (
        <PlayerToken
          key={player.id}
          player={player}
          isEditing={editingId === player.id}
          onPositionChange={onUpdatePosition}
          onNameChange={onUpdateName}
          onNumberChange={onUpdateNumber}
          onPhotoChange={onUpdatePhoto}
          onStartEdit={() => onStartEdit(player.id)}
          onStopEdit={onStopEdit}
        />
      ))}
    </div>
  );
});
