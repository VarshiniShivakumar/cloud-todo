import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  updateDoc,
  doc
} from "firebase/firestore";
import { signOut } from "../firebaseAuth";
import TodoItem from "./TodoItem";

export default function TodoApp({ user }) {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // Fetch tasks in realtime
  useEffect(() => {
    const tasksRef = collection(db, "users", user.uid, "tasks");
    const q = query(tasksRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arr = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(arr);
    });

    return () => unsubscribe();
  }, [user]);

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const tasksRef = collection(db, "users", user.uid, "tasks");

    await addDoc(tasksRef, {
      title: taskInput.trim(),
      notes: "",
      completed: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    setTaskInput("");
  };

  // Toggle complete/incomplete
  const toggleTask = async (task) => {
    const ref = doc(db, "users", user.uid, "tasks", task.id);
    await updateDoc(ref, {
      completed: !task.completed,
      updatedAt: serverTimestamp()
    });
  };

  // Edit task title + notes
  const editTask = async (taskId, newTitle, newNotes) => {
    const ref = doc(db, "users", user.uid, "tasks", taskId);

    await updateDoc(ref, {
      title: newTitle,
      notes: newNotes,
      updatedAt: serverTimestamp()
    });
  };

  // Delete task
  const deleteTask = async (taskId) => {
    const ref = doc(db, "users", user.uid, "tasks", taskId);
    await deleteDoc(ref);
  };

  return (
    <div className="app">
      <header>
        <h1>Cloud TODO</h1>
        <div className="user-info">
          <span>{user.email}</span>
          <button onClick={signOut}>Sign Out</button>
        </div>
      </header>

      {/* Add task input */}
      <form onSubmit={addTask} className="add-form">
        <input
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Add new task..."
        />
        <button type="submit">Add</button>
      </form>

      {/* Task list */}
      <ul className="task-list">
        {tasks.map((t) => (
          <TodoItem
            key={t.id}
            task={t}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}   // 🔥 IMPORTANT
          />
        ))}
      </ul>
    </div>
  );
}
