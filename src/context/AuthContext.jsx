import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/utils";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};

    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
      })
      .catch((error) => {
        console.error("Could not initialize persistent authentication:", error);
        setLoading(false);
      });

    return () => unsubscribe();
  }, []);

  async function register(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    if (!isInstitutionalEmail(normalizedEmail)) {
      throw new Error("Use your institutional email ending in @ac.bd (for example, student@iiuc.ac.bd).");
    }

    const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
    await sendEmailVerification(credential.user);
    await signOut(auth);
    return true;
  }

  async function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    if (!isInstitutionalEmail(normalizedEmail)) {
      throw new Error("Only institutional @ac.bd email addresses are allowed.");
    }

    const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);

    if (!credential.user.emailVerified) {
      await signOut(auth);
      throw new Error("Your email is not verified yet. Open the verification link sent to your inbox, then log in again.");
    }

    return credential.user;
  }

  async function logout() {
    await signOut(auth);
  }

  const value = useMemo(
    () => ({ user, loading, register, login, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
