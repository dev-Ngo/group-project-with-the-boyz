import { StyleSheet, Text, View, useColorScheme } from "react-native";
import React from "react";

import { Colors, FontSize, FontWeight } from "../constant/variables";

export const FormatText = {
  title: "title",
  subTitle: "subTitle",
  base: "base",
} as const;

type Props = {
  format: keyof typeof FormatText;
  label?: string;
};

const formats = {
  title: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
  subTitle: { fontSize: FontSize.l, fontWeight: FontWeight.regular },
  base: { fontSize: FontSize.body, fontWeight: FontWeight.regular },
} as const;

const ThemedText = ({ format, label }: Props) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  const formatStyle = formats[format];

  return (
    <View>
      <Text
        style={[
          {
            color: theme.text,
            fontSize: formatStyle.fontSize,
            fontWeight: formatStyle.fontWeight,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

export default ThemedText;

const styles = StyleSheet.create({});
