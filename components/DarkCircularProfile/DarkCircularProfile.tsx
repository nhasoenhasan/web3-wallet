import React from 'react';
import {View, TouchableOpacity, StyleSheet, ViewStyle} from 'react-native';
import {Feather} from '@expo/vector-icons';

interface CircularProfileProps {
  size?: number;
  borderWidth?: number;
  onEditPress?: () => void;
  backgroundColor?: string;
  borderColor?: string;
  innerCircleColor?: string;
  editButtonSize?: number;
}

const DarkCircularProfile: React.FC<CircularProfileProps> = ({
  size = 200,
  borderWidth = 2,
  onEditPress,
  backgroundColor = '#1A1A1A',
  borderColor = '#FFFFFF',
  innerCircleColor = '#8B8B8B',
  editButtonSize = 24,
}) => {
  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: backgroundColor,
    borderWidth: borderWidth,
    borderColor: borderColor,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  };

  const innerCircleStyle: ViewStyle = {
    width: size * 0.6, // 60% of container size
    height: size * 0.6,
    borderRadius: (size * 0.6) / 2,
    backgroundColor: innerCircleColor,
  };

  const editButtonStyle: ViewStyle = {
    position: 'absolute',
    bottom: size * 0.1, // 10% from bottom
    right: size * 0.1, // 10% from right
    width: editButtonSize,
    height: editButtonSize,
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <View style={styles.wrapper}>
      <View style={containerStyle}>
        {/* Inner gray circle */}
        <View style={innerCircleStyle} />
        
        {/* Edit icon */}
        <TouchableOpacity style={editButtonStyle} onPress={onEditPress}>
          <Feather 
            name="edit-2" 
            size={editButtonSize * 0.7} 
            color={borderColor} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#bb1717ff', // Black background like in the image
    // padding: 40,
    alignSelf:'center'
  },
});

export default DarkCircularProfile;