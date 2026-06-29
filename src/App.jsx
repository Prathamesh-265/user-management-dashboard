import { useState, useMemo, useCallback } from "react";
import { createUser, updateUser, deleteUser } from "./api/userService";
import { useUsers } from "./hooks/useUsers";
import { generateId, withLoading } from "./utils/helpers";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterPopup from "./components/FilterPopup";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import ConfirmDelete from "./components/ConfirmDelete";
import Toast from "./components/Toast";
import styles from "./App.module.css";

const EMPTY_FILTERS = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
};

export default function App() {
  const { users, setUsers, loading, error, setError } = useUsers();

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showFilter, setShowFilter] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => setToast({ message, type });

  // Applies search, filters, and sort in sequence to the raw user list
  const processedUsers = useMemo(() => {
    let list = [...users];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q),
      );
    }

    Object.entries(filters).forEach(([key, val]) => {
      if (val.trim()) {
        list = list.filter((u) =>
          (u[key] || "").toLowerCase().includes(val.toLowerCase()),
        );
      }
    });

    list.sort((a, b) => {
      const va = (a[sortField] || "").toString().toLowerCase();
      const vb = (b[sortField] || "").toString().toLowerCase();
      return sortOrder === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
    });

    return list;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  // Cuts the processed list down to just the current page
  const visibleUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedUsers.slice(start, start + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  const activeFiltersCount = useMemo(
    () => Object.values(filters).filter((v) => v.trim()).length,
    [filters],
  );

  const handleSort = useCallback((field) => {
    setSortField((prev) => {
      if (prev === field) setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
      else setSortOrder("asc");
      return field;
    });
    setCurrentPage(1);
  }, []);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };
  const handleFilterApply = (f) => {
    setFilters(f);
    setCurrentPage(1);
  };

  const handleAdd = (formData) =>
    withLoading(
      setFormLoading,
      async () => {
        await createUser(formData);
        setUsers((prev) => [{ ...formData, id: generateId() }, ...prev]);
        setShowAdd(false);
        showToast(
          `${formData.firstName} ${formData.lastName} added successfully`,
        );
      },
      () => showToast("Failed to add user. Please try again.", "error"),
    );

  const handleEdit = (formData) =>
    withLoading(
      setFormLoading,
      async () => {
        await updateUser(editUser.id, formData);
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editUser.id ? { ...formData, id: editUser.id } : u,
          ),
        );
        setEditUser(null);
        showToast(
          `${formData.firstName} ${formData.lastName} updated successfully`,
        );
      },
      () => showToast("Failed to update user. Please try again.", "error"),
    );

  const handleDelete = () =>
    withLoading(
      setFormLoading,
      async () => {
        await deleteUser(deleteTarget.id);
        setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        const name = `${deleteTarget.firstName} ${deleteTarget.lastName}`;
        setDeleteTarget(null);
        showToast(`${name} deleted`);
      },
      () => showToast("Failed to delete user. Please try again.", "error"),
    );

  return (
    <div className={styles.app}>
      <Header userCount={users.length} onAddUser={() => setShowAdd(true)} />

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.topBar}>
            <div className={styles.topLeft}>
              <h2 className={styles.pageTitle}>All Users</h2>
              <span className={styles.resultCount}>
                {processedUsers.length} result
                {processedUsers.length !== 1 ? "s" : ""}
              </span>
            </div>
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              onFilterClick={() => setShowFilter((v) => !v)}
              activeFiltersCount={activeFiltersCount}
            />
          </div>

          {error && (
            <div className={styles.errorBanner}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M8 5v4M8 11v1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              {error}
              <button
                onClick={() => setError(null)}
                className={styles.dismissBtn}
              >
                Dismiss
              </button>
            </div>
          )}

          <UserTable
            users={visibleUsers}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={setEditUser}
            onDelete={setDeleteTarget}
            loading={loading}
          />

          {!loading && processedUsers.length > 0 && (
            <Pagination
              currentPage={currentPage}
              pageSize={pageSize}
              totalCount={processedUsers.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
            />
          )}
        </div>
      </main>

      {showFilter && (
        <FilterPopup
          filters={filters}
          onApply={handleFilterApply}
          onClose={() => setShowFilter(false)}
        />
      )}

      {showAdd && (
        <UserForm
          user={null}
          onSubmit={handleAdd}
          onClose={() => setShowAdd(false)}
          loading={formLoading}
        />
      )}

      {editUser && (
        <UserForm
          user={editUser}
          onSubmit={handleEdit}
          onClose={() => setEditUser(null)}
          loading={formLoading}
        />
      )}

      {deleteTarget && (
        <ConfirmDelete
          user={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={formLoading}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
