import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const notesCollection = collection(db, "notes");

// Every query is scoped to the currently authenticated user's UID.
export async function getUserNotes(userId) {
  const notesQuery = query(
    notesCollection,
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(notesQuery);
  return snapshot.docs.map((noteDoc) => ({
    id: noteDoc.id,
    ...noteDoc.data(),
  }));
}

export async function createNote(userId, { title, content }) {
  return addDoc(notesCollection, {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  });
}

export async function editNote(noteId, { title, content }) {
  return updateDoc(doc(db, "notes", noteId), {
    title: title.trim(),
    content: content.trim(),
  });
}

export async function removeNote(noteId) {
  return deleteDoc(doc(db, "notes", noteId));
}
