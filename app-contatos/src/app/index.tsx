import { useEffect, useState } from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';

export default function App() {
  const [contatos, setContatos] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(resposta => resposta.json())
      .then(dados => setContatos(dados));
  }, []);

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>📋 Contatos</Text>
      <FlatList
        data={contatos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.nome}>{item.name}</Text>
            <Text style={estilos.email}>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10 },
  nome: { fontSize: 16, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#666' },
});