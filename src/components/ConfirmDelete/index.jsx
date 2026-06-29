import styles from './ConfirmDelete.module.css';

export default function ConfirmDelete({ user, onConfirm, onCancel, loading }) {
  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className={styles.modal}>
        <div className={styles.iconWrap}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 10v6M14 19v1M5 23h18L14 5 5 23Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className={styles.title}>Delete User</h3>
        <p className={styles.body}>
          Are you sure you want to delete{' '}
          <strong>{user.firstName} {user.lastName}</strong>?
          This action cannot be undone.
        </p>
        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onCancel}>Keep User</button>
          <button className={styles.deleteBtn} onClick={onConfirm} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : 'Delete User'}
          </button>
        </div>
      </div>
    </div>
  );
}
