import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import Head from "expo-router/head";
import React, { ReactNode } from "react";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { thoughtPalette as palette } from "./thoughtPalette";

// Shared frame for every page under /thoughts: a top bar with a way back home,
// a readable column, and a footer that leads back to the other thoughts.
export default function ThoughtPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.page}>
      <Head>
        <title>{`${title} · Clare Quek`}</title>
      </Head>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Link href="/" asChild>
            <Pressable style={styles.brand} accessibilityRole="link">
              <View style={styles.brandMark}>
                <Text style={styles.brandInitials}>CQ</Text>
              </View>
              <Text style={styles.brandName}>Clare’s little corner</Text>
            </Pressable>
          </Link>
          <Link href="/#thoughts" asChild>
            <Pressable style={styles.backButton} accessibilityRole="link">
              <Ionicons name="arrow-back" size={16} color={palette.ink} />
              <Text style={styles.backText}>All thoughts</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.column}>{children}</View>

        <View style={styles.footer}>
          <Text style={styles.footerLead}>Thanks for reading ✿</Text>
          <View style={styles.footerLinks}>
            <Link href="/#thoughts" asChild>
              <Pressable accessibilityRole="link">
                <Text style={styles.footerLink}>More thoughts</Text>
              </Pressable>
            </Link>
            <Pressable
              onPress={() =>
                Linking.openURL(
                  "mailto:clarequek@hotmail.com?subject=Hello%20Clare",
                ).catch(() => undefined)
              }
            >
              <Text style={styles.footerLink}>Say hi</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#FFF9EF" },
  scroll: { flexGrow: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: "6%",
    paddingVertical: 20,
    borderBottomWidth: 2,
    borderBottomColor: palette.line,
    borderStyle: "dashed",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 12 },
  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.ink,
  },
  brandInitials: {
    color: palette.paper,
    fontFamily: "ArchivoBlack",
    fontSize: 13,
  },
  brandName: { color: palette.ink, fontFamily: "DMSansBold", fontSize: 15 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: palette.ink,
    borderRadius: 30,
  },
  backText: { color: palette.ink, fontFamily: "DMSansSemiBold", fontSize: 14 },
  column: {
    width: "100%",
    maxWidth: 1040,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 40,
  },
  footer: {
    marginTop: 40,
    paddingHorizontal: "6%",
    paddingVertical: 48,
    backgroundColor: palette.ink,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
  },
  footerLead: {
    color: palette.paper,
    fontFamily: "CooperHewittBold",
    fontSize: 24,
  },
  footerLinks: { flexDirection: "row", gap: 24 },
  footerLink: {
    color: palette.paper,
    fontFamily: "DMSansSemiBold",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
