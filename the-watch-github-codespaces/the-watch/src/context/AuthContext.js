import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const sub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const ref = doc(db, 'users', u.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) setProfile(snap.data());
      } else setProfile(null);
    });
    return () => sub();
  }, []);

  const login = async ({ email, password }) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async ({ name, email, password, role }) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', cred.user.uid), {
      id: cred.user.uid,
      name, email,
      role: role || 'veteran',
      canPost: true, onDuty: false,
      vet_status: 'unverified',
      created_at: serverTimestamp()
    });
  };

  const logout = async () => { await signOut(auth); };

  return <AuthContext.Provider value={{ user, profile, login, register, logout, setProfile }}>{children}</AuthContext.Provider>;
}
export function useAuth(){ return useContext(AuthContext); }