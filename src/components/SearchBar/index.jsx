import { useRef } from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({
  value,
  onChange,
  onFilterClick,
  activeFiltersCount,
}) {
  const inputRef = useRef(null);

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrap}>
        <svg
          className={styles.icon}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="m11 11 3 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          placeholder="Search by name or email…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            className={styles.clear}
            onClick={() => onChange("")}
            title="Clear"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="m2 2 10 10M12 2 2 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      <button
        className={`${styles.filterBtn} ${activeFiltersCount > 0 ? styles.active : ""}`}
        onClick={onFilterClick}
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path
            d="M1 3h13M3 7h9M5 11h5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        Filters
        {activeFiltersCount > 0 && (
          <span className={styles.count}>{activeFiltersCount}</span>
        )}
      </button>
    </div>
  );
}
