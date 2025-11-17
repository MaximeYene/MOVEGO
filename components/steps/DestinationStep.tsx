/* eslint-disable import/no-duplicates */
/* eslint-disable react/no-unescaped-entities */
"use client"

import React from "react"
import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native"

interface DestinationStepProps {
  value: string
  onUpdate: (value: string) => void
  onNext: () => void
}

export function DestinationStep({ value, onUpdate, onNext }: DestinationStepProps) {
  const [address, setAddress] = useState(value)

  const handleNext = () => {
    onUpdate(address)
    onNext()
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.question}>Où envoyez-vous le colis ?</Text>
        <Text style={styles.subtitle}>Saisissez l'adresse de destination complète</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Adresse de destination"
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={3}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, !address.trim() && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!address.trim()}
        >
          <Text style={[styles.buttonText, !address.trim() && styles.buttonTextDisabled]}>Continuer</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.mapButton}>
        <Text style={styles.mapButtonText}>📍 Sélectionner sur la carte</Text>
      </TouchableOpacity>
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
  mapButton: {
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
