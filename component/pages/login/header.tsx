import { StyleSheet, View, useColorScheme } from "react-native";
import React from "react";
import { useRouter, usePathname } from "expo-router";

import { Colors } from "../../../constant/variables";
import ThemedText, { FormatText } from "../../themedText";
import ThemedButton, { FormatButton } from "../../themedButton";

const Header = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  const router = useRouter();

  const pathname = usePathname();

  const onHandleRouteHome = () => {
    router.push("/");
  };

  return (
    <View
      style={[styles.headerView, { backgroundColor: theme.headerBackground }]}
    >
      {pathname !== "/" && (
        <ThemedButton
          format={FormatButton.submit}
          onPress={onHandleRouteHome}
          label="Home"
        />
      )}
      <ThemedText format={FormatText.title} label="Welcome!" />
      <View style={styles.view} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerView: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  view: {
    flex: 1,
  },
});
