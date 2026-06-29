import styles from "./Header.module.css";

export default function Header({ userCount, onAddUser }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logoMark}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect
                x="2"
                y="2"
                width="7"
                height="7"
                rx="2"
                fill="currentColor"
                opacity="0.9"
              />
              <rect
                x="11"
                y="2"
                width="7"
                height="7"
                rx="2"
                fill="currentColor"
                opacity="0.5"
              />
              <rect
                x="2"
                y="11"
                width="7"
                height="7"
                rx="2"
                fill="currentColor"
                opacity="0.5"
              />
              <rect
                x="11"
                y="11"
                width="7"
                height="7"
                rx="2"
                fill="currentColor"
                opacity="0.9"
              />
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>UserBase</h1>
            <p className={styles.subtitle}>Management Dashboard</p>
          </div>
        </div>

        <div className={styles.right}>
          {userCount !== undefined && (
            <div className={styles.badge}>
              <span className={styles.dot} />
              <span>{userCount} users</span>
            </div>
          )}
          <button className={styles.addBtn} onClick={onAddUser}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Add User
          </button>
        </div>
      </div>
    </header>
  );
}
