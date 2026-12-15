"use client";

import { useActionState } from "react";
import { signIn } from "@/app/auth/actions";
import styles from "./AuthForm.module.css";

/** Formulaire de connexion (e-mail + mot de passe). */
export default function AuthForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <div className={`panel ${styles.card}`}>
      <h1 className="display">Se connecter</h1>

      <form action={action} className={styles.form}>
        {next && <input type="hidden" name="next" value={next} />}
        <label className="field">
          E-mail
          <input name="email" type="email" autoComplete="email" required defaultValue={state?.email} />
        </label>
        <label className="field">
          Mot de passe
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {state?.error && (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        )}
        <button type="submit" className="primary" disabled={pending}>
          {pending ? "Un instant…" : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
