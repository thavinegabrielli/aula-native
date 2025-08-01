import { StyleSheet, Image, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
  const [nome, atualizanome] = useState('Nome');
  const [Sobrenome, atualizaSobrenome] = useState('Sobrenome');
  const [email, atualizaEmail] = useState('exemplo@mail.com');
  const [telefone, atualizaTelefone] = useState('telefone');
  const [CPF, atualizaCPF] = useState('CPF');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CADASTRO PANDA</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
      source={require('@/assets/images/panda.png')} 
      />
    <Image
        style={{
          width: 10,
          height: 10
        }}
      />
      <TextInput
        style={{
          fontSize: 20
        }}
        value={nome}
        onChangeText={atualizanome}
      />
      <TextInput
        style={{
          fontSize: 20
        }}
        value={Sobrenome}
        onChangeText={atualizaSobrenome}
      />
      <TextInput
        style={{
          fontSize: 20
        }}
        value={CPF}
        onChangeText={atualizaCPF}
        inputMode='numeric'
      />
      <TextInput
        style={{
          fontSize: 20
        }}
        value={telefone}
        onChangeText={atualizaTelefone}
        inputMode='numeric'
      />
      <TextInput
        style={{
          fontSize: 20
        }}
        value={email}
        onChangeText={atualizaEmail}
        inputMode='email'
      />
      <Button
      title='ENVIAR'
      onPress={() => {alert(nome + '' + Sobrenome + CPF + telefone + email)}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
