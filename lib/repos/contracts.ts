import { collection, doc, setDoc, getDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { ContratoLocacao } from "@/types/models";

const COL = "contracts";

export async function createContract(data: Omit<ContratoLocacao, "id">): Promise<string> {
  const ref = doc(collection(db, COL));
  await setDoc(ref, { id: ref.id, ...data });
  return ref.id;
}

export async function getContract(id: string): Promise<ContratoLocacao | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? (snap.data() as ContratoLocacao) : null;
}

export async function listActiveContracts(companyId: string): Promise<ContratoLocacao[]> {
  const q = query(collection(db, COL), where("companyId", "==", companyId), where("status", "==", "ativo"));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as ContratoLocacao);
}

