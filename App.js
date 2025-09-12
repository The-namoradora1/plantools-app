import { Text, View, TextInput, TouchableOpacity, Image, ImageBackground }
from "react-native-web";
 
import styles from './estilos/styles';
 
export default function App() {
  return(
    <View style ={styles.container}>
      <View style={styles.ViewCabecalho}></View>
      <View style={styles.ViewCentro}>
 
      <Text style={styles.titulo}>plantools</Text>
        <Image resizeMode='center' style={styles.Image}
         source={{
          uri: 'https://images.vexels.com/media/users/3/282359/isolated/preview/a21e67066a7ca540569558b7a101fe26-abelha-sorridente-plana.png'}}>
        </Image>
        <TextInput style={styles.entradasDados} placeholder='email
        
        '/>
        <TextInput style={styles.entradasDados} placeholder='senha'/>
        
        <TouchableOpacity style = { styles.botao}>
          <Text style ={styles.textoBotao}> ENTRAR</Text>
        </TouchableOpacity>

      </View>
    </View>
 
  );
 
}