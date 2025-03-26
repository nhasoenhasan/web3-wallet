import React from "react";
import { TextInput as NativeTextInput, StyleSheet, TextInputProps } from "react-native";
import { normalwhite, captiongrey } from "@/theme/colors";

interface CustomTextInputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const TextInput: React.FC<CustomTextInputProps> = ({ value, onChangeText, style, ...props }) => {
  return (
    <NativeTextInput
      value={value}
      onChangeText={onChangeText}
      style={[styles.input, style]}
      placeholderTextColor={captiongrey}
      
      selectionColor="purple" // Purple cursor
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    color: normalwhite, // Text color
    fontSize: 24, // Font size
    fontFamily: "IBMPlexMono_Bold", // Use the IBM Plex Mono font
    borderBottomColor: captiongrey, // Gray border color
    paddingVertical: 8, // Vertical padding
    width: "100%", // Full width
  },
});