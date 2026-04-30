/// Extendemos de TextProm para heredar todas las propiedades nativas

import { globalStyles } from "@/styles/global-styles";
import { Text, TextProps } from "react-native";

interface Props extends TextProps {
  //Aqui iran nuestras propiedades personalizadas

  variant?: "h1" | "h2";
}

//Destructuramos children  y agrupamos el resto en la variable rest

const ThemeText = ({ children, variant = "h1", ...rest }: Props) => {
  return (
    <Text
      style={[
        { color: "white", fontFamily: "SpaceMono" },

        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
      numberOfLines={1}
      adjustsFontSizeToFit
      {...rest}
    >
      {children}
    </Text>
  );
};

export default ThemeText;
