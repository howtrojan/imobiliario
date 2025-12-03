import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export async function uploadFiles(paths: string, files: File[]): Promise<string[]> {
  const urls: string[] = [];
  for (const file of files) {
    const fileRef = ref(storage, `${paths}/${crypto.randomUUID()}-${file.name}`);
    const snap = await uploadBytes(fileRef, file);
    const url = await getDownloadURL(snap.ref);
    urls.push(url);
  }
  return urls;
}

