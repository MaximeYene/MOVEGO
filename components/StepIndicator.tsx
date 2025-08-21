import { View, StyleSheet } from "react-native"

interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }, (_, index) => (
        <View key={index} style={styles.stepContainer}>
          <View style={[styles.step, index <= currentStep ? styles.activeStep : styles.inactiveStep]} />
          {index < totalSteps - 1 && (
            <View style={[styles.connector, index < currentStep ? styles.activeConnector : styles.inactiveConnector]} />
          )}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  step: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  activeStep: {
    backgroundColor: "#E53E3E",
  },
  inactiveStep: {
    backgroundColor: "#E2E8F0",
  },
  connector: {
    width: 40,
    height: 2,
    marginHorizontal: 4,
  },
  activeConnector: {
    backgroundColor: "#E53E3E",
  },
  inactiveConnector: {
    backgroundColor: "#E2E8F0",
  },
})
