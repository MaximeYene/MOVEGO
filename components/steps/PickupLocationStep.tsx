/* eslint-disable import/no-duplicates */
/* eslint-disable react/no-unescaped-entities */
"use client"

import React from "react"
import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch } from "react-native"

interface PickupLocationStepProps {
  value: string
  useGPS: boolean
  onUpdateLocation: (value: string) => void
  onUpdateGPS: (value: boolean) => void
  onNext: () => void
  onPrevious: () => void
}

export function PickupLocationStep({
  value,
  useGPS,
  onUpdateLocation,
  onUpdateGPS,
  onNext,
  onPrevious,
}: PickupLocationStepProps) {
  const [location, setLocation] = useState(value)

  const handleNext = () => {
    onUpdateLocation(location)
    onNext()
  }

  const handleGPSToggle = (enabled: boolean) => {
    onUpdateGPS(enabled)
    if (enabled) {
      setLocation("Position actuelle (GPS)")
      onUpdateLocation("Position actuelle (GPS)")
    } else {
      setLocation("")
      onUpdateLocation("")
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.question}>Où récupérer le colis ?</Text>
        <Text style={styles.subtitle}>Indiquez l'adresse de récupération ou utilisez votre position</Text>

        <View style={styles.gpsContainer}>
          <View style={styles.gpsOption}>
            <Text style={styles.gpsText}>📍 Utiliser ma position actuelle</Text>
            <Switch
              value={useGPS}
              onValueChange={handleGPSToggle}
              trackColor={{ false: "#E5E7EB", true: "#FEE2E2" }}
              thumbColor={useGPS ? "#E53E3E" : "#9CA3AF"}
            />
          </View>
        </View>

        {!useGPS && (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Adresse de récupération"
              value={location}
              onChangeText={setLocation}
              multiline
              numberOfLines={3}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        )}

        {useGPS && (
          <View style={styles.gpsInfo}>
            <Text style={styles.gpsInfoText}>🎯 Nous utiliserons votre position actuelle pour la récupération</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, !location.trim() && !useGPS && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!location.trim() && !useGPS}
        >
          <Text style={[styles.buttonText, !location.trim() && !useGPS && styles.buttonTextDisabled]}>Continuer</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onPrevious}>
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.mapButton}>
          <Text style={styles.mapButtonText}>🗺️ Carte interactive</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  question: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 24,
  },
  gpsContainer: {
    marginBottom: 20,
  },
  gpsOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  gpsText: {
    fontSize: 16,
    color: "#1A1A1A",
    fontWeight: "500",
  },
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#1A1A1A",
    backgroundColor: "#F9FAFB",
    textAlignVertical: "top",
  },
  gpsInfo: {
    backgroundColor: "#FEF2F2",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  gpsInfoText: {
    fontSize: 14,
    color: "#DC2626",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#E53E3E",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#E5E7EB",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonTextDisabled: {
    color: "#9CA3AF",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  backButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  backButtonText: {
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "500",
  },
  mapButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E53E3E",
  },
  mapButtonText: {
    color: "#E53E3E",
    fontSize: 16,
    fontWeight: "500",
  },
})
