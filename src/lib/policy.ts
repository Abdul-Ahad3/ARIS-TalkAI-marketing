export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "cta"; text: string; label: string; href: string };

export interface PolicySection {
  id: string;
  title: string;
  blocks: Block[];
}

export const privacyIntro =
  "This policy explains what information the ARIS TalkAI app processes, why it is processed, and the choices you have.";

export const privacySections: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        text: "MHTechFusion develops and publishes ARIS TalkAI, a real-time speech translation and calling application for Android. This Privacy Policy applies to the ARIS TalkAI app.",
      },
      {
        type: "p",
        text: "Its purpose is to describe, in plain language, the information the app processes and how that information is used, shared and protected.",
      },
    ],
  },
  {
    id: "information-we-process",
    title: "Information We Process",
    blocks: [
      { type: "p", text: "To provide the app, we process the following information:" },
      {
        type: "ul",
        items: [
          "Account information: you sign in with Google Sign-In, and Firebase Authentication manages your authenticated account. The app does not currently offer email/password sign-in.",
          "Audio: speech captured through your device microphone is transmitted to an external speech/translation service provider for live processing.",
          "Call metadata and call history: stored by our backend to support calling and call history features.",
          "Device information: information about your device that is necessary for the app to function and to deliver push notifications.",
        ],
      },
      {
        type: "p",
        text: "Device contacts may be accessed locally on your device to support contact-related features. Contacts are not uploaded to, or synchronized with, our servers.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    blocks: [
      { type: "p", text: "We use the information described above to:" },
      {
        type: "ul",
        items: [
          "Authenticate you and manage your account.",
          "Provide real-time speech processing and translation.",
          "Provide calling and communication functionality.",
          "Provide call history functionality.",
          "Send push notifications.",
        ],
      },
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Services and Data Sharing",
    blocks: [
      { type: "p", text: "The app relies on the following third-party services:" },
      {
        type: "ul",
        items: [
          "Firebase Authentication: used to authenticate users and manage accounts.",
          "Firebase Cloud Messaging: used to deliver push notifications.",
          "An external speech/translation service provider: receives audio from the app in order to process speech and produce translations in real time.",
        ],
      },
      {
        type: "p",
        text: "These services process information only to support the functionality described above. We do not sell personal information.",
      },
    ],
  },
  {
    id: "permissions",
    title: "Microphone and Contacts Permissions",
    blocks: [
      {
        type: "p",
        text: "Microphone: the app needs microphone access to capture your speech for real-time translation and calls. Audio captured through the microphone is transmitted to an external speech/translation service provider for processing.",
      },
      {
        type: "p",
        text: "Contacts: the app may access your device contacts to support contact-related features. Contacts are accessed locally on your device and are not uploaded or synchronized to our servers.",
      },
    ],
  },
  {
    id: "audio-and-call-data",
    title: "Audio and Call Data",
    blocks: [
      {
        type: "p",
        text: "Live audio processing and stored call history are different things. Audio is processed live so that speech can be translated during use. The app does not store audio as call recordings.",
      },
      {
        type: "p",
        text: "Separately, our backend stores call metadata and call history to support calling and call history features.",
      },
    ],
  },
  {
    id: "storage-security-retention",
    title: "Data Storage, Security, and Retention",
    blocks: [
      {
        type: "p",
        text: "Authentication services and our backend are used to support the application, including real-time calling and communication.",
      },
      {
        type: "p",
        text: "We take reasonable technical and organizational measures to protect information. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      },
      {
        type: "p",
        text: "We retain information only for as long as reasonably necessary for the purposes described in this policy, subject to applicable legal obligations.",
      },
    ],
  },
  {
    id: "account-deletion",
    title: "Account and Data Deletion",
    blocks: [
      {
        type: "p",
        text: "You can start account deletion from within ARIS TalkAI: open Account Settings and choose \"Delete My Account and Data\".",
      },
      {
        type: "p",
        text: "If you cannot access the app, you can request deletion by emailing info@mhtechfusion.com.",
      },
      {
        type: "cta",
        text: "For full details on how to delete your account and data, see our account deletion page.",
        label: "Account deletion",
        href: "/account-deletion",
      },
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "ARIS TalkAI is not directed at children, and we do not collect personal information from children. If you believe a child has provided personal information through the app, please contact us so we can take appropriate action.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    blocks: [
      {
        type: "p",
        text: "We will keep updating this Privacy Policy from time to time. The revised versions will be published on this page.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    blocks: [
      {
        type: "cta",
        text: "For questions about this policy or your information, contact us at:",
        label: "info@mhtechfusion.com",
        href: "mailto:info@mhtechfusion.com",
      },
    ],
  },
];