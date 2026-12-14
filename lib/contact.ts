import "server-only";
import { SAV_URL } from "./site";

export type ContactMessage = { name: string; email: string; subject: string; message: string };

/**
 * Un message de contact :
 * 1. devient une demande dans l'espace support (sav.feranet.fr, application à part)
 *    via son API d'entrée, protégée par le secret partagé SAV_INBOUND_TOKEN ;
 * 2. est envoyé par e-mail via Resend si RESEND_API_KEY (ajouté par l'intégration Resend du
 *    Vercel Marketplace) et CONTACT_TO (destinataire, gardé hors du code public) sont définis.
 * Il suffit que l'un des deux aboutisse : le message n'est pas perdu si le SAV est indisponible.
 */
export async function deliverContactMessage(msg: ContactMessage) {
  const ticketId = await createSavTicket(msg).catch((err) => {
    console.error("[contact] Échec de la création de la demande dans le SAV :", err);
    return null;
  });

  const mailed = await sendMail(msg, ticketId).catch((err) => {
    console.error("[contact] Échec de l'envoi de l'e-mail :", err);
    return false;
  });

  if (ticketId === null && !mailed) throw new Error("Message ni enregistré dans le SAV ni envoyé par e-mail.");
  return { ticketId, mailed };
}

/** Crée la demande dans le SAV. SAV_API_URL permet de viser un SAV local en développement. */
async function createSavTicket(msg: ContactMessage) {
  const token = process.env.SAV_INBOUND_TOKEN;
  if (!token) throw new Error("SAV_INBOUND_TOKEN n'est pas défini.");

  const res = await fetch(process.env.SAV_API_URL || `${SAV_URL}/api/contact`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(msg),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`SAV ${res.status} : ${await res.text()}`);
  const { id } = (await res.json()) as { id: number };
  return id;
}

/**
 * Expéditeur : CONTACT_FROM s'il est défini, sinon une adresse du domaine fourni par
 * l'intégration Resend (RESEND_EMAIL_DOMAIN), sinon l'adresse de test de Resend
 * (qui ne peut écrire qu'à l'adresse du compte Resend).
 */
function sender() {
  if (process.env.CONTACT_FROM) return process.env.CONTACT_FROM;
  const domain = process.env.RESEND_EMAIL_DOMAIN?.trim();
  return domain ? `Feranet <site@${domain}>` : "Feranet <onboarding@resend.dev>";
}

/** Envoi par l'API HTTP de Resend (recommandé par Vercel plutôt que SMTP depuis une fonction). */
async function sendMail(msg: ContactMessage, ticketId: number | null) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO?.trim();
  if (!apiKey) return false;
  if (!to) {
    console.warn("[contact] CONTACT_TO n'est pas défini : pas de copie par e-mail.");
    return false;
  }

  const footer =
    ticketId === null
      ? "La demande n'a pas pu être créée dans l'espace support."
      : `Demande n°${ticketId} dans l'espace support : ${SAV_URL}/${ticketId}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: sender(),
      to: [to],
      reply_to: msg.email,
      subject: `[feranet.fr] ${msg.subject || `Message de ${msg.name}`}`,
      text: `${msg.message}\n\n— ${msg.name} <${msg.email}>\n\n${footer}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status} : ${await res.text()}`);
  return true;
}
