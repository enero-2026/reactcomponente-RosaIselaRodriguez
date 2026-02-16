import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ScrollView } from 'react-native';
import Alumno from './Alumno';
import { SafeAreaView } from 'react-native';

export default function App() {

const alumnos = [
  { nombre: "Vega Casas Oliver Alexander", matricula: "2114354",imagen: "https://i.scdn.co/image/ab67616d0000b2731044603ca6d2723574971597" },
  { nombre: "CANDELARIA MORA SAMANTHA", matricula: "2121179",imagen: "https://m.media-amazon.com/images/I/519eF03f2SL._AC_UF894,1000_QL80_.jpg" },
  { nombre: "AGUILAR ORTIZ LUIS ROLANDO", matricula: "2048051",imagen: "https://static.vecteezy.com/system/resources/previews/060/459/611/non_2x/cute-cartoon-bunny-rabbit-with-carrot-on-orange-background-illustration-vector.jpg" },
  { nombre: "BARRIENTOS GALLEGOS DIEGO", matricula: "1979822",imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkPx7orN3IK-l4yV_xTVTL1hkROxO5xtyoEQ&s" },
  { nombre: "CANO MONTIEL KELLY YISSETH", matricula: "2111889",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "CANTU SILVA JAVIER", matricula: "2069119",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "CARMONA LOZANO ANGEL EMILIANO", matricula: "2069119",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "CASTILLO ACOSTA JORGE", matricula: "2132842",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "DAVILA GONZALEZ ALDO ADRIAN", matricula: "1994122",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "DURAN BARRIENTOS FABRIZIO", matricula: "2018230",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "GARZA AVALOS DIEGO", matricula: "2104564",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "GONZALEZ OVALLE CHRISTIAN GABRIEL", matricula: "2031243",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "GRANJA PEÑA DIEGO", matricula: "2064733",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "IBARRA RODRIGUEZ ALEXIS", matricula: "2094647",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "MARTINEZ ELIAS ANGEL SEBASTIAN", matricula: "2005102",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "MENDIETA GONZALEZ ESMERALDA GABRIELA", matricula: "1234123",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "MIRELES VELAZQUEZ ALEJANDRO", matricula: "1234123",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "MONSIVAIS SALAZAR ANDRES", matricula: "1234123",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "PARRAZALEZ VALDESPINO MARTHA JULIETA", matricula: "2103708",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "PEÑA MUNGARRO LUIS ANGEL", matricula: "2115192",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RAMIREZ LOPEZ BRYAN", matricula: "2103708",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RAMOS AVILA LILIANA VALERIA", matricula: "2115192",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RICO JAUREGUI MAURICIO", matricula: "2103765",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RIVERA LUNA ADRIAN", matricula: "2037503",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RIVERA REYNA JOSE EMILIO", matricula: "2131513",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
  { nombre: "RODRIGUEZ OLVERA ROSA ISELA", matricula: "2004613",imagen: "https://cdn-icons-png.flaticon.com/512/149/149071.png" },
];

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>Lista de Alumnos</Text>

      <ScrollView contentContainerStyle={styles.lista}>
        {alumnos.map((alumno) => (
          <Alumno
            key={alumno.matricula}
            nombre={alumno.nombre}
            matricula={alumno.matricula}
            imagen={alumno.imagen}
          />
        ))}
      </ScrollView>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e97185',
    alignItems: 'flex-start', // 👈 izquierda
    paddingLeft: 22,
    paddingTop: 20,
  },
  lista: {
    alignItems: 'flex-start',
  },
  titulo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  }
});
