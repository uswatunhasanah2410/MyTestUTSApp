import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Halo, saya Syafitri Uswatun Hasanah
      </Text>
      <Text style={styles.nim}>NIM: 2405102025</Text>

      {/* Gambar dari URL online */}
      <Image
        source={{
          uri: 'https://image.idntimes.com/post/20200822/sibnuardi-20200823-045059-0-b6bf331e634450d175c7cc6bab6d7d04.jpg'
        }}
        style={styles.image}
      />
      <Text style={styles.caption}>Istana Maimun - dari URL</Text>

      {/* Gambar dari lokal */}
      <Image
        source={require('./assets/foto.jpeg')}
        style={styles.image}
      />
      <Text style={styles.caption}>Foto lokal dari assets</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1a5276' },
  nim: { fontSize: 16, color: '#2874a6', marginTop: 8 },
  image: {
    width: 300,
    height: 180,
    marginTop: 24,
    borderRadius: 12,
  },
  caption: { fontSize: 12, color: '#666', marginTop: 6 },
});