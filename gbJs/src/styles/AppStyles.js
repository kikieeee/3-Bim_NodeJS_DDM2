// src/styles/AppStyles.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#020202',
    marginBottom: 30,
    textAlign: 'center',
  },
input: {
  height: 40,             // mais baixinha
  borderColor: '#000',
  borderWidth: 1,
  borderRadius: 20,
  width: '35%',           // mais estreita
  paddingHorizontal: 10,
  marginBottom: 20,
  backgroundColor: '#fff',
  fontSize: 14,           // fonte menor
},


  button: {
    backgroundColor: '#a879ffff',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'uppercase',
  },
  greeting: {
    marginTop: 30,
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
  },
});
