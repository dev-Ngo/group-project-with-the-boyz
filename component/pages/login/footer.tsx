import { StyleSheet, View, useColorScheme } from "react-native";
import React from "react";

import { Colors } from "../../../constant/variables";

const Footer = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <View
      style={[styles.footerView, { backgroundColor: theme.footerBackground }]}
    ></View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footerView: {
    flex: 1,
  },
});
