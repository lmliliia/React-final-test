import type { ChangeEvent } from 'react';
import { SORT_OPTIONS } from '../constants';
import type { SortValue } from '../constants';

interface SortSelectProps {
  value: SortValue;
  onChange: (value: SortValue) => void;
  disabled?: boolean;
}

export default function SortSelect({ value, onChange, disabled = false }: SortSelectProps) {
  return (
    <label className="sort">
      <span className="sort__label">Sort by</span>
      <select
        className="sort__select"
        value={value}
        disabled={disabled}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value as SortValue)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
