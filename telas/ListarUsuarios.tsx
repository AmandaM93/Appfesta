import { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import api from '../components/Api';
import Usuario from '../components/Usuario';

type UsuarioType = { 
  id: number, 
  nome: string, 
  login: string, 
  senha: string 
};

export default function ListarUsuario() {
  const [usuarios, setUsuarios] = useState<UsuarioType[]>([]);
  const navigation = useNavigation();

  // Buscar usuários
  async function buscaUsuarios() {
    try {
      const response = await api.get('usuarios');
      setUsuarios(response.data);
    } catch {
      Alert.alert('Erro', 'Não foi possível buscar os usuários');
    }
  }

  // Excluir usuário
  async function excluirUsuario(id: number) {
    try {
      await api.delete(`usuarios/${id}`);
      Alert.alert('Sucesso', 'Usuário excluído com sucesso!');
      setUsuarios(usuarios.filter(u => u.id !== id));
    } catch {
      Alert.alert('Erro', 'Não foi possível excluir o usuário');
    }
  }

  // Navegar para editar
  function editarUsuario(item: UsuarioType) {
    navigation.navigate('EditarUsuarios' as never, { usuario: item } as never);
  }

  useEffect(() => {
    buscaUsuarios();
  }, []);

  return (
    <ImageBackground
      source={require('../assets/img/UsuBack.jpg')}
      style={styles.imgFundo}
      imageStyle={{ opacity: 0.8 }}
    >
      <View style={styles.bloco}>
        <TouchableOpacity 
          style={styles.btn}
          onPress={() => navigation.navigate('CadUsuarios' as never)}
        >
          <Text style={styles.txtBtn}>Cadastrar Novo Usuário</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.titulo}>Lista de Usuários</Text>

        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Usuario
              id={item.id}
              nome={item.nome}
              login={item.login}
              senha={item.senha}
              onDelete={excluirUsuario}
              onEditar={() => editarUsuario(item)}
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
