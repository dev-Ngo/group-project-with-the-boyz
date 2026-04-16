// import react-native first
import { StyleSheet, View } from "react-native";
// followed by react
import React from "react";
// followed by alphabetically orders
import { useRouter } from "expo-router";

// spacing for own import arranged alphabetical order
import ThemedText, { FormatText } from "../component/themedText";
import ThemedButton, { FormatButton } from "../component/themedButton";

const LoginPage = () => {
  const router = useRouter();

  const onHandleLogin = () => {
    router.push("/home");
  };

  return (
    <View>
      <ThemedText format={FormatText.title} />
      <ThemedButton
        format={FormatButton.submit}
        label="Log in"
        onPress={onHandleLogin}
      />
    </View>
  );
};

export default LoginPage;

const styles = StyleSheet.create({});
