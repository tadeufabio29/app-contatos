import { db } from './firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export async function adicionarContato(nome, email) {
  await addDoc(collection(db, 'contatos'), {
    nome: nome,
    email: email,
  });
}