import React from "react";
import { View } from "react-native";
import { ArrowLeft } from "@/assets/icons";
import { Add } from "@/assets/icons";

const withIconProps = (Icon: React.FC<React.SVGProps<SVGSVGElement>>) => 
  ({ width, height, color }: { width: number; height: number; color: string }) => (
    <Icon width={width} height={height} fill={color} />
  );

const iconMap: Record<string, React.ComponentType<{ width: number; height: number; color: string }>> = {
  arrow_left: withIconProps(ArrowLeft),
  add: withIconProps(Add),
};

interface IconProps {
  name?: any;
  width?: number;
  height?: number;
  color?: string;
}

export default function Icon({ name='arrow_left', width = 24, height = 24, color = "black" }: IconProps) {
  const SelectedIcon = iconMap[name?.toLowerCase()];

  if (!SelectedIcon) {
    return null; // Return null or a fallback UI if the icon name is invalid
  }

  return (
    // <View style={{  }}>
      <SelectedIcon width={width} height={height} color={color} />
    // </View>
  );
}
