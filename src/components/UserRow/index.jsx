import styles from "./UserRow.module.css";

const DEPT_COLORS = {
  Engineering: "#6366f1",
  Product: "#8b5cf6",
  Design: "#ec4899",
  Marketing: "#f59e0b",
  Sales: "#10b981",
  HR: "#06b6d4",
  Finance: "#f97316",
  Operations: "#84cc16",
  IT: "#3b82f6",
  Legal: "#ef4444",
};

export default function UserRow({ user, index, onEdit, onDelete }) {
  const color = DEPT_COLORS[user.department] || "#6366f1";
  const initials =
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();

  return (
    <tr className={styles.row} style={{ animationDelay: `${index * 0.04}s` }}>
      <td className={styles.td}>
        <span className={styles.id}>#{user.id}</span>
      </td>
      <td className={styles.td}>
        <div className={styles.nameCell}>
          <div
            className={styles.avatar}
            style={{
              background: `${color}22`,
              color,
              borderColor: `${color}44`,
            }}
          >
            {initials}
          </div>
          <span>{user.firstName}</span>
        </div>
      </td>
      <td className={styles.td}>{user.lastName}</td>
      <td className={styles.td}>
        <a href={`mailto:${user.email}`} className={styles.email}>
          {user.email}
        </a>
      </td>
      <td className={styles.td}>
        <span
          className={styles.dept}
          style={{ background: `${color}18`, color, borderColor: `${color}30` }}
        >
          {user.department}
        </span>
      </td>
      <td className={styles.td}>
        <div className={styles.actions}>
          <button
            className={styles.editBtn}
            onClick={() => onEdit(user)}
            title="Edit user"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M9.5 2.5a1.5 1.5 0 0 1 2.12 2.12L4.5 11.73 2 12l.27-2.5L9.5 2.5Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className={styles.deleteBtn}
            onClick={() => onDelete(user)}
            title="Delete user"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.7 7.5h6.6L11 4"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}
