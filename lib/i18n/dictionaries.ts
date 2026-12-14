// Textes de l'interface en anglais et en français.
// Les articles du wiki restent en anglais (fichiers Markdown).

export const LOCALES = ["en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "locale";

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

const en = {
  meta: {
    title: "Florian · Websites, IT & design — Feranet",
    description: "I build websites, look after your IT and design your brand — from the first sketch to a reliable launch, in plain words.",
  },
  nav: {
    wiki: "Wiki",
    services: "Services",
    portfolio: "Portfolio",
    contact: "Contact me",
    tickets: "Support",
    search: "Search…",
    searchAria: "Search",
    menu: "Menu",
    home: "Feranet home",
    theme: "Toggle color theme",
    language: "Passer en français",
  },
  footer: { license: "Released under the GPL-3.0 License", source: "Source", cv: "CV" },
  social: { email: "Email", github: "GitHub", linkedin: "LinkedIn", portfolio: "Portfolio" },
  search: {
    placeholder: "Search the wiki, pages, links…",
    groups: { Navigation: "Navigation", Wiki: "Wiki", Links: "Links" },
    loading: "Loading index…",
    noResults: "No results for “{q}”.",
    wikiSub: "Browse every guide",
    ticketsSub: "Follow your requests",
    newTicket: "New request",
    newTicketSub: "Ask me for help",
  },
  home: {
    badge: "Open to new projects and opportunities",
    hello: "Hi, I'm Florian 👋",
    role: "I build websites and keep your IT running smoothly.",
    intro:
      "Web developer, system administrator and graphic designer: I take care of your project from the first sketch to a reliable launch — and I explain everything in plain words.",
    ctaPrimary: "Let's talk about your project",
    ctaSecondary: "See my work",
    promises: ["10 years of experience in IT", "Clear, jargon-free communication", "One contact from design to hosting"],
    floating: { launch: "Website launched", secure: "Servers secured", design: "Design approved" },
    scroll: "Discover",
    servicesEyebrow: "What I can do for you",
    servicesHeading: "Three skills, one person to talk to.",
    servicesLead: "Whether you need a new website, a hand with your IT or a fresh look, I'll help you get there — without the headaches.",
    services: {
      web: {
        title: "Websites & web apps",
        text: "A fast, modern website that looks great on every screen and is easy for you to update.",
        points: ["Showcase websites", "Custom web applications", "Online tools for your team"],
      },
      it: {
        title: "IT & servers",
        text: "Your servers, backups and network looked after, so you can focus on your business.",
        points: ["Setup and maintenance", "Security and backups", "Day-to-day support"],
      },
      design: {
        title: "Design & branding",
        text: "Logos, visuals and interfaces that make a strong first impression and reflect who you are.",
        points: ["Visual identity", "Website and app design", "Social media visuals"],
      },
    },
    whyEyebrow: "Why work with me",
    whyHeading: "Working together should be simple.",
    why: {
      human: { title: "I speak human", text: "No jargon: you always know where your project stands and why." },
      allInOne: { title: "All in one place", text: "Design, development and hosting handled by the same person." },
      reliable: { title: "Built to last", text: "Secure, documented work that keeps running long after launch." },
      close: { title: "Based in France", text: "Easy to reach, in your language and your time zone." },
    },
    stepsEyebrow: "How it works",
    stepsHeading: "From idea to launch, in three steps.",
    steps: [
      { title: "We talk", text: "You tell me about your needs, your goals and your budget. I listen and suggest the right approach." },
      { title: "I build", text: "I design and develop your project, and keep you in the loop with regular updates you can try." },
      { title: "You launch", text: "Your project goes live — and I stay around to maintain it, improve it and answer your questions." },
    ],
    resourcesEyebrow: "Free resources",
    resourcesHeading: "A peek into how I work.",
    resourcesLead: "I share my notes openly, and my clients follow their requests in a simple support space.",
    wikiTitle: "My notebook, open to all",
    wikiText: "{n} practical guides on Linux, Windows and GLPI that I use every day — free to read.",
    ticketsTitle: "A support space for clients",
    ticketsText: "Report a problem or ask for a change, then follow its progress step by step.",
    demo: {
      open: ["New contact form", "Printer offline"],
      progress: ["Website redesign"],
      resolved: ["Daily backups", "Email set up"],
    },
    contactEyebrow: "Contact",
    contactTitle: "Have a project in mind?",
    contactText: "Tell me about it — we'll find the right solution together. Fill in the form, or reach me by email or on LinkedIn.",
    contactPrimary: "Send me an email",
    socialDesc: {
      email: "contact+site@feranet.fr",
      github: "My open-source projects",
      linkedin: "My background and experience",
      portfolio: "My experience, skills and projects",
    },
  },
  wiki: {
    metaDescription: "Friendly, step-by-step guides to set up, secure and fix your servers and PCs.",
    eyebrow: "My notebook · {n} guides",
    title: "Welcome to my notebook 📒",
    lead: "Step-by-step guides I write for myself and share with everyone: set up a server, secure it, fix a Windows PC… Copy, paste, done.",
    searchPlaceholder: "What are you looking for? (docker, ssh, backup…)",
    overview: "Welcome",
    menu: "Browse the guides",
    onThisPage: "On this page",
    edit: "Suggest an improvement",
    previous: "Previous guide",
    next: "Next guide",
    copy: "Copy",
    englishOnly: "",
    readingTime: "{n} min read",
    sectionsCount: "{n} sections",
    guides: "{n} guides",
    browse: "Browse by topic",
    startTitle: "Not sure where to start?",
    startText: "These guides are a great first step.",
    helpTitle: "Stuck on something?",
    helpText: "This guide doesn't cover your case, or you'd rather have someone do it for you? I'd be happy to help.",
    helpCta: "Ask me for help",
    tipTitle: "Good to know",
    tipText: "Every command has a Copy button: hover a code block and click it.",
    sections: {
      linux: { title: "Linux", description: "Install, secure and run your Linux servers." },
      windows: { title: "Windows", description: "Tame your Windows PCs: commands, activation and cleanup." },
      glpi: { title: "GLPI", description: "Manage your IT inventory and keep it secure." },
      archives: { title: "Archives", description: "Older notes that can still come in handy." },
    },
  },
  // Statuts des demandes, pour l'aperçu du SAV sur l'accueil.
  tickets: {
    status: { open: "New", in_progress: "In progress", waiting: "On hold", resolved: "Resolved", closed: "Closed" },
  },
  contactForm: {
    title: "Send me a message",
    name: "Your name",
    namePlaceholder: "Jane Doe",
    email: "Your email",
    emailPlaceholder: "jane@company.com",
    subject: "Subject",
    subjectPlaceholder: "A website for my business",
    optional: "optional",
    message: "Your message",
    messagePlaceholder: "Tell me about your project, your needs or your question…",
    send: "Send my message",
    privacy: "Your details are only used to reply to you.",
    successTitle: "Message sent, thank you! 🙌",
    successText: "I'll get back to you as soon as possible.",
    another: "Send another message",
    errors: {
      name: "Please tell me your name.",
      email: "This email address doesn't look valid.",
      message: "Your message is a bit short (10 characters minimum).",
      spam: "Something went wrong. Please wait a few seconds and try again.",
      server: "The message couldn't be sent. Please try again, or write to me directly by email.",
    },
  },
  portfolio: {
    metaTitle: "Portfolio",
    metaDescription: "Florian Feramus — Linux sysadmin and full-stack developer. Experience, skills and projects.",
    eyebrow: "Portfolio",
    hello: "Nice to meet you, I'm Florian.",
    years: "years in IT",
    projectsCount: "projects",
    roles: "roles, one company",
    viewCv: "View my CV",
    contact: "Get in touch",
    experienceEyebrow: "Experience",
    experienceTitle: "10 years growing from technician to developer.",
    skillsEyebrow: "Skills",
    skillsTitle: "What I work with every day.",
    softTitle: "How I work",
    projectsEyebrow: "Projects",
    projectsTitle: "A few things I've built.",
    projectsLead: "Websites built for clients, open-source tools and side projects — from a tour website to server monitoring.",
    filters: { all: "All", client: "Clients", web: "Web", sysadmin: "Sysadmin" },
    code: "Code",
    demo: "Live",
    ctaTitle: "Want to work together?",
    ctaText: "Whether it's a job opportunity or a project, I'd love to hear from you.",
  },
  cv: {
    metaTitle: "CV",
    metaDescription: "Curriculum vitae of Florian Feramus, Linux sysadmin and full-stack developer.",
    print: "Download as PDF",
    printHint: "Opens your browser's print window — choose “Save as PDF”.",
    back: "Back to portfolio",
    contact: "Contact",
    skills: "Skills",
    languages: "Languages",
    interests: "Interests",
    profile: "Profile",
    experience: "Experience",
    education: "Education",
    stack: "Technologies",
  },
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist — or it moved during the rewrite.",
    back: "Back home",
  },
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  meta: {
    title: "Florian · Sites web, informatique & design — Feranet",
    description: "Je crée votre site, je m'occupe de votre informatique et je conçois votre identité visuelle — de la maquette à la mise en ligne, sans jargon.",
  },
  nav: {
    wiki: "Wiki",
    services: "Services",
    portfolio: "Portfolio",
    contact: "Me contacter",
    tickets: "Support",
    search: "Rechercher…",
    searchAria: "Rechercher",
    menu: "Menu",
    home: "Accueil Feranet",
    theme: "Changer de thème",
    language: "Switch to English",
  },
  footer: { license: "Publié sous licence GPL-3.0", source: "Code source", cv: "CV" },
  social: { email: "E-mail", github: "GitHub", linkedin: "LinkedIn", portfolio: "Portfolio" },
  search: {
    placeholder: "Rechercher dans le wiki, les pages, les liens…",
    groups: { Navigation: "Navigation", Wiki: "Wiki", Links: "Liens" },
    loading: "Chargement de l'index…",
    noResults: "Aucun résultat pour « {q} ».",
    wikiSub: "Parcourir tous les guides",
    ticketsSub: "Suivre vos demandes",
    newTicket: "Nouvelle demande",
    newTicketSub: "Me demander de l'aide",
  },
  home: {
    badge: "Ouvert à de nouveaux projets et opportunités",
    hello: "Salut, moi c'est Florian 👋",
    role: "Je crée vos sites web et je m'occupe de votre informatique.",
    intro:
      "Développeur web, administrateur système et graphiste : je prends en charge votre projet de la première maquette jusqu'à une mise en ligne fiable — et je vous explique tout avec des mots simples.",
    ctaPrimary: "Parlons de votre projet",
    ctaSecondary: "Voir mes réalisations",
    promises: ["10 ans d'expérience en informatique", "Des échanges clairs, sans jargon", "Un seul interlocuteur, du design à l'hébergement"],
    floating: { launch: "Site mis en ligne", secure: "Serveurs sécurisés", design: "Maquette validée" },
    scroll: "Découvrir",
    servicesEyebrow: "Ce que je peux faire pour vous",
    servicesHeading: "Trois métiers, un seul interlocuteur.",
    servicesLead: "Un nouveau site, un coup de main pour votre informatique ou une identité visuelle à rafraîchir : je vous accompagne, sans prise de tête.",
    services: {
      web: {
        title: "Sites & applications web",
        text: "Un site rapide et moderne, beau sur tous les écrans et facile à mettre à jour.",
        points: ["Sites vitrines", "Applications web sur mesure", "Outils en ligne pour votre équipe"],
      },
      it: {
        title: "Informatique & serveurs",
        text: "Vos serveurs, sauvegardes et réseau entre de bonnes mains, pour que vous puissiez vous concentrer sur votre activité.",
        points: ["Installation et maintenance", "Sécurité et sauvegardes", "Support au quotidien"],
      },
      design: {
        title: "Design & identité visuelle",
        text: "Logos, visuels et interfaces qui marquent les esprits et vous ressemblent.",
        points: ["Identité visuelle", "Design de sites et d'applications", "Visuels pour les réseaux sociaux"],
      },
    },
    whyEyebrow: "Pourquoi travailler avec moi",
    whyHeading: "Travailler ensemble doit rester simple.",
    why: {
      human: { title: "Je parle votre langue", text: "Pas de jargon : vous savez toujours où en est votre projet, et pourquoi." },
      allInOne: { title: "Tout au même endroit", text: "Design, développement et hébergement gérés par la même personne." },
      reliable: { title: "Fait pour durer", text: "Un travail sécurisé et documenté, qui tourne bien longtemps après la mise en ligne." },
      close: { title: "Basé en France", text: "Facile à joindre, dans votre langue et votre fuseau horaire." },
    },
    stepsEyebrow: "Comment ça se passe",
    stepsHeading: "De l'idée à la mise en ligne, en trois étapes.",
    steps: [
      { title: "On discute", text: "Vous me parlez de vos besoins, de vos objectifs et de votre budget. J'écoute et je vous propose la bonne approche." },
      { title: "Je réalise", text: "Je conçois et développe votre projet, et je vous tiens informé avec des points réguliers que vous pouvez tester." },
      { title: "Vous lancez", text: "Votre projet est en ligne — et je reste là pour le maintenir, l'améliorer et répondre à vos questions." },
    ],
    resourcesEyebrow: "Ressources gratuites",
    resourcesHeading: "Un aperçu de ma façon de travailler.",
    resourcesLead: "Je partage mes notes en accès libre, et mes clients suivent leurs demandes dans un espace de support tout simple.",
    wikiTitle: "Mon carnet, ouvert à tous",
    wikiText: "{n} guides pratiques sur Linux, Windows et GLPI que j'utilise au quotidien — en libre accès.",
    ticketsTitle: "Un espace de support pour mes clients",
    ticketsText: "Signalez un problème ou demandez une modification, puis suivez son avancement étape par étape.",
    demo: {
      open: ["Nouveau formulaire de contact", "Imprimante hors ligne"],
      progress: ["Refonte du site"],
      resolved: ["Sauvegardes quotidiennes", "Messagerie configurée"],
    },
    contactEyebrow: "Contact",
    contactTitle: "Un projet en tête ?",
    contactText: "Parlez-m'en — on trouvera ensemble la bonne solution. Remplissez le formulaire, ou joignez-moi par e-mail ou sur LinkedIn.",
    contactPrimary: "M'écrire un e-mail",
    socialDesc: {
      email: "contact+site@feranet.fr",
      github: "Mes projets open source",
      linkedin: "Mon parcours et mon expérience",
      portfolio: "Mon expérience, mes compétences et mes projets",
    },
  },
  wiki: {
    metaDescription: "Des guides pas à pas, simples et clairs, pour installer, sécuriser et dépanner vos serveurs et PC.",
    eyebrow: "Mon carnet · {n} guides",
    title: "Bienvenue dans mon carnet 📒",
    lead: "Des guides pas à pas que j'écris pour moi et que je partage avec tout le monde : installer un serveur, le sécuriser, dépanner un PC Windows… Copiez, collez, c'est fait.",
    searchPlaceholder: "Que cherchez-vous ? (docker, ssh, sauvegarde…)",
    overview: "Bienvenue",
    menu: "Parcourir les guides",
    onThisPage: "Sur cette page",
    edit: "Proposer une amélioration",
    previous: "Guide précédent",
    next: "Guide suivant",
    copy: "Copier",
    englishOnly: "Ce guide est rédigé en anglais, mais les commandes restent les mêmes 😉",
    readingTime: "{n} min de lecture",
    sectionsCount: "{n} parties",
    guides: "{n} guides",
    browse: "Parcourir par thème",
    startTitle: "Vous ne savez pas par où commencer ?",
    startText: "Ces guides sont un excellent point de départ.",
    helpTitle: "Vous bloquez sur quelque chose ?",
    helpText: "Ce guide ne couvre pas votre cas, ou vous préférez que quelqu'un s'en occupe pour vous ? Je serai ravi de vous aider.",
    helpCta: "Me demander de l'aide",
    tipTitle: "Bon à savoir",
    tipText: "Chaque commande a un bouton Copier : survolez un bloc de code et cliquez dessus.",
    sections: {
      linux: { title: "Linux", description: "Installer, sécuriser et faire tourner vos serveurs Linux." },
      windows: { title: "Windows", description: "Dompter vos PC Windows : commandes, activation et nettoyage." },
      glpi: { title: "GLPI", description: "Gérer votre parc informatique et le garder en sécurité." },
      archives: { title: "Archives", description: "D'anciennes notes qui peuvent encore servir." },
    },
  },
  // Statuts des demandes, pour l'aperçu du SAV sur l'accueil.
  tickets: {
    status: { open: "Nouvelle", in_progress: "En cours", waiting: "En pause", resolved: "Résolue", closed: "Fermée" },
  },
  contactForm: {
    title: "Envoyez-moi un message",
    name: "Votre nom",
    namePlaceholder: "Marie Dupont",
    email: "Votre e-mail",
    emailPlaceholder: "marie@entreprise.fr",
    subject: "Sujet",
    subjectPlaceholder: "Un site pour mon activité",
    optional: "facultatif",
    message: "Votre message",
    messagePlaceholder: "Parlez-moi de votre projet, de vos besoins ou de votre question…",
    send: "Envoyer mon message",
    privacy: "Vos coordonnées servent uniquement à vous répondre.",
    successTitle: "Message envoyé, merci ! 🙌",
    successText: "Je reviens vers vous très vite.",
    another: "Envoyer un autre message",
    errors: {
      name: "Indiquez-moi votre nom.",
      email: "Cette adresse e-mail ne semble pas valide.",
      message: "Votre message est un peu court (10 caractères minimum).",
      spam: "Un souci est survenu. Patientez quelques secondes et réessayez.",
      server: "Le message n'a pas pu être envoyé. Réessayez, ou écrivez-moi directement par e-mail.",
    },
  },
  portfolio: {
    metaTitle: "Portfolio",
    metaDescription: "Florian Feramus — sysadmin Linux et développeur full stack. Expérience, compétences et projets.",
    eyebrow: "Portfolio",
    hello: "Enchanté, moi c'est Florian.",
    years: "ans dans l'informatique",
    projectsCount: "projets",
    roles: "postes, une même entreprise",
    viewCv: "Voir mon CV",
    contact: "Me contacter",
    experienceEyebrow: "Expérience",
    experienceTitle: "10 ans, de technicien à développeur.",
    skillsEyebrow: "Compétences",
    skillsTitle: "Ce que j'utilise au quotidien.",
    softTitle: "Ma façon de travailler",
    projectsEyebrow: "Projets",
    projectsTitle: "Quelques réalisations.",
    projectsLead: "Des sites réalisés pour des clients, des outils open source et des projets perso — d'un site de tournée à la supervision de serveurs.",
    filters: { all: "Tous", client: "Clients", web: "Web", sysadmin: "Sysadmin" },
    code: "Code",
    demo: "En ligne",
    ctaTitle: "On travaille ensemble ?",
    ctaText: "Une opportunité professionnelle ou un projet : je serai ravi d'en discuter.",
  },
  cv: {
    metaTitle: "CV",
    metaDescription: "Curriculum vitae de Florian Feramus, sysadmin Linux et développeur full stack.",
    print: "Télécharger en PDF",
    printHint: "Ouvre la fenêtre d'impression du navigateur — choisissez « Enregistrer au format PDF ».",
    back: "Retour au portfolio",
    contact: "Contact",
    skills: "Compétences",
    languages: "Langues",
    interests: "Centres d'intérêt",
    profile: "Profil",
    experience: "Expériences",
    education: "Formation",
    stack: "Technologies",
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas — ou elle a été déplacée pendant la refonte.",
    back: "Retour à l'accueil",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

/** Remplace les {clés} d'un texte. */
export function format(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

/** Choisit la langue préférée à partir d'un en-tête Accept-Language. */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  const prefs = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.trim().slice(2) ?? 1);
      return { lang: tag.toLowerCase().split("-")[0], q: Number.isNaN(q) ? 0 : q };
    })
    .filter((p) => p.lang && p.q > 0)
    .sort((a, b) => b.q - a.q);
  return prefs.map((p) => p.lang).find(isLocale) ?? DEFAULT_LOCALE;
}

export const intlLocale = (l: Locale) => (l === "fr" ? "fr-FR" : "en-GB");

export function timeAgo(iso: string, locale: Locale, now = Date.now()) {
  const s = Math.round((new Date(iso).getTime() - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(intlLocale(locale), { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31557600],
    ["month", 2629800],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of units) if (Math.abs(s) >= secs) return rtf.format(Math.round(s / secs), unit);
  return rtf.format(0, "second");
}

export function formatDate(iso: string, locale: Locale) {
  return new Date(iso).toLocaleString(intlLocale(locale), {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  });
}
