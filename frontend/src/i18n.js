import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      // App
      appTitle: "LLM Council",
      tagline: "Multi-model collaborative Q&A: collective wisdom, anonymous peer review, comprehensive decision-making",
      privacyWarning: "Privacy Notice: All conversations are visible to all visitors, please do not enter sensitive information",

      // Sidebar
      newConversation: "New Conversation",
      conversations: "Conversations",

      // Chat Interface
      welcomeTitle: "Welcome to LLM Council",
      welcomeSubtitle: "Create a new conversation to get started",
      startConversation: "Start a conversation",
      askQuestion: "Ask a question to consult the LLM Council",
      placeholder: "Ask your question... (Shift+Enter for new line, Enter to send)",
      send: "Send",
      consultingCouncil: "Consulting the council...",

      // Stages
      stage1Title: "Stage 1: Individual Responses",
      stage2Title: "Stage 2: Peer Rankings",
      stage2Description: "Each model evaluated all responses (anonymized as Response A, B, C, etc.) and provided rankings. Below, model names are shown in bold for readability, but the original evaluation used anonymous labels.",
      rawEvaluations: "Raw Evaluations",
      extractedRanking: "Extracted Ranking",
      aggregateRankings: "Aggregate Rankings (Street Cred)",
      aggregateDescription: "Combined results across all peer evaluations (lower score is better):",
      stage3Title: "Stage 3: Final Council Answer",
      chairman: "Chairman",

      // Loading messages
      loadingStage1: "Running Stage 1: Collecting individual responses...",
      loadingStage2: "Running Stage 2: Peer rankings...",
      loadingStage3: "Running Stage 3: Final synthesis...",

      // Council
      councilMembers: "Council Members",

      // Share
      share: "Share",
      copyLink: "Copy link",
      copied: "Copied!",
      shareToX: "Share to X",

      // You label
      you: "You",
      llmCouncil: "LLM Council",

      // Stats
      avg: "Avg",
      votes: "votes",

      // Errors
      errorRateLimited: "Too many requests, please try again later",
      errorContentTooLong: "Message cannot exceed {max} characters",
      errorContentEmpty: "Please enter a message",
      errorGeneric: "An error occurred, please try again",
      charCount: "{count}/{max}",

      // Promo badges
      zenmuxPromo: "25% off",
      voyraPromo: "Free",
    },
  },
  fr: {
    translation: {
      // App
      appTitle: "Conseil LLM",
      tagline: "Q&R collaborative multi-modèles : sagesse collective, évaluation anonyme par les pairs, prise de décision complète",
      privacyWarning: "Avis de confidentialité : Toutes les conversations sont visibles par tous les visiteurs, veuillez ne pas entrer d'informations sensibles",

      // Sidebar
      newConversation: "Nouvelle conversation",
      conversations: "Conversations",

      // Chat Interface
      welcomeTitle: "Bienvenue au Conseil LLM",
      welcomeSubtitle: "Créez une nouvelle conversation pour commencer",
      startConversation: "Démarrer une conversation",
      askQuestion: "Posez une question au Conseil LLM",
      placeholder: "Posez votre question... (Maj+Entrée pour nouvelle ligne, Entrée pour envoyer)",
      send: "Envoyer",
      consultingCouncil: "Consultation du conseil...",

      // Stages
      stage1Title: "Étape 1 : Réponses individuelles",
      stage2Title: "Étape 2 : Classements par les pairs",
      stage2Description: "Chaque modèle a évalué toutes les réponses (anonymisées en Réponse A, B, C, etc.) et a fourni des classements. Ci-dessous, les noms des modèles sont affichés en gras pour la lisibilité, mais l'évaluation originale utilisait des étiquettes anonymes.",
      rawEvaluations: "Évaluations brutes",
      extractedRanking: "Classement extrait",
      aggregateRankings: "Classements agrégés",
      aggregateDescription: "Résultats combinés de toutes les évaluations par les pairs (un score plus bas est meilleur) :",
      stage3Title: "Étape 3 : Réponse finale du Conseil",
      chairman: "Président",

      // Loading messages
      loadingStage1: "Étape 1 en cours : Collecte des réponses individuelles...",
      loadingStage2: "Étape 2 en cours : Classement par les pairs...",
      loadingStage3: "Étape 3 en cours : Synthèse finale...",

      // Council
      councilMembers: "Membres du Conseil",

      // Share
      share: "Partager",
      copyLink: "Copier le lien",
      copied: "Copié !",
      shareToX: "Partager sur X",

      // You label
      you: "Vous",
      llmCouncil: "Conseil LLM",

      // Stats
      avg: "Moy",
      votes: "votes",

      // Errors
      errorRateLimited: "Trop de requêtes, veuillez réessayer plus tard",
      errorContentTooLong: "Le message ne peut pas dépasser {max} caractères",
      errorContentEmpty: "Veuillez entrer un message",
      errorGeneric: "Une erreur s'est produite, veuillez réessayer",
      charCount: "{count}/{max}",

      // Promo badges
      zenmuxPromo: "-25%",
      voyraPromo: "Gratuit",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    lng: "en", // Force English as default
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
