// Owner: Manya - table wiring | Priyanshi - add, edit, delete, undo

import { useEffect, useRef, useState } from "react";
import UserTable from "../components/UserTable.jsx";
import UserForm from "../components/UserForm.jsx";
import { useStore } from "../store/useStore.js";
import { useToast } from "../context/ToastContext.jsx";

const columns = [
  { key: "id", label: "ID" },
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "email", label: "Email" },
  { key: "age", label: "Age" },
  { key: "gender", label: "Gender" },
  { key: "role", label: "Role" },
];

const quickFilters = [
  { field: "role", label: "Role", options: ["admin", "viewer"] },
  { field: "gender", label: "Gender", options: ["male", "female"] },
];

const UNDO_WINDOW_MS = 5000;

export default function Users({ setPageName, role }) {
  useEffect(() => {
    setPageName("Users");
  }, [setPageName]);

  const users = useStore((s) => s.users);
  const addUser = useStore((s) => s.addUser);
  const updateUser = useStore((s) => s.updateUser);
  const removeUser = useStore((s) => s.removeUser);
  const restoreUser = useStore((s) => s.restoreUser);
  const toast = useToast();
  const [editingUser, setEditingUser] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [pendingDelete, setPendingDelete] = useState(null);
  const undoTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  function handleSaveEdit(updatedUser) {
    updateUser(updatedUser);
    setEditingUser(null);
    toast("User updated");
  }

  function handleSaveNew(newUser) {
    addUser(newUser);
    setShowAddForm(false);
    toast("User added");
  }

  function handleDelete(row) {
    const index = users.findIndex((u) => u.id === row.id);
    removeUser(row.id);

    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => setPendingDelete(null), UNDO_WINDOW_MS);
    setPendingDelete({ user: row, index });
  }

  function handleUndoDelete() {
    if (!pendingDelete) return;
    clearTimeout(undoTimerRef.current);
    restoreUser(pendingDelete.user, pendingDelete.index);
    setPendingDelete(null);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Users</h2>
          <p className="page-sub">{users.length} people on campus. Search, filter, edit and export.</p>
        </div>
        {role === "admin" && (
          <button className="btn btn--primary" onClick={() => setShowAddForm(true)}>
            + Add user
          </button>
        )}
      </div>

      <UserTable
        columns={columns}
        rows={users}
        onEdit={(row) => setEditingUser(row)}
        onDelete={role === "admin" ? handleDelete : undefined}
        quickFilters={quickFilters}
        pauseHighlightClear={Boolean(editingUser || showAddForm)}
      />

      {editingUser && (
        <UserForm
          initialUser={editingUser}
          onCancel={() => setEditingUser(null)}
          onSave={handleSaveEdit}
        />
      )}

      {showAddForm && (
        <UserForm onCancel={() => setShowAddForm(false)} onSave={handleSaveNew} />
      )}

      
      {pendingDelete && (
        <div className="toast" role="status">
          <span>
            User <strong>{pendingDelete.user.firstName} {pendingDelete.user.lastName}</strong> removed.
          </span>
          <button className="toast__undo" onClick={handleUndoDelete}>
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
