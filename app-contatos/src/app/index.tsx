import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { adicionarContato } from '../services/contatosService';

export default function App() {
  const [contatos, setContatos] = useState<any[]>([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(resposta => resposta.json())
      .then(async (dados) => {
        setContatos(dados);
        for (const contato of dados) {
          await adicionarContato(contato.name, contato.email);
        }
      });
  }, []);

  async function salvar() {
    if (!nome || !email) {
      Alert.alert('Atenção', 'Preencha todos os campos!');
      return;
    }
    await adicionarContato(nome, email);
    setContatos(atual => [...atual, { id: Date.now(), name: nome, email: email }]);
    Alert.alert('✅ Sucesso', 'Contato salvo com sucesso!');
    setNome('');
    setEmail('');
  }

  return (
    <View style={estilos.container}>
      <View style={estilos.header}>
        <Text style={estilos.headerTexto}>📱 ContactsApp</Text>
        <Text style={estilos.headerSub}>Gerencie seus contatos</Text>
      </View>

      <View style={estilos.formulario}>
        <Text style={estilos.sectionTitulo}>Novo Contato</Text>
        <TextInput
          style={estilos.input}
          placeholder="👤  Nome completo"
          placeholderTextColor="#aaa"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={estilos.input}
          placeholder="✉️  Email"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TouchableOpacity style={estilos.botao} onPress={salvar}>
          <Text style={estilos.botaoTexto}>+ Salvar Contato</Text>
        </TouchableOpacity>
      </View>

      <Text style={estilos.sectionTitulo}>Lista de Contatos</Text>
      <FlatList
        data={contatos}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: { item: any }) => (
          <View style={estilos.card}>
            <View style={estilos.avatar}>
              <Text style={estilos.avatarTexto}>{item.name.charAt(0)}</Text>
            </View>
            <View>
              <Text style={estilos.nome}>{item.name}</Text>
              <Text style={estilos.email}>{item.email}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { backgroundColor: '#2563eb', padding: 30, paddingTop: 50, marginBottom: 20 },
  headerTexto: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 14, color: '#bfdbfe', marginTop: 4 },
  formulario: { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16, elevation: 3 },
  sectionTitulo: { fontSize: 16, fontWeight: 'bold', color: '#1e3a5f', marginLeft: 16, marginBottom: 10 },
  input: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', padding: 14, borderRadius: 10, marginBottom: 10, fontSize: 14, color: '#333' },
  botao: { backgroundColor: '#2563eb', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10, padding: 14, borderRadius: 14, elevation: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarTexto: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  nome: { fontSize: 15, fontWeight: 'bold', color: '#1e293b' },
  email: { fontSize: 13, color: '#64748b', marginTop: 2 },
});