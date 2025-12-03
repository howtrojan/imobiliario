import { collection, doc, setDoc, getDoc, query, where, getDocs, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Charge, Payout } from "@/types/models";

const CHARGES = "charges";
const PAYOUTS = "payouts";

export async function createCharge(data: Omit<Charge, "id">): Promise<string> {
  const ref = doc(collection(db, CHARGES));
  await setDoc(ref, { id: ref.id, ...data });
  return ref.id;
}

export async function markChargePaid(id: string, payload: Partial<Charge>) {
  await updateDoc(doc(db, CHARGES, id), { ...payload, status: "Pago" });
}

export async function listPendingCharges(companyId: string): Promise<Charge[]> {
  const q = query(collection(db, CHARGES), where("companyId", "==", companyId), where("status", "==", "Pendente"));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Charge);
}

export async function listChargesForTenant(companyId: string, tenantId: string): Promise<Charge[]> {
  const q = query(collection(db, CHARGES), where("companyId", "==", companyId), where("tenantId", "==", tenantId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Charge);
}

export async function listChargesByOwner(companyId: string, ownerId: string): Promise<Charge[]> {
  const q = query(collection(db, CHARGES), where("companyId", "==", companyId), where("ownerId", "==", ownerId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Charge);
}

export async function createPayout(data: Omit<Payout, "id">): Promise<string> {
  const ref = doc(collection(db, PAYOUTS));
  await setDoc(ref, { id: ref.id, ...data });
  return ref.id;
}

export async function listPayoutsByOwner(companyId: string, ownerId: string): Promise<Payout[]> {
  const q = query(collection(db, PAYOUTS), where("companyId", "==", companyId), where("ownerId", "==", ownerId));
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => d.data() as Payout);
}
