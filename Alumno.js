import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';

export default function Alumno(props) {
  const [mostrar, setMostrar] = useState(false);

  return (
    <TouchableOpacity
      style={styles.tarjeta}
      onPress={() => setMostrar(!mostrar)}
    >
      <Image
        source={
          typeof props.imagen === "string"
            ? { uri: props.imagen }
            : props.imagen
        }
        style={styles.imagen}
      />


      <View>
        <Text style={styles.nombre}>{props.nombre}</Text>

        {mostrar && (
          <Text style={styles.matricula}>
            Matrícula: {props.matricula}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    width: 280,
  },
  imagen: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  nombre: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  matricula: {
    marginTop: 4,
    color: '#666',
  }
});
