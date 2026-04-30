import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { useCalculator } from "@/hooks/useCalculator";

import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    prevNumber,
    buildNumber,
    clean,
    toogleSing,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
  } = useCalculator();

  return (
    <View style={{ flex: 1, justifyContent: "flex-end" }}>
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>

        {formula === prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          onPress={clean}
          color={Colors.lightGrey}
          blackText
        />
        <CalculatorButton
          label="+/-"
          onPress={toogleSing}
          color={Colors.lightGrey}
          blackText
        />
        <CalculatorButton
          label="del"
          onPress={deleteLast}
          color={Colors.lightGrey}
          blackText
        />
        <CalculatorButton
          label="÷"
          color={Colors.orange}
          onPress={divideOperation}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          onPress={() => buildNumber("7")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="8"
          onPress={() => buildNumber("8")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="9"
          onPress={() => buildNumber("9")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="X"
          color={Colors.orange}
          onPress={multiplyOperation}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          onPress={() => buildNumber("4")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="5"
          onPress={() => buildNumber("5")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="6"
          onPress={() => buildNumber("6")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="-"
          color={Colors.orange}
          onPress={subtractOperation}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          onPress={() => buildNumber("1")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="2"
          onPress={() => buildNumber("2")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="3"
          onPress={() => buildNumber("3")}
          color={Colors.darkGrey}
        />
        <CalculatorButton
          label="+"
          color={Colors.orange}
          onPress={() => addOperation()}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          doubleSize
          onPress={() => buildNumber("0")}
        />
        <CalculatorButton label="." onPress={() => buildNumber(".")} />

        {/* Conectamos el botón de Igual */}
        <CalculatorButton
          label="="
          color={Colors.orange}
          onPress={calculateResult}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
