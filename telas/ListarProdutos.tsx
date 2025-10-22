import { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Produtos from '../components/Produtos';
import api from '../components/Api';

type ProdutoType = { 
  id: number, 
  nome: string, 
  valor: number, 
  qtd: number, 
  id_barraca: number 
};

export default function ListarProdutos() {
  const [produtos, setProdutos] = useState<ProdutoType[]>([]);
  const navigation = useNavigation();

  // Buscar produtos da API
  async function buscaProdutos() {
    try {
      const response = await api.get('produtos');
      setProdutos(response.data);
    } catch {
      Alert.alert('Erro', 'Não foi possível buscar os produtos');
    }
  }

  // Excluir produto
  async function excluirProduto(id: number) {
    try {
      await api.delete(`produtos/${id}`);
      Alert.alert('Sucesso', 'Produto excluído com sucesso!');
      setProdutos(produtos.filter(p => p.id !== id));
    } catch {
      Alert.alert('Erro', 'Não foi possível excluir o produto');
    }
  }

  // Navegar para editar
  function editarProduto(item: ProdutoType) {
    navigation.navigate('EditarProdutos' as never, { produto: item } as never);
  }

  useEffect(() => {
    buscaProdutos();
  }, []);

  return (
    <ImageBackground
      source={require('../assets/img/globoback.jpg')}
      style={styles.imgFundo}
      imageStyle={{ opacity: 0.8 }}
    >
      <View style={styles.bloco}>
        <TouchableOpacity 
          style={styles.btn}
          onPress={() => navigation.navigate('CadProdutos' as never)}
        >
          <Text style={styles.txtBtn}>Cadastrar Novo Produto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.titulo}>Lista de Produtos</Text>

        <FlatList 
          data={produtos}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Produtos
              id={item.id}
              nome={item.nome}
              valor={item.valor}
              qtd={item.qtd}
              id_barraca={item.id_barraca}
              onDelete={excluirProduto}
              onEditar={() => editarProduto(item)}
            />
          )}
          contentContainerStyle={{ paddingBottom: 20, alignItems: 'center' }}
          style={{ width: '90%', flex: 1 }}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imgFundo: {
    flex: 1,
    width: '100%',
    paddingTop: 20,
    alignItems: 'center',
  },
  bloco: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textDecorationLine: 'underline',
    marginBottom: 10,
    textAlign: 'center',
  },
  btn: {
    backgroundColor: '#3e9bddff',
    width: '80%',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 10,
  },
  txtBtn: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
