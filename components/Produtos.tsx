import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface propProdutos {
  id: number;
  nome: string;
  valor: number;
  qtd: number;
  id_barraca: number;
  onDelete: (id: number) => void;
  onEditar?: () => void;
}

export default function Produto({
  id,
  nome,
  valor,
  qtd,
  id_barraca,
  onDelete,
  onEditar,
}: propProdutos) {
  return (
    <View style={styles.card}>
      <Text style={styles.codigo}>#{id}</Text>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.info}>Valor: R$ {valor.toFixed(2)}</Text>
      <Text style={styles.info}>Quantidade: {qtd}</Text>
      <Text style={styles.info}>Barraca: {id_barraca}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnExcluir} onPress={() => onDelete(id)}>
          <Text style={styles.txtBtn}>Excluir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnEditar} onPress={onEditar}>
          <Text style={styles.txtBtn}>Editar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f7f9fc',
    borderRadius: 15,
    padding: 20,
    marginVertical: 8,
    width: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  codigo: {
    fontSize: 14,
    color: '#7a7a7a',
    alignSelf: 'flex-end',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  btnExcluir: {
    backgroundColor: '#e63946',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginRight: 6,
    alignItems: 'center',
  },
  btnEditar: {
    backgroundColor: '#457b9d',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginLeft: 6,
    alignItems: 'center',
  },
  txtBtn: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
