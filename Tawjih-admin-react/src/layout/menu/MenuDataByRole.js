export const adminMenu = [
  {
    icon: "presentation",
    text: "dashboard",
    link: "/admin",
  },
  {
    icon: "users",
    text: "userManagement",
    active: false,
    subMenu: [
      {
        text: "userList",
        link: "/utilisateurs",
      },
      {
        text: "addUser",
        link: "/ajouter_utilisateur",
      },
      {
        text: "validatePending",
        link: "/admin/valider-inscriptions",
      },
    ],
  },
  {
    icon: "template",
    text: "content",
    active: false,
    subMenu: [
      {
        text: "articleList",
        link: "/articles",
      },
      {
        text: "addArticle",
        link: "/ajouter_article",
      },
      {
        text: "sendGroupNotifications",
        link: "/admin/notifications-groupees",
      },
    ],
  },
  {
    icon: "file-docs",
    text: "applications",
    active: false,
    subMenu: [
      {
        text: "allApplications",
        link: "/admin/candidatures",
      },
      {
        text: "exportData",
        link: "/admin/exporter-donnees",
      },
    ],
  },
  {
    icon: "ticket-off",
    text: "subscriptionsAndPayments",
    active: false,
    subMenu: [
      {
        text: "configureOffers",
        link: "/admin/configurer-offres",
      },
      {
        text: "financialTracking",
        link: "/admin/suivi-financier",
      },
    ],
  },
  {
    icon: "reports",
    text: "reports",
    link: "/admin/rapports",
  },
  {
    icon: "security",
    text: "auditAndSecurity",
    active: false,
    subMenu: [
      {
        text: "actionHistory",
        link: "/admin/historique-actions",
      },
      {
        text: "gdprCompliance",
        link: "/admin/conformite-rgpd",
      },
    ],
  },
  {
    icon: "setting",
    text: "systemSettings",
    active: false,
    subMenu: [
      {
        text: "paymentGateways",
        link: "/admin/passerelles-paiement",
      },
      {
        text: "languagesAndModels",
        link: "/admin/langues-modeles",
      },
    ],
  },
];

export const etudiantMenu = [
  {
    icon: "presentation",
    text: "dashboard",
    link: "/etudiant",
  },
  {
    icon: "user",
    text: "profile",
    active: false,
    subMenu: [
      {
        text: "personalInfo",
        link: "/etudiant/informations",
      },
      {
        text: "uploadedDocuments",
        link: "/etudiant/documents",
      },
      {
        text: "badgesAndProgress",
        link: "/etudiant/progression",
      },
    ],
  },
  {
    icon: "file-docs",
    text: "myApplications",
    active: false,
    subMenu: [
      {
        text: "applicationList",
        link: "/etudiant/candidatures",
      },
      {
        text: "newApplication",
        link: "/etudiant/nouvelle-candidature",
      },
    ],
  },
  {
    icon: "calendar",
    text: "calendar",
    link: "/etudiant/calendrier",
  },
  {
    icon: "chat",
    text: "messaging",
    link: "/etudiant/messagerie",
  },
  {
    icon: "wallet-alt",
    text: "payments",
    link: "/etudiant/paiements",
  },
  {
    icon: "help-circle",
    text: "helpCenter",
    link: "/etudiant/aide",
  },
  {
    icon: "setting",
    text: "settings",
    active: false,
    subMenu: [
      {
        text: "language",
        link: "/etudiant/parametres/langue",
      },
      {
        text: "notificationPreferences",
        link: "/etudiant/parametres/notifications",
      },
      {
        text: "security",
        link: "/etudiant/parametres/securite",
      },
    ],
  },
  {
    icon: "ticket-off",
    text: "mySubscriptions",
    link: "/etudiant/abonnements",
  },
];

export const secretaireMenu = [
  {
    icon: "presentation",
    text: "dashboard",
    link: "/secretaire",
  },
  {
    icon: "user-group",
    text: "students",
    active: false,
    subMenu: [
      {
        text: "fullStudentList",
        link: "/secretaire/etudiants",
      },
      {
        text: "reassignStudents",
        link: "/secretaire/reassigner-etudiants",
      },
    ],
  },
  {
    icon: "file-docs",
    text: "applications",
    link: "/secretaire/candidatures",
  },
  {
    icon: "wallet-alt",
    text: "payments",
    link: "/secretaire/paiements",
  },
  {
    icon: "calendar",
    text: "calendar",
    link: "/secretaire/calendrier",
  },
  {
    icon: "chat",
    text: "messaging",
    link: "/secretaire/messagerie",
  },
  {
    icon: "setting",
    text: "settings",
    link: "/secretaire/parametres",
  },
];

export const employeeMenu = [
  {
    icon: "presentation",
    text: "dashboard",
    link: "/employee",
  },
  {
    icon: "users",
    text: "students",
    active: false,
    subMenu: [
      {
        text: "assignedStudents",
        link: "/employee/etudiants",
      },
      {
        text: "manualRegistration",
        link: "/employee/inscrire-etudiant",
      },
    ],
  },
  {
    icon: "file-docs",
    text: "applications",
    link: "/employee/candidatures",
  },
  {
    icon: "wallet-alt",
    text: "payments",
    link: "/employee/paiements",
  },
  {
    icon: "calendar",
    text: "calendar",
    link: "/employee/calendrier",
  },
  {
    icon: "chat",
    text: "messaging",
    link: "/employee/messagerie",
  },
  {
    icon: "reports",
    text: "reports",
    link: "/employee/rapports",
  },
  {
    icon: "setting",
    text: "settings",
    link: "/employee/parametres",
  },
];
export const copywriterMenu = [
  {
    heading: "Dashboards",
  },
  {
    text: "Dashboard",
    icon: "presentation",
    link: "/copywriter",
  },
  {
    text: "Documents",
    icon: "folder-list",
    subMenu: [
      {
        text: "Saved",
        link: "/copywriter/document-saved",
      },
      {
        text: "Drafts",
        link: "/copywriter/document-drafts",
      },
    ],
  },
  {
    text: "Editor",
    icon: "edit",
    link: "/copywriter/document-editor",
  },
  {
    text: "Templates",
    icon: "layers",
    link: "/copywriter/templates",
  },
  {
    text: "History",
    icon: "clock",
    link: "/copywriter/history",
  },
  {
    text: "Pricing Plans",
    icon: "sign-usdc",
    link: "/copywriter/pricing-plans",
  },
  {
    text: "Profile",
    icon: "user",
    link: "/copywriter/profile",
  },
  {
    text: "Payments",
    icon: "wallet",
    newTab: true,
    link: "/copywriter/payment",
  },
  {
    heading: "Return To",
  },
  {
    text: "Main Dashboard",
    icon: "TawjihBa3dLbac-alt",
    link: "/",
  },
  {
    text: "All Components",
    icon: "layers-fill",
    link: "/components",
  },
];

export const copywriterHeaderMenu = [
  {
    text: "Documents",
    subMenu: [
      {
        text: "Saved",
        link: "/copywriter/document-saved",
      },
      {
        text: "Drafts",
        link: "/copywriter/document-drafts",
      },
    ],
  },
  {
    text: "Editor",
    link: "/copywriter/document-editor",
  },
  {
    text: "Templates",
    link: "/copywriter/templates",
  },
];