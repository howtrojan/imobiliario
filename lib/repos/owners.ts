import { collection, doc, setDoc, getDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Proprietario } from "@/types/models";

const COL = "owners";

export async function createOwner(data: Omit<Proprietario, "id">): Promise<string> {
  const ref = doc(collection(db, COL));
  await setDoc(ref, { id: ref.id, ...data });
  return ref.id;
}

export async function getOwner(id: string): Promise<Proprietario | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as Proprietario) : null;
}

export async function listOwners(companyId: string): Promise<Proprietario[]> {
  const q = query(collection(db, COL), where("companyId", "==", companyId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Proprietario);
}

