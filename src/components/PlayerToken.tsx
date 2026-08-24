import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { Player } from '../types';
import styles from './PlayerToken.module.css';

interface PlayerTokenProps {
  player: Player;
  isEditing: boolean;
  onPositionChange: (id: string, x: number, y: number) => void;
  onNameChange: (id: string, name: string) => void;
  onNumberChange: (id: string, number: number) => void;
  onPhotoChange: (id: string, photoUrl: string | undefined) => void;
  onStartEdit: () => void;
  onStopEdit: () => void;
}

const CLICK_MOVE_THRESHOLD = 4; // px

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function PlayerToken({
  player,
  isEditing,
  onPositionChange,
  onNameChange,
  onNumberChange,
  onPhotoChange,
  onStartEdit,
  onStopEdit,
}: PlayerTokenProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragInfo = useRef({ moved: false, startX: 0, startY: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isEditing) return;
    function handleOutsideClick(e: PointerEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onStopEdit();
      }
    }
    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, [isEditing, onStopEdit]);

  function handlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (isEditing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragInfo.current = { moved: false, startX: e.clientX, startY: e.clientY };
    setIsDragging(true);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const pitchEl = e.currentTarget.parentElement;
    if (!pitchEl) return;
    const dx = e.clientX - dragInfo.current.startX;
    const dy = e.clientY - dragInfo.current.startY;
    if (Math.hypot(dx, dy) > CLICK_MOVE_THRESHOLD) {
      dragInfo.current.moved = true;
    }
    const rect = pitchEl.getBoundingClientRect();
    const xPct = clamp(((e.clientX - rect.left) / rect.width) * 100, 3, 97);
    const yPct = clamp(((e.clientY - rect.top) / rect.height) * 100, 3, 97);
    onPositionChange(player.id, xPct, yPct);
  }

  function handlePointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    if (!dragInfo.current.moved) {
      onStartEdit();
    }
  }

  function handleNameCommit(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter' && e.key !== 'Escape') return;
    onStopEdit();
  }

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onPhotoChange(player.id, reader.result as string);
    reader.readAsDataURL(file);
  }

  const digits = String(player.number).length;

  return (
    <div
      className={`${styles.token} ${isDragging ? styles.dragging : ''} ${isEditing ? styles.editing : ''}`}
      style={{ left: `${player.x}%`, top: `${player.y}%` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div
        className={`${styles.circle} ${digits >= 3 ? styles.longNumber : ''}`}
        style={
          player.photoUrl
            ? { backgroundImage: `url(${player.photoUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : undefined
        }
      >
        {!player.photoUrl && player.number}
        {player.photoUrl && (
          <span className={`${styles.numberBadge} ${digits >= 3 ? styles.longNumber : ''}`}>{player.number}</span>
        )}
      </div>
      <div className={styles.name}>{player.name}</div>
      {isEditing && (
        <div
          ref={panelRef}
          className={`${styles.editPanel} ${player.y > 55 ? styles.above : ''} no-export`}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className={styles.editRow}>
            <input
              className={styles.numberInput}
              type="number"
              value={player.number}
              autoFocus
              onChange={(e) => onNumberChange(player.id, Number(e.target.value) || 0)}
              onKeyDown={(e) => e.key === 'Enter' && onStopEdit()}
            />
            <input
              className={styles.nameInput}
              type="text"
              value={player.name}
              onChange={(e) => onNameChange(player.id, e.target.value)}
              onKeyDown={handleNameCommit}
            />
          </div>
          <div className={styles.editRow}>
            <label className={styles.photoButton}>
              写真を選択
              <input type="file" accept="image/*" onChange={handlePhotoSelect} hidden />
            </label>
            {player.photoUrl && (
              <button
                type="button"
                className={styles.removePhotoButton}
                onClick={() => onPhotoChange(player.id, undefined)}
              >
                削除
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
