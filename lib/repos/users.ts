import { collection, doc, setDoc, getDoc, query, where, getDocs, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { UserProfile } from "@/types/models";

const COL = "users";

export async function createUserProfile(data: Omit<UserProfile, "id" | "createdAt">): Promise<string> {
  const ref = doc(collection(db, COL));
  const payload: UserProfile = { id: ref.id, createdAt: Timestamp.now().toMillis(), ...data };
  await setDoc(ref, payload);
  return ref.id;
}

export async function getUserProfile(id: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function listUsersByCompany(companyId: string): Promise<UserProfile[]> {
  const q = query(collection(db, COL), where("companyId", "==", companyId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as UserProfile);
}

