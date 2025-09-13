import React, { useState, useEffect } from 'react';
import { Text, View, FlatList } from 'react-native';
import estilo from './components/estilo';

const request = async (callback) => {
  const response = await fetch('https://api.animechan.io/v1/quotes');
  const parsed = await response.json();
  callback(parsed.data); 
};

export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros);
  }, []);

  return (
    <View style={estilo.container}>
      <Text style={estilo.superior}>Anime Chan</Text>

      <Text style={estilo.titulo1}>Anime</Text>

      <FlatList
        data={registros}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) =>
          <Text style={estilo.item}>
            <Text>Frase: {item.content}{'\n'}</Text>
            <Text>Anime: {item.anime.name}{'\n'}</Text>
            <Text>Nome alternativo: {item.anime.altName ?? 'N/A'}{'\n'}</Text>
            <Text>Personagem: {item.character.name}{'\n'}</Text>
          </Text>
        }
      />
    </View>
  );
};
