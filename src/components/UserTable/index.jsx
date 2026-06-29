import UserRow from "../UserRow";
import styles from "./UserTable.module.css";

const SORT_FIELDS = ["firstName", "lastName", "email", "department"];

export default function UserTable({
  users,
  sortField,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
  loading,
}) {
  const SortIcon = ({ field }) => {
    const active = sortField === field;
    return (
      <span className={`${styles.sortIcon} ${active ? styles.sortActive : ""}`}>
        {active ? (sortOrder === "asc" ? "↑" : "↓") : "↕"}
      </span>
    );
  };

  if (loading) {
    return (
      <div className={styles.skeletonWrap}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className={styles.skeletonRow}
            style={{ animationDelay: `${i * 0.06}s` }}
          />
        ))}
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className={styles.empty}>
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          opacity="0.3"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M17 24h14M24 17v14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <p>No users match your criteria.</p>
        <span>Try adjusting your search or filters.</span>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th} style={{ width: 56 }}>
              ID
            </th>
            {SORT_FIELDS.map((f) => (
              <th
                key={f}
                className={`${styles.th} ${styles.sortable}`}
                onClick={() => onSort(f)}
              >
                <span className={styles.thInner}>
                  {f === "firstName"
                    ? "First Name"
                    : f === "lastName"
                      ? "Last Name"
                      : f.charAt(0).toUpperCase() + f.slice(1)}
                  <SortIcon field={f} />
                </span>
              </th>
            ))}
            <th className={styles.th} style={{ width: 120 }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <UserRow
              key={user.id}
              user={user}
              index={idx}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
