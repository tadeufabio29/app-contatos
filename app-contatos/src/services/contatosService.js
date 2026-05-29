import { db } from './firebaseConfig';
import { collection, addDoc, getDocs } from 'firebase/firestore';

export async function adicionarContato(nome, email) {
  await addDoc(collection(db, 'contatos'), {
    nome: nome,
    email: email,
  });
}

export async function listarContatos() {
  const snapshot = await getDocs(collection(db, 'contatos'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}