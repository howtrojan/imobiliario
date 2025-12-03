import { collection, doc, setDoc, getDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Inquilino } from "@/types/models";

const COL = "tenants";

export async function createTenant(data: Omit<Inquilino, "id">): Promise<string> {
  const ref = doc(collection(db, COL));
  await setDoc(ref, { id: ref.id, ...data });
  return ref.id;
}

export async function getTenant(id: string): Promise<Inquilino | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as Inquilino) : null;
}

export async function listTenants(companyId: string): Promise<Inquilino[]> {
  const q = query(collection(db, COL), where("companyId", "==", companyId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Inquilino);
}

