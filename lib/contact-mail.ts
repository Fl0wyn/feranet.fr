import "server-only";
import type { ContactMessage } from "./contact";
import { SAV_URL } from "./site";

const SITE_URL = "https://www.feranet.fr";

/*
 * Copie par e-mail d'un message du formulaire de contact, pour le propriétaire du site.
 * Tout ce que saisit le visiteur est échappé : il ne peut ni injecter de HTML ni de lien.
 * Mise en page en tableaux et styles en ligne, la seule forme que toutes les messageries respectent ;
 * couleurs du site (globals.css) en hexadécimal, car les messageries ne lisent pas oklch.
 */

const C = {
  page: "#f4f4f7",
  card: "#ffffff",
  border: "#e4e4e8",
  text: "#171721",
  muted: "#686774",
  brand: "#9d40e8",
  brand1: "#bd34fe",
  brand2: "#41d1ff",
  quote: "#f8f8fa",
  warnBg: "#fff7ed",
  warnBorder: "#fed7aa",
  warnText: "#9a3412",
};
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Texte du visiteur en HTML : échappé, retours à la ligne conservés. */
const paragraphs = (s: string) => escapeHtml(s).replace(/\r?\n/g, "<br>");

/** Bouton compatible avec toutes les messageries : un lien dans une cellule colorée. */
const button = (href: string, label: string, primary: boolean) => `
  <td style="padding:0 8px 8px 0;">
    <a href="${escapeHtml(href)}" class="${primary ? "btn-primary" : "btn-secondary"}" style="display:inline-block;padding:11px 18px;border-radius:10px;font:600 14px/1 ${FONT};text-decoration:none;${
      primary
        ? `background:${C.text};color:#ffffff;border:1px solid ${C.text};`
        : `background:${C.card};color:${C.text};border:1px solid ${C.border};`
    }">${escapeHtml(label)}</a>
  </td>`;

export function contactMail(msg: ContactMessage, ticketId: number | null) {
  const title = msg.subject || `Message de ${msg.name}`;
  const subject = `[feranet.fr] ${title}`;
  const ticketUrl = ticketId === null ? null : `${SAV_URL}/${ticketId}`;
  const reply = `mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${title}`)}`;
  const preview = msg.message.replace(/\s+/g, " ").slice(0, 140);

  const text = [
    `Nouveau message de ${msg.name} <${msg.email}>`,
    msg.subject ? `Sujet : ${msg.subject}` : "",
    "",
    msg.message,
    "",
    ticketUrl
      ? `Demande n°${ticketId} dans l'espace support : ${ticketUrl}`
      : "La demande n'a pas pu être créée dans l'espace support.",
    "",
    "Répondez directement à cet e-mail pour écrire à cette personne.",
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(subject)}</title>
<style>
  @media (prefers-color-scheme: dark) {
    .page { background: #0a090f !important; }
    .card { background: #111118 !important; border-color: #282830 !important; }
    .text { color: #f1f1f4 !important; }
    .muted { color: #9d9da8 !important; }
    .brand { color: #c180ff !important; }
    .quote { background: #18181f !important; border-color: #9d40e8 !important; color: #f1f1f4 !important; }
    .rule { border-color: #282830 !important; }
    .btn-primary { background: #f1f1f4 !important; color: #111118 !important; border-color: #f1f1f4 !important; }
    .btn-secondary { background: #111118 !important; color: #f1f1f4 !important; border-color: #282830 !important; }
    .warn { background: #2a1709 !important; border-color: #7c2d12 !important; color: #fdba74 !important; }
  }
  @media (max-width: 520px) {
    .inner { padding: 26px 20px !important; }
  }
</style>
</head>
<body class="page" style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(`${msg.name} : ${preview}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="page" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:40px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
        <tr>
          <td style="padding:0 4px 20px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="32" height="32" align="center" valign="middle" style="width:32px;height:32px;border-radius:9px;background:${C.brand1};background-image:linear-gradient(135deg,${C.brand1},${C.brand2});color:#ffffff;font:700 16px/32px ${FONT};">F</td>
                <td class="text" style="padding-left:10px;font:700 16px/1 ${FONT};color:${C.text};">feranet<span class="muted" style="font-weight:400;color:${C.muted};">.fr</span></td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="card" style="background:${C.card};border:1px solid ${C.border};border-radius:16px;overflow:hidden;">
            <div style="height:4px;line-height:4px;font-size:0;background:${C.brand1};background-image:linear-gradient(120deg,${C.brand1},${C.brand2});">&nbsp;</div>
            <div class="inner" style="padding:32px 36px;font-family:${FONT};">
              <p class="brand" style="margin:0 0 8px;font:600 13px/1.4 ${FONT};color:${C.brand};">Nouveau message depuis le site</p>
              <h1 class="text" style="margin:0 0 20px;font:700 21px/1.35 ${FONT};color:${C.text};word-break:break-word;">${escapeHtml(title)}</h1>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
                <tr>
                  <td width="40" valign="top" style="width:40px;">
                    <div style="width:36px;height:36px;border-radius:18px;background:#f3e8fd;color:${C.brand};font:700 15px/36px ${FONT};text-align:center;">${escapeHtml(msg.name.trim().charAt(0).toUpperCase() || "?")}</div>
                  </td>
                  <td valign="middle" style="padding-left:10px;">
                    <div class="text" style="font:600 15px/1.3 ${FONT};color:${C.text};word-break:break-word;">${escapeHtml(msg.name)}</div>
                    <a href="${escapeHtml(`mailto:${msg.email}`)}" class="brand" style="font:400 14px/1.4 ${FONT};color:${C.brand};text-decoration:none;word-break:break-all;">${escapeHtml(msg.email)}</a>
                  </td>
                </tr>
              </table>

              <div class="quote text" style="margin:0 0 24px;padding:16px 18px;border-left:3px solid ${C.brand1};border-radius:0 10px 10px 0;background:${C.quote};font:400 15px/1.65 ${FONT};color:${C.text};word-break:break-word;">${paragraphs(msg.message)}</div>

              ${
                ticketUrl
                  ? ""
                  : `<p class="warn" style="margin:0 0 20px;padding:12px 14px;border:1px solid ${C.warnBorder};border-radius:10px;background:${C.warnBg};font:400 14px/1.5 ${FONT};color:${C.warnText};">La demande n'a pas pu être créée dans l'espace support : ce message n'existe que dans cet e-mail.</p>`
              }
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>${button(reply, `Répondre à ${msg.name}`, true)}${ticketUrl ? button(ticketUrl, `Ouvrir la demande n°${ticketId}`, false) : ""}</tr>
              </table>
            </div>
          </td>
        </tr>
        <tr>
          <td align="center" class="muted" style="padding:20px 8px 0;font:400 12px/1.7 ${FONT};color:${C.muted};">
            Envoyé par le formulaire de contact de <a href="${SITE_URL}" class="brand" style="color:${C.brand};text-decoration:none;">feranet.fr</a>.<br>
            Répondre à cet e-mail écrit directement à ${escapeHtml(msg.name)}.
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}
