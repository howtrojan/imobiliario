import { collection, doc, setDoc, getDoc, query, where, getDocs, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Imovel } from "@/types/models";

const COL = "properties";

export async function createProperty(data: Omit<Imovel, "id" | "dataCadastro">): Promise<string> {
  const ref = doc(collection(db, COL));
  const payload: Imovel = { id: ref.id, dataCadastro: Timestamp.now().toMillis(), ...data };
  await setDoc(ref, payload);
  return ref.id;
}

export async function getProperty(id: string): Promise<Imovel | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as Imovel) : null;
}

export async function listProperties(companyId: string, status?: Imovel["status"]): Promise<Imovel[]> {
  const constraints = [where("companyId", "==", companyId)];
  const q = query(collection(db, COL), ...constraints);
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Imovel);
}

