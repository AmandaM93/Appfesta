import { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Cliente from '../components/Cliente';
import api from '../components/Api';

type ClienteType = { id: number; nome: string; cpf: string; saldo: number };

export default function ListarCliente() {
  const [cliente, setCliente] = useState<ClienteType[]>([]);
  const navigation = useNavigation();

  async function buscaClientes() {
    const response = await api.get('clientes');
    setCliente(response.data);
  }

  async function excluirCliente(id: number) {
    try {
      await api.delete(`clientes/${id}`);
      Alert.alert('Sucesso', 'Cliente excluído com sucesso!');
      setCliente(cliente.filter(c => c.id !== id));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o cliente');
    }
  }

  function editar(item: ClienteType) {
    navigation.navigate('EditarClientes' as never, { cliente: item } as never);
  }

  useEffect(() => {
    buscaClientes();
  }, []);

  return (
    <ImageBackground
      source={require('../assets/img/globoback.jpg')}
      style={styles.imgFundo}
      imageStyle={styles.opacityImage}
    >
      <View style={styles.container}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('CadClientes' as never)}>
          <Text style={styles.txtBtn}>Cadastrar Novo Cliente</Text>
        </TouchableOpacity>

        <Text style={styles.titulo}>Lista de Clientes</Text>

        <FlatList
          data={cliente}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Cliente
              nome={item.nome}
              cpf={item.cpf}
              saldo={item.saldo}
              id={item.id}
              onDelete={excluirCliente}
              onEditar={() => editar(item)}
            />
          )}
          contentContainerStyle={styles.lista}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, alignItems: 'center' },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: 'white',
    textDecorationLine: 'underline',
  },
  btn: {
    backgroundColor: '#3e9bdd',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginVertical: 10,
  },
  txtBtn: { color: 'white', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  lista: { paddingBottom: 20 },
  imgFundo: { flex: 1, width: '100%', justifyContent: 'center' },
  opacityImage: { opacity: 0.8 },
});
