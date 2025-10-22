import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import api from '../components/Api';

export default function EditarUsuarios() {
  type UsuarioType = { id: number; nome: string; login: string; senha: string };

  const route = useRoute();
  const { usuario } = route.params as { usuario: UsuarioType };
  const navigation = useNavigation();

  const [id, setId] = useState(String(usuario?.id ?? ''));
  const [nome, setNome] = useState(usuario?.nome ?? '');
  const [login, setLogin] = useState(usuario?.login ?? '');
  const [senha, setSenha] = useState(usuario?.senha ?? '');

  const handleSalvar = async () => {
    if (!nome || !login || !senha) {
      Alert.alert('Atenção', 'Todos os campos são obrigatórios!');
      return;
    }

    try {
      const resp = await api.put('usuarios', {  // ajuste para plural
        id: Number(id),
        nome,
        login,
        senha,
      });

      Alert.alert('Sucesso', resp.data.message || 'Usuário atualizado!');
      navigation.navigate('ListarUsuarios' as never);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível editar o usuário.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/img/EditarUSU.jpg')} style={styles.img} />

      <Text style={styles.titulo}>Editar o cadastro do Usuário</Text>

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
        placeholder="Login"
        value={login}
        onChangeText={setLogin}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
        secureTextEntry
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
