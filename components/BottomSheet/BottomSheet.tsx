import React, { useState } from 'react';
import { View, Modal, Button, StyleSheet, Pressable, TouchableOpacity } from 'react-native';
import Icon from "@/components/Icon";
import Text from "@/components/Text";
import { bgblack, normalwhite } from '@/theme/colors';

interface Props {
    visible: boolean;
    onClose: () => void;
    onTakePhoto?: () => void;
    onChooseImage?: () => void;
    onUseEmoji?: () => void;
}

const BottomSheet = ({ visible, onClose, onTakePhoto, onChooseImage, onUseEmoji }: Props) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalView}>
          {/* Header */}
          <View style={styles.header}>
            <Text variant="H3Medium" style={styles.title}>Select Icon</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name={'close'} width={15} height={15} color={normalwhite} />
            </TouchableOpacity>
          </View>

          {/* Options List */}
          <View style={styles.optionsList}>
            {/* Take Photo Option */}
            <TouchableOpacity 
              style={styles.optionItem} 
              onPress={() => {
                onTakePhoto?.();
                onClose();
              }}
            >
              <View style={styles.optionIcon}>
                <Icon name={'camera'} width={20} height={20}  />
              </View>
              <Text variant="BodyMedium" style={styles.optionText}>Take Photo</Text>
            </TouchableOpacity>

            {/* Choose Image Option */}
            <TouchableOpacity 
              style={styles.optionItem}
              onPress={() => {
                onChooseImage?.();
                // onClose();
              }}
            >
              <View style={styles.optionIcon}>
                <Icon name={'image'} width={20} height={20} color={normalwhite} />
              </View>
              <Text variant="BodyMedium" style={styles.optionText}>Choose image</Text>
            </TouchableOpacity>

            {/* Use Emoji Option */}
            <TouchableOpacity 
              style={[styles.optionItem, styles.lastOption]}
              onPress={() => {
                onUseEmoji?.();
                onClose();
              }}
            >
              <View style={styles.optionIcon}>
                <Text style={styles.emojiIcon}>👺</Text>
              </View>
              <Text variant="BodyMedium" style={styles.optionText}>Use emoji</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalView: {
    backgroundColor: '#2a2a2a', // Dark background matching the image
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    minHeight: 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: normalwhite,
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
    width: 30,
    height: 30,
    borderRadius: 20,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  optionsList: {
    gap: 0,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#333333',
    marginBottom: 8,
    borderRadius: 12,
  },
  lastOption: {
    marginBottom: 0,
  },
  optionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  emojiIcon: {
    fontSize: 16,
  },
  optionText: {
    color: normalwhite,
  },
});

export default BottomSheet;