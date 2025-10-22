import { StyleSheet, Text, View, TouchableOpacity, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  const buttons = [
    { label: 'Clientes', color: 'purple', screen: 'ListarClientes' },
    { label: 'Usuários', color: 'blue', screen: 'ListarUsuarios' },
    { label: 'Produtos', color: 'orange', screen: 'ListarProdutos' }, // Corrigido typo 'Protudos'
  ];

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/img/globo02.jpg')}
        style={styles.imgFundo}
      >
        <View style={styles.overlay} />

        <Text style={styles.titulo}>Gerenciador Festas</Text>

        <View style={styles.btnContainer}>
          {buttons.map((btn, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.btn, { backgroundColor: btn.color }]}
              onPress={() => navigation.navigate(btn.screen as never)}
            >
              <Text style={styles.btnText}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  imgFundo: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  titulo: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 50,
    zIndex: 1,
  },
  btnContainer: {
    width: '80%',
    alignItems: 'center',
    zIndex: 1,
  },
  btn: {
    width: '100%',
    padding: 15,
    marginVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 25,
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
