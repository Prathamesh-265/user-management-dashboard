import { useState, useEffect, useRef } from "react";
import { DEPARTMENTS } from "../../utils/constants";
import styles from "./FilterPopup.module.css";

export default function FilterPopup({ filters, onApply, onClose }) {
  const [local, setLocal] = useState(filters);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const set = (key, val) => setLocal((p) => ({ ...p, [key]: val }));

  const handleApply = () => {
    onApply(local);
    onClose();
  };
  const handleClear = () => {
    const empty = { firstName: "", lastName: "", email: "", department: "" };
    setLocal(empty);
    onApply(empty);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.popup} ref={ref}>
        <div className={styles.header}>
          <h3>Filter Users</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="m3 3 10 10M13 3 3 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          {[
            { key: "firstName", label: "First Name" },
            { key: "lastName", label: "Last Name" },
            { key: "email", label: "Email" },
          ].map(({ key, label }) => (
            <div className={styles.field} key={key}>
              <label className={styles.label}>{label}</label>
              <input
                className={styles.input}
                type="text"
                placeholder={`Filter by ${label.toLowerCase()}…`}
                value={local[key]}
                onChange={(e) => set(key, e.target.value)}
              />
            </div>
          ))}

          <div className={styles.field}>
            <label className={styles.label}>Department</label>
            <select
              className={styles.input}
              value={local.department}
              onChange={(e) => set("department", e.target.value)}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.clearBtn} onClick={handleClear}>
            Clear All
          </button>
          <button className={styles.applyBtn} onClick={handleApply}>
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
