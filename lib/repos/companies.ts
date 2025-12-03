import { collection, doc, setDoc, getDoc, query, where, getDocs, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Company } from "@/types/models";

const COL = "companies";

export async function createCompany(data: Omit<Company, "id" | "createdAt">): Promise<string> {
  const ref = doc(collection(db, COL));
  const payload: Company = { id: ref.id, createdAt: Timestamp.now().toMillis(), ...data };
  await setDoc(ref, payload);
  return ref.id;
}

export async function getCompany(id: string): Promise<Company | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as Company) : null;
}

export async function listCompaniesByCnpj(cnpj: string): Promise<Company[]> {
  const q = query(collection(db, COL), where("cnpj", "==", cnpj));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Company);
}

