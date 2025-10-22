import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import api from '../components/Api';

export default function EditarClientes() {
  type ClienteType = { id: number; nome: string; cpf: string; saldo: number };

  const route = useRoute();
  const { cliente } = route.params as { cliente: ClienteType };
  const navigation = useNavigation();

  const [id, setId] = useState(String(cliente?.id ?? ''));
  const [nome, setNome] = useState(cliente?.nome ?? '');
  const [cpf, setCpf] = useState(cliente?.cpf ?? '');
  const [saldo, setSaldo] = useState(String(cliente?.saldo ?? ''));

  const handleSalvar = async () => {
    if (!nome || !cpf || !saldo) {
      Alert.alert('Atenção', 'Preencha todos os campos antes de salvar!');
      return;
    }

    try {
      const resp = await api.put('clientes', {
        id: Number(id),
        nome,
        cpf,
        saldo: Number(saldo),
      });

      Alert.alert('Sucesso', resp.data.message || 'Cliente atualizado com sucesso!');
      navigation.navigate('ListarClientes' as never);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível editar o cliente. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/img/EditarCliente.png')} style={styles.img} />

      <Text style={styles.titulo}>Editar o cadastro do Cliente</Text>

      <TextInput
        placeholder="ID"
        value={id}
        editable={false}
        style={[styles.input, { backgroundColor: '#ddd' }]}
      />

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={styles.input}
      />

      <TextInput
        placeholder="Saldo"
        value={saldo}
        onChangeText={setSaldo}
        style={styles.input}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btn} onPress={handleSalvar}>
        <Text style={styles.txtBtn}>Salvar Alterações</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'whitesmoke',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#5e5e5eff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    width: '100%',
    backgroundColor: 'white',
  },
  btn: {
    backgroundColor: '#7100cc',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  txtBtn: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  img: {
    width: 100,
    height: 100,
    marginBottom: 30,
    alignItems: 'center',
  },
});
