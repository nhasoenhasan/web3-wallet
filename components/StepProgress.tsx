import { View, StyleSheet } from "react-native";

interface StepProgressProps {
  steps: number;
  currentStep: number;
}

export default function StepProgress({ steps, currentStep }: StepProgressProps) {
  return (
    <View style={styles.container}>
      {[...Array(steps)].map((_, index) => (
        <View
          key={index}
          style={[
            styles.step,
            index+1 == currentStep ? styles.activeStep : styles.inactiveStep,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: '30%',
    height:1,
    alignSelf: "center",
  },
  step: {
    flex: 1,
    height: 2,
    marginHorizontal: 4,
    borderRadius: 2,
  },
  activeStep: {
    backgroundColor: "white",
  },
  inactiveStep: {
    backgroundColor: "gray",
  },
});
