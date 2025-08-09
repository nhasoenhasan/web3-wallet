import { StyleSheet, TouchableOpacity, View, Image } from "react-native";
import StepProgress from "@/components/StepProgress";
import Text from "@/components/Text";
import Icon from "@/components/Icon";
import { bgblack, normalwhite } from "@/theme/colors";
import React, { useLayoutEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import spacing from "@/theme/spaces";
import { useRouter } from "expo-router";
import { TextInput } from "@/components/TextInput";
import { Button } from "@/components/Button";
import BottomSheet from "@/components/BottomSheet";
import SimpleCircularProfile from "@/components/DarkCircularProfile";

import * as ImagePicker from "expo-image-picker";

interface SetWalletNameProps {
  name: string;
  setName: (name: string) => void;
  setStep: (step: number) => void;
  step: number;
}

const SetWalletNameComponent = (props: SetWalletNameProps) => {
  const { name = "", setName, setStep, step } = props;
  return (
    <>
      <View style={styles.spacingXXL} />
      <Text style={styles.titleText} variant="H3Medium">
        {"Name Your Walllet"}
      </Text>
      <View style={styles.spacingSM} />
      <Text style={styles.bodyText} variant="BodyRegular">
        {"Choose a nickname for your wallet"}
      </Text>
      <View style={styles.spacinglg} />
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="My New Wallet"
      />
      <View style={styles.spacinglg} />
      <Text style={styles.captionText} variant="CaptionMedium">
        {
          "Your nickname is stored locally on your device. it will only be visible to you."
        }
      </Text>
    </>
  );
};

interface PropsSetDisplayImageComponent {
  onPress: () => void;
}

const SetDisplayImageComponent = ({
  onPress,
}: PropsSetDisplayImageComponent) => {
  return (
    <>
      <View style={styles.spacingXXL} />
      <Text style={styles.titleText} variant="H3Medium">
        {"Set a Display Image"}
      </Text>
      <View style={styles.spacingSM} />
      <Text style={styles.bodyText} variant="BodyRegular">
        {"Let’s choose an avatar for your wallet. This is visible only to you."}
      </Text>
      <View style={styles.spacingXXL} />
      <TouchableOpacity
        style={styles.buttonCamera}
        activeOpacity={0.7}
        onPress={onPress}
      >
        <View>
          <Image
            source={require("@/assets/images/icons/add.png")}
            style={styles.iconAdd}
          />
        </View>
      </TouchableOpacity>
      <View style={styles.spacinglg} />
    </>
  );
};

export default function SetWalletName() {
  const [step, setStep] = useState(1);
  const navigation = useNavigation();
  const router = useRouter();

  const [name, setName] = useState("");
  const [visible, setVisible] = useState<boolean>(false);

  const [image, setImage] = useState<string>('')

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: () => (
        <View style={styles.headerContainer}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.back()}
          >
            <Icon />
          </TouchableOpacity>
          <StepProgress steps={3} currentStep={step} />
          <View style={styles.emptySpace} />
        </View>
      ),
    });
  }, [step]);

  const handleOpenModal = () => setVisible(true);

  const handlePickMedia = async () => {
    console.log('Masuk sini........');
    
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"], // Gunakan array string
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      console.log('Res :', result);
      
      if (!result.canceled) {
        console.log(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Error :', error);
      
    }
  };

  return (
    <View style={styles.container}>
      <BottomSheet visible={visible} onClose={() => setVisible(false)} onChooseImage={handlePickMedia} />
        {/* Button Pick Images */}
      <View style={styles.textContainer}>
        {step === 1 && (
          <SetWalletNameComponent
            name={name}
            setName={setName}
            setStep={setStep}
            step={step}
          />
        )}

        {step === 2 && <SetDisplayImageComponent onPress={handleOpenModal} />}
      </View>

      {/* {step === 2 && <SetDisplayImageComponent onPress={handleOpenModal} />} */}

      <View style={styles.buttonContainer}>
        {step === 2 && (
          <>
            <Text
              style={{
                ...styles.captionText,
                color: "gray",
                alignSelf: "center",
              }}
              variant="BodyMedium"
            >
              {"You can always change your image later."}
            </Text>
            <View style={styles.spacinglg} />
          </>
        )}

        {!visible && (
          <Button
            title="Continue"
            onPress={() => setStep(step + 1)}
            variant="whiteButton"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: bgblack,
    padding: 20,
  },
  headerContainer: {
    backgroundColor: bgblack,
    paddingTop: 70,
    flexDirection: "row",
    alignContent: "space-between",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  iconButton: {
    height: 20,
    borderWidth: 1,
  },
  emptySpace: {
    width: 10,
    height: 10,
  },
  spacingXXL: {
    height: spacing.xxl,
  },
  spacinglg: {
    height: spacing.lg,
  },
  textContainer: {
    alignItems: "flex-start",
    width: "100%",
  },
  titleText: {
    color: normalwhite,
  },
  spacingSM: {
    height: spacing.sm,
  },
  bodyText: {
    color: "gray",
  },
  captionText: {
    color: "gray",
  },
  buttonContainer: {
    width: "100%",
  },
  buttonCamera: {
    width: 247,
    height: 247,
    borderWidth: 1,
    borderColor: normalwhite,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderStyle: "dashed",
  },
  iconAdd: {
    width: 119,
    height: 119,
  },
});
