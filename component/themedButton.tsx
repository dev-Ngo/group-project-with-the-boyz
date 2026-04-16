import {
  StyleSheet,
  View,
  TouchableOpacity,
  DimensionValue,
  useColorScheme,
} from "react-native";
import React from "react";

import { Colors } from "../constant/variables";
import ThemedText, { FormatText } from "./themedText";

export const FormatButton = {
  submit: "submit",
  cancel: "cancel",
} as const;

type Props = {
  format: keyof typeof FormatButton;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  height?: DimensionValue;
  width?: DimensionValue;
};

const ThemedButton = ({
  format,
  label,
  onPress,
  disabled,
  height,
  width,
}: Props) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        style={[
          {
            height: height,
            width: width,
            backgroundColor: theme.submitButton,
          },
          styles[format],
        ]}
        disabled={disabled}
      >
        <ThemedText format={FormatText.base} label={label} />
      </TouchableOpacity>
    </View>
  );
};

export default ThemedButton;

const styles = StyleSheet.create({
  submit: {},
  cancel: {
    backgroundColor: "none",
  },
});
