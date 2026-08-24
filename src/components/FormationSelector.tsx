import type { Formation } from '../types';
import styles from './FormationSelector.module.css';

interface FormationSelectorProps {
  formations: Formation[];
  selectedId: string;
  onChange: (id: string) => void;
}

export function FormationSelector({ formations, selectedId, onChange }: FormationSelectorProps) {
  return (
    <div className={`${styles.selector} no-export`}>
      {formations.map((f) => (
        <button
          key={f.id}
          type="button"
          className={`${styles.button} ${f.id === selectedId ? styles.active : ''}`}
          onClick={() => onChange(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
