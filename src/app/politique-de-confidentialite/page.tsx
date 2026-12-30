import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité — Cirrion",
  description: "Politique de confidentialité et traitement des données personnelles chez Cirrion.",
  alternates: { canonical: "https://www.cirrion.eu/politique-de-confidentialite" },
});

export default function Confidentialite() {
  return (
    <main>
      <LegalPage
        badge="Confidentialité"
        title="Politique de confidentialité"
        updated="30 décembre 2026"
        blocks={[
          {
            heading: "Notre engagement",
            body: [
              "Cirrion accorde une importance particulière à la protection de vos données personnelles, dans le respect du Règlement Général sur la Protection des Données (RGPD).",
              "Vos données sont hébergées sur nos propres serveurs, en France. Les échanges et les sauvegardes sont chiffrés.",
            ],
          },
          {
            heading: "Données collectées",
            body: [
              "Nous collectons uniquement les données nécessaires au fonctionnement du service : informations de compte, données de facturation, ainsi que les documents et échanges que vous traitez via Cirrion (devis, factures, messages).",
            ],
          },
          {
            heading: "Utilisation des données",
            body: [
              "Vos données sont utilisées exclusivement pour fournir et améliorer le service Cirrion. Elles ne sont jamais revendues à des tiers.",
            ],
          },
          {
            heading: "Conservation",
            body: [
              "Vos données sont conservées pendant la durée de votre abonnement, puis supprimées ou anonymisées dans les délais légaux applicables, sauf obligation légale de conservation.",
            ],
          },
          {
            heading: "Vos droits",
            body: [
              "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et de portabilité de vos données.",
              "Pour exercer ces droits, écrivez à contact@cirrion.eu.",
            ],
          },
          {
            "id": "donnees-google",
            "heading": "Données de votre compte Google (Gmail)",
            "body": [
              "Responsable : Cirrion, EI Florian Gagnebien. Contact : contact@cirrion.eu. Vous connectez votre compte Gmail vous-même, après une page d'information et la page d'autorisation de Google.",
              {
                "sub": "Données auxquelles Cirrion accède"
              },
              {
                "list": [
                  "les nouveaux e-mails reçus : expéditeur, objet, date, texte et pièces jointes ;",
                  "les e-mails envoyés et reçus que l'application recherche pour savoir si un document est parti ou si un client a répondu ;",
                  "les libellés Gmail et l'adresse du compte connecté ;",
                  "la clé d'accès remise par Google. Cirrion ne reçoit jamais votre mot de passe Google."
                ]
              },
              {
                "sub": "Utilisation"
              },
              {
                "list": [
                  "envoyer en votre nom vos devis, factures, relances, comptes rendus et réponses ;",
                  "afficher, trier et résumer vos e-mails dans l'onglet « Mails » et préparer des brouillons de réponse ;",
                  "poser des libellés et archiver les publicités et les messages traités. Cirrion ne supprime aucun e-mail de Gmail."
                ]
              },
              {
                "sub": "Intelligence artificielle"
              },
              "L'expéditeur, l'objet et le texte des e-mails reçus sont envoyés à Mistral AI (France), notre prestataire, pour le tri, le résumé et le brouillon. Quand vous demandez à l'assistant si un document est parti, il reçoit la date, le destinataire et l'objet des e-mails envoyés trouvés. Une réponse à un e-mail reçu ne part qu'après votre validation. Les données Gmail ne servent pas à créer, entraîner ou améliorer des modèles d'intelligence artificielle, ni par Cirrion, ni par Mistral AI.",
              {
                "sub": "Stockage et protection"
              },
              "Les e-mails triés et leurs pièces jointes sont enregistrés sur les serveurs de Cirrion en France, dans un espace séparé pour chaque entreprise. Les échanges passent par des connexions chiffrées (HTTPS). L'accès demande un compte personnel et des droits. Les sauvegardes sont chiffrées avant d'être copiées chez Cloudflare.",
              {
                "sub": "Partage"
              },
              "Les données Gmail ne sont ni vendues, ni louées, ni utilisées pour la publicité ou pour évaluer une solvabilité. Elles sont transmises seulement à Mistral AI (traitement décrit ci-dessus) et à Cloudflare (acheminement sécurisé et sauvegardes chiffrées), ou si la loi l'impose. Personne chez Cirrion ne lit vos e-mails, sauf avec votre accord explicite pour une assistance, pour la sécurité ou si la loi l'exige.",
              {
                "sub": "Conservation et suppression"
              },
              "Les e-mails enregistrés dans Cirrion sont gardés pendant votre abonnement, puis supprimés avec votre espace. Les copies de sauvegarde expirent sous 95 jours. Vous pouvez :",
              {
                "list": [
                  "retirer l'accès à tout moment sur votre compte Google (https://myaccount.google.com/connections) : Cirrion ne peut alors plus lire ni envoyer ;",
                  "demander l'effacement des données Gmail déjà enregistrées à contact@cirrion.eu : réponse sous 30 jours."
                ]
              }
            ]
          },
          {
            "id": "google-data",
            "lang": "en",
            "heading": "Google user data (Gmail)",
            "body": [
              "The use of information received from Google Workspace scopes will adhere to the Google User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
              {
                "sub": "Data accessed"
              },
              "New incoming emails (sender, subject, date, body, attachments); sent and received emails the app searches to check whether a document was sent or a customer replied; Gmail labels; the connected address; the access token issued by Google. We never receive your Google password.",
              {
                "sub": "Use"
              },
              "Sending quotes, invoices, reminders, reports and replies on your behalf; displaying, sorting and summarising your emails in the \"Mails\" tab and preparing reply drafts; applying labels and archiving advertising and processed messages. Cirrion does not delete any email from Gmail.",
              {
                "sub": "Artificial intelligence"
              },
              "The sender, subject and body of incoming emails are sent to Mistral AI (France), our processor, for sorting, summaries and drafts. When you ask the assistant whether a document was sent, it receives the date, recipient and subject of the matching sent emails. A reply to an incoming email is only sent after you approve it. Gmail data is not used to create, train or improve AI models, by Cirrion or by Mistral AI.",
              {
                "sub": "Storage and protection"
              },
              "Sorted emails and attachments are stored on Cirrion's servers in France, in a separate space for each company. Data travels over HTTPS. Access requires a personal account and permissions. Backups are encrypted before being copied to Cloudflare.",
              {
                "sub": "Sharing"
              },
              "Gmail data is never sold, rented, or used for advertising or credit assessment. It is transferred only to Mistral AI (as described above) and Cloudflare (secure routing and encrypted backups), or where required by law. Nobody at Cirrion reads your emails, except with your explicit agreement for support, for security purposes, or where required by law.",
              {
                "sub": "Retention and deletion"
              },
              "Emails stored in Cirrion are kept during your subscription, then deleted with your workspace. Backup copies expire within 95 days. You can revoke access at any time in your Google Account (https://myaccount.google.com/connections) and request deletion of stored Gmail data at contact@cirrion.eu; we answer within 30 days."
            ]
          },
          {
            heading: "Cookies",
            body: [
              "Ce site ne dépose aucun cookie. Il n'utilise ni outil de mesure d'audience, ni traceur publicitaire, ni bouton de réseau social, et les polices de caractères sont hébergées sur nos propres serveurs : aucune requête n'est adressée à un tiers lors de votre visite.",
              "Seul un indicateur technique temporaire est conservé par votre navigateur pendant la session, afin de ne pas rejouer l'animation d'accueil à chaque page. Il ne contient aucune donnée personnelle, n'est jamais transmis et disparaît à la fermeture de l'onglet.",
              "Aucun bandeau de consentement n'est donc nécessaire. Si un outil de mesure d'audience devait être ajouté à l'avenir, votre consentement préalable serait recueilli.",
            ],
          },
        ]}
      />
    </main>
  );
}
