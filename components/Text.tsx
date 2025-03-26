import { useFonts } from "expo-font";
import {
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
  IBMPlexMono_700Bold,
} from "@expo-google-fonts/ibm-plex-mono";
import { Text as NativeText, TextStyle } from "react-native";
import React from "react";

type TextProps = {
  children: React.ReactNode;
  style?: TextStyle;
  variant?: keyof typeof variantStyles;
};

const variantStyles: Record<string, TextStyle> = {
  H1Bold: {
    fontSize: 32,
    fontWeight: "bold",
    fontFamily: "IBMPlexMono_Bold",
  },
  H1Medium: {
    fontSize: 32,
    fontWeight: "500",
    fontFamily: "IBMPlexMono_Medium",
  }, 
  H1Regular: { fontSize: 32, fontWeight: "normal" },

  H2Bold: { fontSize: 24, fontWeight: "bold" },
  H2Medium: { fontSize: 24, fontWeight: "500" },
  H2Regular: { fontSize: 24, fontWeight: "normal" },

  H3Bold: { fontSize: 18, fontWeight: "bold" },
  H3Medium: { fontSize: 18, fontWeight: "500",  fontFamily: "IBMPlexMono_Medium", },
  H3Regular: { fontSize: 18, fontWeight: "normal" },

  BodyBold: { fontSize: 16, fontWeight: "bold" },
  BodyRegular: { fontSize: 16, fontWeight: "normal", fontFamily: "IBMPlexMono_Regular" },
  BodyMedium: { fontSize: 16, fontWeight: "medium" },

  Body2Bold: { fontSize: 14, fontWeight: "bold" },
  Body2Medium: { fontSize: 14, fontWeight: "500" },
  Body2Regular: { fontSize: 14, fontWeight: "normal" },

  CaptionBold: { fontSize: 12, fontWeight: "bold" },
  CaptionMedium: { fontSize: 12, fontWeight: "500" },
  CaptionRegular: { fontSize: 12, fontWeight: "normal" },
};

export default function Text({ children, style, variant = "Body" }: TextProps) {
  const [fontsLoaded] = useFonts({
    IBMPlexMono_Regular: IBMPlexMono_400Regular,
    IBMPlexMono_Bold: IBMPlexMono_700Bold,
    IBMPlexMono_Medium: IBMPlexMono_500Medium,
  });

  if (!fontsLoaded) return null; // Prevent UI from rendering before fonts are loaded

//   const fontFamily =

  return (
    <NativeText style={[ variantStyles[variant], style]}>
      {children}
    </NativeText>
  );
}
