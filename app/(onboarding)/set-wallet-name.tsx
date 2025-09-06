import { StyleSheet, TouchableOpacity, View } from "react-native";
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

interface SetWalletNameProps {
  name: string;
  setName: (name: string) => void;
}

const SetWalletNameComponent = (props: SetWalletNameProps) => {
  const { name = "", setName } = props;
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

export default function SetWalletName() {
  const step = 1; // Fixed step for this component
  const navigation = useNavigation();
  const router = useRouter();

  const [name, setName] = useState("");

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

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <SetWalletNameComponent name={name} setName={setName} />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={() => router.navigate("/set-display-image")}
          variant="whiteButton"
        />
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
