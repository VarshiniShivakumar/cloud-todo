// src/components/AuthForm.jsx
import React, { useState } from "react";
import { signUp, signIn } from "../firebaseAuth";

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isSignUp) {
        await signUp(email, password);
      } else {
        await signIn(email, password);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card">
      <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">{isSignUp ? "Create account" : "Sign in"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        {isSignUp ? "Already have an account?" : "New here?"}{" "}
        <button className="link-btn" onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp ? "Sign in" : "Create account"}
        </button>
      </p>
    </div>
  );
}
