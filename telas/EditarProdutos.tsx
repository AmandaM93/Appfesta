import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import api from '../components/Api';

export default function EditarProdutos() {
  type ProdutosType = { id: number; nome: string; valor: string; qtd: number; id_barraca: number };

  const route = useRoute();
  const { produto } = route.params as { produto: ProdutosType };
  const navigation = useNavigation();

  const [id, setId] = useState(String(produto?.id ?? ''));
  const [nome, setNome] = useState(produto?.nome ?? '');
  const [valor, setValor] = useState(String(produto?.valor ?? ''));
  const [qtd, setQtd] = useState(String(produto?.qtd ?? ''));
  const [id_barraca, setId_Barraca] = useState(String(produto?.id_barraca ?? ''));

  const handleSalvar = async () => {
    try {
      const resp = await api.put('produtos', {
        id: Number(id),
        nome,
        valor: parseFloat(valor),
        qtd: Number(qtd),
        id_barraca: Number(id_barraca),
      });

      Alert.alert('Sucesso', resp.data.message || 'Produto atualizado com sucesso!');
      navigation.navigate('ListarProdutos' as never);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível editar o produto.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/img/EditarProd.jpg')} style={styles.img} />

      <Text style={styles.titulo}>Editar o cadastro do Produto</Text>

      <TextInput
        placeholder="ID"
        value={id}
        editable={false}
        style={[styles.input, { backgroundColor: '#ddd' }]}
      />

      <TextInput
        placeholder="Nome do Produto"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Quantidade"
        value={qtd}
        onChangeText={setQtd}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="ID da Barraca"
        value={id_barraca}
        onChangeText={setId_Barraca}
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
    width: '100%',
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
