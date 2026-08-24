import { useState } from 'react';
import type { RefObject } from 'react';
import { exportPitchAsPng } from '../utils/export';

interface ExportButtonProps {
  pitchRef: RefObject<HTMLDivElement | null>;
  formationId: string;
  onBeforeExport: () => void;
}

export function ExportButton({ pitchRef, formationId, onBeforeExport }: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  async function handleClick() {
    if (!pitchRef.current || isExporting) return;
    setIsExporting(true);
    onBeforeExport();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    try {
      await exportPitchAsPng(pitchRef.current, `lineup-${formationId}-${Date.now()}.png`);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <button type="button" className="no-export" onClick={handleClick} disabled={isExporting}>
      {isExporting ? '書き出し中…' : 'PNGとして書き出す'}
    </button>
  );
}
