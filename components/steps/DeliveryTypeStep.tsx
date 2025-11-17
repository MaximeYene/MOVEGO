import React from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

interface DeliveryTypeStepProps {
  value: string
  onUpdate: (value: string) => void
  onNext: () => void
  onPrevious: () => void
}

const deliveryTypes = [
  { id: "envelope", name: "Enveloppe", icon: "📄", description: "Documents, lettres" },
  { id: "package", name: "Colis standard", icon: "📦", description: "Objets de taille moyenne" },
  { id: "furniture", name: "Déménagement", icon: "🪑", description: "Meubles, gros objets" },
  { id: "food", name: "Livraison alimentaire", icon: "🍕", description: "Nourriture, boissons" },
  { id: "fragile", name: "Objets fragiles", icon: "📱", description: "Électronique, verre" },
  { id: "other", name: "Autre", icon: "📋", description: "Spécifiez votre besoin" },
]

export function DeliveryTypeStep({ value, onUpdate, onNext, onPrevious }: DeliveryTypeStepProps) {
  const handleSelect = (type: string) => {
    onUpdate(type)
    // Auto-advance after selection
    setTimeout(onNext, 300)
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.question}>Quel type de livraison ?</Text>
        <Text style={styles.subtitle}>Choisissez le type qui correspond le mieux à votre envoi</Text>

        <View style={styles.optionsContainer}>
          {deliveryTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[styles.option, value === type.id && styles.selectedOption]}
              onPress={() => handleSelect(type.id)}
            >
              <Text style={styles.optionIcon}>{type.icon}</Text>
              <View style={styles.optionContent}>
                <Text style={[styles.optionName, value === type.id && styles.selectedOptionText]}>{type.name}</Text>
                <Text style={[styles.optionDescription, value === type.id && styles.selectedOptionDescription]}>
                  {type.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onPrevious}>
          <Text style={styles.backButtonText}>Retour</Text>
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
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
  },
  selectedOption: {
    borderColor: "#E53E3E",
    backgroundColor: "#FEF2F2",
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  optionContent: {
    flex: 1,
  },
  optionName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  selectedOptionText: {
    color: "#E53E3E",
  },
  optionDescription: {
    fontSize: 14,
    color: "#6B7280",
  },
  selectedOptionDescription: {
    color: "#DC2626",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  backButtonText: {
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "500",
  },
})
