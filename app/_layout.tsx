import { StyleSheet, View } from "react-native";
import React from "react";
import { Slot } from "expo-router";

import Header from "../component/pages/login/header";
import Footer from "../component/pages/login/footer";

const RootLayout = () => {
  return (
    <View style={styles.rootView}>
      <View style={styles.headerView}>
        <Header />
      </View>
      <View style={styles.slotView}>
        <Slot />
      </View>
      <View style={styles.footerView}>
        <Footer />
      </View>
    </View>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  rootView: {
    flex: 1,
  },
  slotView: {
    flex: 10,
  },
  headerView: {
    flex: 1,
  },
  footerView: {
    flex: 1,
  },
});
