/* eslint-disable import/no-duplicates */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState } from "react"
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Dimensions } from "react-native"
import { StepIndicator } from "./StepIndicator"
import { DestinationStep } from "./steps/DestinationStep"
import { DeliveryTypeStep } from "./steps/DeliveryTypeStep"
import { PickupLocationStep } from "./steps/PickupLocationStep"
import { ConfirmationStep } from "./steps/ConfirmationStep"
import React from "react"

const { width } = Dimensions.get("window")

interface PackageData {
  destination: string
  deliveryType: string
  pickupLocation: string
  useGPS: boolean
}

export default function PackageRedirectFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [packageData, setPackageData] = useState<PackageData>({
    destination: "",
    deliveryType: "",
    pickupLocation: "",
    useGPS: false,
  })

  const steps = ["Destination", "Type de livraison", "Lieu de récupération", "Confirmation"]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updatePackageData = (field: keyof PackageData, value: string | boolean) => {
    setPackageData((prev) => ({ ...prev, [field]: value }))
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <DestinationStep
            value={packageData.destination}
            onUpdate={(value) => updatePackageData("destination", value)}
            onNext={handleNext}
          />
        )
      case 1:
        return (
          <DeliveryTypeStep
            value={packageData.deliveryType}
            onUpdate={(value) => updatePackageData("deliveryType", value)}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 2:
        return (
          <PickupLocationStep
            value={packageData.pickupLocation}
            useGPS={packageData.useGPS}
            onUpdateLocation={(value) => updatePackageData("pickupLocation", value)}
            onUpdateGPS={(value) => updatePackageData("useGPS", value)}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 3:
        return (
          <ConfirmationStep
            packageData={packageData}
            onPrevious={handlePrevious}
            onConfirm={() => console.log("Colis confirmé:", packageData)}
          />
        )
      default:
        return null
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Envoyer un colis</Text>
        <StepIndicator currentStep={currentStep} totalSteps={steps.length} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderCurrentStep()}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 16,
    textAlign: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
})
