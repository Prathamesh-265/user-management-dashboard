import { useState, useEffect, useRef } from "react";
import { DEPARTMENTS } from "../../utils/constants";
import { validateForm } from "../../utils/validators";
import styles from "./UserForm.module.css";

const EMPTY = { firstName: "", lastName: "", email: "", department: "" };

export default function UserForm({ user, onSubmit, onClose, loading }) {
  const isEdit = Boolean(user);
  const [form, setForm] = useState(isEdit ? { ...user } : EMPTY);
  const [errors, setErrors] = useState({});
  const firstInput = useRef(null);

  useEffect(() => {
    setTimeout(() => firstInput.current?.focus(), 100);
  }, []);

  const set = (key, val) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSubmit = () => {
    const errs = validateForm(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  };

  return (
    <div
      className={styles.overlay}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.modal}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>
              {isEdit ? "Edit User" : "Add New User"}
            </h2>
            <p className={styles.subtitle}>
              {isEdit
                ? `Editing ${user.firstName} ${user.lastName}`
                : "Fill in the details below"}
            </p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="m3 3 12 12M15 3 3 15"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.row}>
            {/* First Name */}
            <div className={styles.field}>
              <label className={styles.label}>First Name</label>
              <input
                ref={firstInput}
                className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
                type="text"
                placeholder="Enter first name…"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmit();
                }}
              />
              {errors.firstName && (
                <span className={styles.errorMsg}>{errors.firstName}</span>
              )}
            </div>

            {/* Last Name */}
            <div className={styles.field}>
              <label className={styles.label}>Last Name</label>
              <input
                className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
                type="text"
                placeholder="Enter last name…"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmit();
                }}
              />
              {errors.lastName && (
                <span className={styles.errorMsg}>{errors.lastName}</span>
              )}
            </div>
          </div>

          {/* Email */}
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input
              className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
              type="email"
              placeholder="Enter email…"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
            />
            {errors.email && (
              <span className={styles.errorMsg}>{errors.email}</span>
            )}
          </div>

          {/* Department */}
          <div className={styles.field}>
            <label className={styles.label}>Department</label>
            <select
              className={`${styles.input} ${errors.department ? styles.inputError : ""}`}
              value={form.department}
              onChange={(e) => set("department", e.target.value)}
            >
              <option value="">Select department…</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.department && (
              <span className={styles.errorMsg}>{errors.department}</span>
            )}
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <span className={styles.spinner} />
            ) : isEdit ? (
              "Save Changes"
            ) : (
              "Add User"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
