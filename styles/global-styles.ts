import { StyleSheet } from "react-native";
import { Colors } from "../constants/theme";

export const globalStyles = StyleSheet.create({
  //Estilos para el fondo de la app
  background: {
    backgroundColor: Colors.background,
    flex: 1,
  },

  //Estilos para el contenedor de la calculadora(pantalla)
  calculatorContent: { flex: 1, justifyContent: "flex-end", paddingBottom: 20 },

  mainResult: {
    fontFamily: "SpaceMono",
    color: Colors.textprimary,
    fontSize: 70,
    textAlign: "right",
    fontWeight: "400",
  },
  subResult: {
    fontFamily: "SpaceMono",
    color: Colors.textsecondary,
    fontSize: 40,
    textAlign: "right",
    fontWeight: "300",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
    paddingHorizontal: 20,
  },

  button: {
    height: 80,
    width: 80,
    backgroundColor: Colors.darkGrey,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    textAlign: "center",
    padding: 10,
    fontSize: 30,
    color: Colors.textprimary,
    fontWeight: "300",
    fontFamily: "SpaceMono",
  },
});
