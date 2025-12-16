import React, { useState, useEffect } from "react";
import { db } from "../firebase"; 
import { 
  collection, addDoc, getDocs, updateDoc, deleteDoc, doc 
} from "firebase/firestore";

import UserForm from "./UserForm";
import UserCard from "./UserCard";
import styles from "../styles/styles";

export default function UserDashboard() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [editingId, setEditingId] = useState(null);

  const usersCollection = collection(db, "users");

  // 🟣 Cargar usuarios desde Firestore cuando la app inicia
  const loadUsers = async () => {
    const data = await getDocs(usersCollection);
    setUsers(data.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // 🟢 Crear o actualizar usuario
  const handleSubmit = async () => {
    if (!formData.name || !formData.email) {
      alert("Nombre y correo son obligatorios.");
      return;
    }

    if (editingId) {
      // ✏️ Actualizar
      const userDoc = doc(db, "users", editingId);
      await updateDoc(userDoc, formData);
    } else {
      // ➕ Agregar
      await addDoc(usersCollection, formData);
    }

    setFormData({ name: "", email: "", phone: "" });
    setEditingId(null);
    loadUsers();
  };

  // ✏️ Editar usuario
  const handleEdit = (user) => {
    setFormData(user);
    setEditingId(user.id);
  };

  // 🗑️ Borrar usuario
  const handleDelete = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    loadUsers();
  };

  // 🧹 Limpiar todo
  const handleResetAll = async () => {
    const usersSnapshot = await getDocs(usersCollection);
    usersSnapshot.forEach(async (document) => {
      await deleteDoc(doc(db, "users", document.id));
    });
    loadUsers();
  };

  return (
    <div style={styles.container}>
      <UserForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        onCancel={() => { setEditingId(null); setFormData({ name: "", email: "", phone: "" }); }}
        editingId={editingId}
        usersLength={users.length}
        onReset={handleResetAll}
      />

      <div style={styles.userList}>
        {users.length === 0 ? (
          <p style={styles.emptyState}>No hay usuarios aún... agrega uno 💖</p>
        ) : (
          users.map((user) => (
            <UserCard 
              key={user.id} 
              user={user} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
            />
          ))
        )}
      </div>
    </div>
  );
}
