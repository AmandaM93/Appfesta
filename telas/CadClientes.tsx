import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../components/Api';

export default function CadCliente() {
  const [nome, setNome] = useState('');
  const [cpf, setCPF] = useState('');
  const [saldo, setSaldo] = useState('');

  const navigation = useNavigation();

  const handleCadastrar = async () => {
    try {
      const resp = await api.post('clientes', {
        nome: nome,
        cpf: cpf,
        saldo: saldo,
      });

      alert(JSON.stringify(resp.data.message));
      navigation.navigate('ListarClientes' as never);
    } catch {
      alert('Erro ao cadastrar cliente');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastrar Novo Cliente</Text>

      <TextInput
        placeholder="Digite seu Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite seu CPF"
        value={cpf}
        onChangeText={setCPF}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite o Saldo"
        value={saldo}
        onChangeText={setSaldo}
        style={styles.input}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btn} onPress={handleCadastrar}>
        <Text style={styles.txtBtn}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#f7f9fc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#c0c0c0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    width: '100%',
    backgroundColor: '#fff',
    fontSize: 16,
  },
  btn: {
    backgroundColor: '#457b9d',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
    elevation: 3,
  },
  txtBtn: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
