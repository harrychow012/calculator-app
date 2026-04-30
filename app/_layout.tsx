import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { globalStyles } from "../styles/global-styles";

import * as NavigatioBar from "expo-navigation-bar";

NavigatioBar.setBackgroundColorAsync("transparent");

//Cargamos la fuente y obtenemos el estado loaded
const RootLayout = () => {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/font/SpaceMono-Regular.ttf"),
  });

  //Evita renderizar la app si la fuente no a cargado
  if (!loaded) {
    return null;
  }
  return (
    //Aplicamos estilos global en el fondo de la app
    <View style={globalStyles.background}>
      <Slot />
      <StatusBar style="light" />
    </View>
  );
};

export default RootLayout;
