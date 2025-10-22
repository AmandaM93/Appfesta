import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../components/Api';

export default function CadUsuarios() {
  const [nome, setNome] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  const navigation = useNavigation();

  const handleCadastro = async () => {
    if (!nome || !login || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos antes de cadastrar!');
      return;
    }

    try {
      const resp = await api.post('usuarios', {
        nome,
        login,
        senha,
      });

      Alert.alert('Sucesso', resp.data.message || 'Usuário cadastrado com sucesso!');
      navigation.navigate('ListarUsuarios' as never);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível cadastrar o usuário. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/img/CadUsua.png')} style={styles.img} />

      <Text style={styles.titulo}>Cadastrar Novo Usuário</Text>

      <TextInput
        placeholder="Digite seu nome..."
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite seu login..."
        value={login}
        onChangeText={setLogin}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite sua senha..."
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true} // oculta senha por segurança
        style={styles.input}
      />

      <TouchableOpacity style={styles.btn} onPress={handleCadastro}>
        <Text style={styles.txtBtn}>Cadastrar</Text>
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
