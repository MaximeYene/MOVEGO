/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router'; // <-- 1. IMPORTER LE ROUTEUR

type FormData = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  countryCode: string;
  acceptTerms: boolean;
};

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    countryCode: '+237',
    acceptTerms: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);

  // Segmented toggle animation
  const toggleAnim = useRef(new Animated.Value(0)).current;
  const [segWidth, setSegWidth] = useState(0);

  const activeIndex = isLogin ? 0 : 1;

  const onToggle = (nextIsLogin: boolean) => {
    setIsLogin(nextIsLogin);
    Animated.timing(toggleAnim, {
      toValue: nextIsLogin ? 0 : 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  };

  const handleInputChange = (name: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value } as FormData));
  };

  const numericPhone = useMemo(
    () => formData.phoneNumber.replace(/[^\d]/g, ''),
    [formData.phoneNumber]
  );

  const isValidPhone = useMemo(
    () => numericPhone.length >= 8, // règle simple; ajustez selon vos marchés
    [numericPhone]
  );

  const canSubmit = useMemo(() => {
    if (submitting) return false;
    if (!isValidPhone) return false;
    if (!isLogin && (!formData.firstName.trim() || !formData.lastName.trim()))
      return false;
    if (!isLogin && !formData.acceptTerms) return false;
    return true;
  }, [submitting, isValidPhone, isLogin, formData]);

  const handleSubmit = async () => {
    if (!canSubmit) return;
    try {
      setSubmitting(true);
      await new Promise((res) => setTimeout(res, 900)); // simulateur d'appel API
      if (isLogin) {
        console.log('Connexion avec:', {
          phone: `${formData.countryCode} ${numericPhone}`,
        });
        Alert.alert('Connexion', 'Code de vérification envoyé par SMS.');
        router.push('/livraison'); // <-- 2. NAVIGUER APRÈS CONNEXION
      } else {
        console.log('Inscription avec:', {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: `${formData.countryCode} ${numericPhone}`,
          terms: formData.acceptTerms,
        });
        Alert.alert('Inscription', 'Compte créé. Vérifiez le SMS reçu.');
        router.push('/livraison'); // <-- 2. NAVIGUER APRÈS INSCRIPTION
      }
    } catch (e) {
      Alert.alert('Oups', "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  const translateX = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, segWidth / 2],
  });

  return (
    <LinearGradient
      colors={['#7B5CFF', '#4A42E8']}
      start={{ x: 0.1, y: 0.1 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header / Branding */}
            <View style={styles.header}>
              <View style={styles.logoWrap} accessible accessibilityLabel="Logo MOVEGO">
                <Image
                  source={require('@/assets/images/favicon.png')}
                  style={styles.logo}
                />
              </View>
              <Text style={styles.title}>MOVEGO</Text>
              <Text style={styles.subtitle}>
                Livraison rapide et sécurisée de vos colis
              </Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
              {/* Segmented Toggle */}
              <View
                style={styles.segmented}
                onLayout={(e) => setSegWidth(e.nativeEvent.layout.width)}
                accessibilityRole="tablist"
              >
                <Animated.View
                  pointerEvents="none"
                  style={[
                    styles.segmentedPill,
                    {
                      transform: [{ translateX }],
                      width: segWidth / 2,
                    },
                  ]}
                />
                <TouchableOpacity
                  style={styles.segment}
                  onPress={() => onToggle(true)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isLogin }}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      isLogin && styles.segmentTextActive,
                    ]}
                  >
                    Connexion
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.segment}
                  onPress={() => onToggle(false)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: !isLogin }}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      !isLogin && styles.segmentTextActive,
                    ]}
                  >
                    Inscription
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Context tip */}
              <Text style={styles.contextTip}>
                {isLogin
                  ? 'Connectez-vous avec votre numéro pour suivre vos livraisons.'
                  : 'Créez un compte pour expédier et recevoir vos colis.'}
              </Text>

              {/* Form */}
              <View style={styles.form}>
                {!isLogin && (
                  <>
                    <LabeledInput
                      label="Prénom"
                      placeholder="Ex: Aïcha"
                      value={formData.firstName}
                      onChangeText={(t) => handleInputChange('firstName', t)}
                      returnKeyType="next"
                      autoCapitalize="words"
                    />
                    <LabeledInput
                      label="Nom"
                      placeholder="Ex: Koné"
                      value={formData.lastName}
                      onChangeText={(t) => handleInputChange('lastName', t)}
                      returnKeyType="next"
                      autoCapitalize="words"
                    />
                  </>
                )}

                {/* Phone Row */}
                <View style={styles.phoneRow}>
                  <TextInput
                    style={[styles.countryCodeInput]}
                    value={formData.countryCode}
                    onChangeText={(t) => handleInputChange('countryCode', t)}
                    placeholder="+237"
                    keyboardType="phone-pad"
                    accessibilityLabel="Indicatif pays"
                    maxLength={5}
                  />
                  <View style={{ flex: 1 }}>
                    <LabeledInput
                      label="Numéro de téléphone"
                      placeholder="Ex: 0707070707"
                      value={formData.phoneNumber}
                      onChangeText={(t) => handleInputChange('phoneNumber', t)}
                      onBlur={() => setPhoneTouched(true)}
                      keyboardType="phone-pad"
                      returnKeyType="done"
                    />
                  </View>
                </View>

                {!isValidPhone && phoneTouched ? (
                  <Text style={styles.errorText}>
                    Numéro invalide. Veuillez saisir au moins 8 chiffres.
                  </Text>
                ) : null}

                {!isLogin && (
                  <TouchableOpacity
                    onPress={() =>
                      handleInputChange('acceptTerms', !formData.acceptTerms)
                    }
                    style={styles.checkboxRow}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: formData.acceptTerms }}
                  >
                    <View
                      style={[
                        styles.checkboxBox,
                        formData.acceptTerms && styles.checkboxBoxChecked,
                      ]}
                    >
                      {formData.acceptTerms ? (
                        <Text style={styles.checkboxTick}>{'✓'}</Text>
                      ) : null}
                    </View>
                    <Text style={styles.checkboxLabel}>
                      J’accepte les Conditions Générales et la Politique de confidentialité
                    </Text>
                  </TouchableOpacity>
                )}

                {/* Submit */}
                <TouchableOpacity
                  onPress={handleSubmit}
                  disabled={!canSubmit}
                  activeOpacity={0.9}
                  accessibilityRole="button"
                >
                  <LinearGradient
                    colors={
                      canSubmit ? ['#6C63FF', '#4A42E8'] : ['#B9B6FF', '#AAA7F5']
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.submitButton}
                  >
                    {submitting ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.submitText}>
                        {isLogin ? 'Se connecter' : "S'inscrire"}
                      </Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Secondary actions */}
                <View style={styles.secondary}>
                  <TouchableOpacity onPress={() => Alert.alert('Aide', 'Contactez le support MOVEGO.')}>
                    <Text style={styles.link}>Besoin d’aide ?</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Footnote */}
              <Text style={styles.footnote}>
                En continuant, vous acceptez nos conditions. Des frais de données peuvent s’appliquer.
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Decorative blobs */}
      <View pointerEvents="none" style={styles.decorationTop} />
      <View pointerEvents="none" style={styles.decorationBottom} />
    </LinearGradient>
  );
}

// ... Le reste du fichier (LabeledInput et styles) reste inchangé ...

function LabeledInput(props: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'phone-pad' | 'email-address' | 'numeric';
  returnKeyType?: 'done' | 'next';
  onBlur?: () => void;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}) {
  const {
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default',
    returnKeyType = 'done',
    onBlur,
    autoCapitalize = 'none',
  } = props;

  return (
    <View style={styles.inputWrap}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9AA0A6"
        keyboardType={keyboardType}
        returnKeyType={returnKeyType}
        onBlur={onBlur}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}

const CARD_BG = '#FFFFFF';
const TEXT_DARK = '#111827';
const TEXT_MUTED = '#6B7280';
const BORDER = '#E5E7EB';

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    backgroundColor: '#4A42E8',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  logoWrap: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logo: { width: 48, height: 48, resizeMode: 'contain' },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    overflow: 'hidden',
  },
  segmentedPill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
  },
  segment: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 1,
  },
  segmentText: {
    fontWeight: '700',
    color: TEXT_MUTED,
  },
  segmentTextActive: {
    color: TEXT_DARK,
  },
  contextTip: {
    marginTop: 14,
    marginBottom: 8,
    fontSize: 13,
    color: TEXT_MUTED,
  },
  form: {
    marginTop: 4,
  },
  inputWrap: {
    marginBottom: 12,
  },
  inputLabel: {
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  input: {
    height: 50,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: TEXT_DARK,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  countryCodeInput: {
    width: 88,
    height: 50,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: TEXT_DARK,
  },
  errorText: {
    marginTop: 6,
    color: '#DC2626',
    fontSize: 12.5,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 6,
    marginBottom: 2,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  checkboxTick: { color: '#fff', fontSize: 14, lineHeight: 14 },
  checkboxLabel: {
    flex: 1,
    color: '#374151',
    fontSize: 13,
  },
  submitButton: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  submitText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  secondary: {
    marginTop: 14,
    alignItems: 'center',
  },
  link: {
    color: '#4A42E8',
    fontWeight: '700',
  },
  footnote: {
    textAlign: 'center',
    color: TEXT_MUTED,
    fontSize: 12,
    marginTop: 12,
  },
  decorationTop: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 180,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  decorationBottom: {
    position: 'absolute',
    bottom: -80,
    left: -40,
    width: 220,
    height: 220,
    borderRadius: 220,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
});