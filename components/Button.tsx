import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { bgblack, normalwhite  } from '@/theme/colors';
import spacing from '@/theme/spaces';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?:'blackButton' | 'whiteButton';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant= 'blackButton' }) => {
  return (
    <TouchableOpacity style={[styles.button, styles[variant]]} onPress={onPress}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 55,
    marginVertical: spacing.sm,
  },
  blackButton:{
    backgroundColor: bgblack,
    borderColor: normalwhite,
  },
  whiteButton: {
    backgroundColor: normalwhite,
    borderColor: normalwhite,
  },
  text: {
    // color: 'white',
    fontSize: spacing.md,
    fontWeight: 'bold',
  },
  blackButtonText:{
    color:normalwhite
  },
  whiteButtonText:{
    color:bgblack
  }
});