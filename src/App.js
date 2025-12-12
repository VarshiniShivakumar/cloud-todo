// src/App.jsx
import React, { useEffect, useState } from "react";
import { subscribeToAuth } from "./firebaseAuth";
import AuthForm from "./components/AuthForm";
import TodoApp from "./components/TodoApp";
import "./styles.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToAuth((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) return <div className="center">Loading...</div>;

  return user ? <TodoApp user={user} /> : <AuthForm />;
}

export default App;
