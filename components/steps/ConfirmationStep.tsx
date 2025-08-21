/* eslint-disable react/no-unescaped-entities */
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

interface PackageData {
  destination: string
  deliveryType: string
  pickupLocation: string
  useGPS: boolean
}

interface ConfirmationStepProps {
  packageData: PackageData
  onPrevious: () => void
  onConfirm: () => void
}

const deliveryTypeNames: { [key: string]: string } = {
  envelope: "Enveloppe",
  package: "Colis standard",
  furniture: "Déménagement",
  food: "Livraison alimentaire",
  fragile: "Objets fragiles",
  other: "Autre",
}

export function ConfirmationStep({ packageData, onPrevious, onConfirm }: ConfirmationStepProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.question}>Récapitulatif de votre envoi</Text>
        <Text style={styles.subtitle}>Vérifiez les informations avant de confirmer</Text>

        <View style={styles.summaryContainer}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>📍 Destination</Text>
            <Text style={styles.summaryValue}>{packageData.destination}</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>📦 Type de livraison</Text>
            <Text style={styles.summaryValue}>
              {deliveryTypeNames[packageData.deliveryType] || packageData.deliveryType}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>🏠 Lieu de récupération</Text>
            <Text style={styles.summaryValue}>{packageData.pickupLocation}</Text>
          </View>

          {packageData.useGPS && (
            <View style={styles.gpsNote}>
              <Text style={styles.gpsNoteText}>🎯 Géolocalisation activée pour la récupération</Text>
            </View>
          )}
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Prix estimé</Text>
          <Text style={styles.priceValue}>À partir de 15€</Text>
          <Text style={styles.priceNote}>Le prix final sera calculé selon la distance</Text>
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
          <Text style={styles.confirmButtonText}>Confirmer l'envoi</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.backButton} onPress={onPrevious}>
          <Text style={styles.backButtonText}>Modifier</Text>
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
  summaryContainer: {
    marginBottom: 24,
  },
  summaryItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  summaryLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 16,
    color: "#1A1A1A",
    fontWeight: "500",
  },
  gpsNote: {
    backgroundColor: "#FEF2F2",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  gpsNoteText: {
    fontSize: 14,
    color: "#DC2626",
    textAlign: "center",
  },
  priceContainer: {
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    alignItems: "center",
  },
  priceLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#E53E3E",
    marginBottom: 4,
  },
  priceNote: {
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },
  confirmButton: {
    backgroundColor: "#E53E3E",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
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
