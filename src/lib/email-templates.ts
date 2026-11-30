import { siteUrl } from "./env";
import { fcfa } from "./format";

/** Modèles HTML (mise en page en tableaux, styles en ligne : compatible Gmail, Outlook, mobile). */
const BLUE = "#27489a", ORANGE = "#ff6a13", INK = "#1b2333", MUTED = "#5b6478", BG = "#f3f5fa";
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const p = (t: string) => `<p style="margin:0 0 16px;line-height:1.6">${esc(t.trim()).replace(/\n/g, "<br>")}</p>`;
export const paragraphs = (t: string) => t.split(/\n{2,}/).filter((x) => x.trim()).map(p).join("");
const when = (iso: string) => {
  const d = new Date(iso);
  const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(d);
  return `${date} à ${String(d.getUTCHours())} h GMT`;
};

const btn = (label: string, href: string, boost = false) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td style="background:${boost ? ORANGE : BLUE};border-radius:8px">
   <a href="${href}" style="display:inline-block;padding:13px 22px;color:#fff;font-weight:700;text-decoration:none;font-size:16px;line-height:1.2">${esc(label)}</a></td></tr></table>`;

type Mail = { subject: string; html: string; text: string };
function layout(o: { subject: string; pre: string; title: string; body: string; unsub?: string; sign?: boolean }): Mail {
  const foot = o.unsub
    ? `Vous recevez ce message car vous avez un profil sur Bricolo. <a href="${o.unsub}" style="color:${MUTED}">Se désabonner des messages marketing</a>.`
    : `Message envoyé par Bricolo suite à une action sur votre compte. Besoin d'aide ? Répondez à ce message ou écrivez à <a href="mailto:contact@monbricolo.com" style="color:${MUTED}">contact@monbricolo.com</a>.`;
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(o.subject)}</title></head><body style="margin:0;background:${BG};font-family:Arial,Helvetica,sans-serif;color:${INK}">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.pre)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:12px;overflow:hidden">
<tr><td style="background:${BLUE};padding:16px 28px"><img src="${siteUrl()}/email/logo-bricolo-blanc.png" width="98" height="32" alt="Bricolo" style="display:block;border:0;outline:none;color:#fff;font-size:22px;font-weight:700;font-family:Arial,Helvetica,sans-serif"></td></tr>
<tr><td style="padding:28px 28px 8px;font-size:16px"><h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:${INK}">${esc(o.title)}</h1>${o.body}${o.sign === false ? "" : `<p style="margin:8px 0 16px;color:${MUTED}">L'équipe Bricolo</p>`}</td></tr>
<tr><td style="padding:16px 28px 26px;border-top:1px solid #e3e7f0;font-size:12px;line-height:1.5;color:${MUTED}">${foot}<br>Bricolo · artisans de confiance en Afrique de l'Ouest francophone</td></tr>
</table></td></tr></table></body></html>`;
  const text = html.replace(/<span[\s\S]*?<\/span>/, "").replace(/<a [^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g, "$2 : $1")
    .replace(/<\/td>(?=\s*<td)/g, " : ").replace(/<\/(p|h1|tr|blockquote)>/g, "\n\n").replace(/<br>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n").trim();
  return { subject: o.subject, html, text };
}


/** Guide de démarrage : ce qui fait la différence entre une fiche qui reçoit des appels et une fiche ignorée. */
const guide = (intro: string, max = 7) => {
  const steps: [string, string][] = [
    ["Une couverture en paysage", "Première chose que voit le client. Une belle photo horizontale de votre travail, nette, en pleine lumière, sans texte ni logo. Tournez le téléphone avant de photographier."],
    ["3 à 8 photos de vos réalisations", "Avant/après, chantier terminé, détails soignés. Une fiche avec des photos reçoit beaucoup plus d'appels. Pas de photos de personnes ni de documents."],
    ["Une promesse qui commence par « Je vais… »", "Exemples : « Je vais installer votre climatisation », « Je vais construire votre portail métallique ». Le client comprend en une seconde ce que vous faites pour lui."],
    ["Une description concrète", "3 ou 4 phrases : ce que vous faites, depuis combien de temps, vos garanties, le matériel que vous utilisez, votre rapidité. Écrivez comme vous parleriez à un client."],
    ["Un tarif de départ clair", "Choisissez « À partir de … FCFA » avec l'unité (par intervention, par heure, par m²…). Un prix visible rassure, le prix final se discute ensuite. Vous pouvez aussi choisir « Sur devis gratuit »."],
    ["Vos horaires et vos zones", "Indiquez vos jours et heures de disponibilité, et toutes les villes ou communes où vous vous déplacez : vous apparaissez dans plus de recherches."],
    ["Répondre vite", "Répondez aux appels et aux messages WhatsApp dans l'heure : c'est le critère n° 1 pour décrocher le chantier."],
  ];
  const rows = steps.slice(0, max).map(([h, d], i) => `<tr><td valign="top" style="padding:0 12px 14px 0;width:26px"><div style="width:26px;height:26px;border-radius:13px;background:${BLUE};color:#fff;font-weight:700;font-size:13px;line-height:26px;text-align:center">${i + 1}</div></td><td style="padding:0 0 14px;line-height:1.55"><b>${esc(h)}</b><br><span style="color:${MUTED}">${esc(d)}</span></td></tr>`).join("");
  return p(intro) + `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 12px;width:100%">${rows}</table>`;
};

/* ───────── Transactionnels ───────── */
export const profileReceived = (name: string) => layout({
  subject: "Votre dossier Bricolo est en cours de vérification", pre: "Nous vérifions votre identité, réponse sous 24 à 48 h.",
  title: `Merci ${name}, votre dossier est bien reçu`,
  body: p("Notre équipe vérifie votre pièce d'identité et votre profil. Vous recevrez un e-mail dès que votre profil est en ligne, en général sous 24 à 48 heures.") +
    p("Si un document est illisible ou incomplet, nous vous l'indiquons dans un e-mail avec la raison : vous pourrez alors le renvoyer en quelques minutes.") +
    p("Vos documents ne sont jamais montrés aux clients : seule l'administration peut les consulter.") +
    p("Une question ? Écrivez-nous depuis « Contacter Bricolo » dans votre espace, ou à contact@monbricolo.com.") +
    guide("En attendant, préparez votre fiche : c'est elle qui vous fera gagner des clients. Voici comment la réussir.") +
    btn("Compléter ma fiche", `${siteUrl()}/tableau-de-bord?s=profil`),
});

export const profileDecision = (name: string, approved: boolean, artisanId: string, reason?: string) => approved
  ? layout({
    subject: "Votre profil Bricolo est en ligne", pre: "Votre identité est vérifiée, les clients peuvent vous trouver.",
    title: `${name}, votre profil est validé`,
    body: p("Votre identité est vérifiée et votre profil est visible dans les résultats de recherche. Les clients peuvent vous appeler, vous écrire sur WhatsApp ou vous envoyer une demande.") +
      btn("Voir ma fiche", `${siteUrl()}/artisan/${artisanId}`) +
      guide("Dernier conseil avant les premiers appels : les 3 choses qui font choisir votre fiche.", 3) +
      btn("Améliorer ma fiche", `${siteUrl()}/tableau-de-bord?s=profil`) +
      p("Quand votre fiche est complète, vous pouvez aussi apparaître en tête des résultats de votre métier avec un boost, depuis votre tableau de bord."),
  })
  : layout({
    subject: "Votre profil Bricolo n'a pas pu être validé", pre: "Quelques informations sont à corriger.",
    title: "Votre profil n'a pas pu être validé",
    body: p(`Bonjour ${name}, nous n'avons pas pu valider votre profil pour le moment.`) +
      (reason ? `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${ORANGE};line-height:1.6"><b>Motif :</b> ${esc(reason)}</blockquote>` : "") +
      p("Corrigez le point indiqué et renvoyez votre dossier : cela prend quelques minutes. Les documents précédents sont remplacés par les nouveaux.") +
      p("Pour être accepté du premier coup : photographiez la pièce entière, bien à plat, en pleine lumière, sans reflet ni doigt devant le texte ; sur le selfie, votre visage et la pièce doivent être bien visibles.") +
      p("Une question ? Répondez à ce message, nous vous aidons.") +
      btn("Corriger mon dossier", `${siteUrl()}/activation`),
  });

export const badgeGranted = (name: string, artisanId: string) => layout({
  subject: "Vous avez le badge Vérifié sur Bricolo", pre: "Votre fiche inspire plus de confiance.",
  title: `${name}, le badge Vérifié est activé`,
  body: p("Votre fiche affiche désormais le badge Vérifié et remonte mieux dans les résultats, à égalité de boost.") + btn("Voir ma fiche", `${siteUrl()}/artisan/${artisanId}`),
});

export const requestForArtisan = (o: { client: string | null; email: string | null; phone?: string | null; description: string; urgent: boolean; artisanId: string }) => layout({
  subject: `${o.urgent ? "Urgent : " : ""}Nouvelle demande sur Bricolo`, pre: o.description.slice(0, 90),
  title: o.urgent ? "Nouvelle demande urgente" : "Vous avez une nouvelle demande",
  body: p(`${o.client || "Un client"} vous écrit :`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(o.description).replace(/\n/g, "<br>")}</blockquote>` +
    (o.phone ? p(`Pour répondre, le plus simple : écrivez-lui sur WhatsApp ou appelez le <b>+${esc(o.phone)}</b>.`) : "") +
    (o.email ? p(`${o.phone ? "Vous pouvez aussi" : "Pour répondre,"} écrire à ${esc(o.email)} (il suffit de répondre à ce message).`) : "") +
    btn("Voir mes demandes", `${siteUrl()}/tableau-de-bord`),
});

export const requestForClient = (artisan: string, description: string) => layout({
  subject: `Votre demande a été envoyée à ${artisan}`, pre: "L'artisan vous répond directement par e-mail.",
  title: "Votre demande est envoyée",
  body: p(`${artisan} a reçu votre demande et vous répondra directement à cette adresse e-mail.`) +
    p("Conseil : demandez un prix clair avant le début du travail et ne payez jamais la totalité à l’avance. En cas de problème, vous pouvez signaler l’artisan depuis sa fiche sur Bricolo.") +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(description).replace(/\n/g, "<br>")}</blockquote>` +
    p("Pour un dépannage urgent, vous pouvez aussi l'appeler depuis sa fiche."),
});

export const reviewRequest = (artisan: string, url: string) => layout({
  subject: `Votre avis sur ${artisan}`, pre: "30 secondes pour aider les prochains clients.",
  title: "Comment s’est passé votre chantier ?",
  body: p(`${artisan} a traité votre demande. Si le travail est terminé, votre avis aide les prochains clients à choisir un artisan de confiance.`) +
    btn("Donner mon avis", url, true) +
    p("Ce lien est personnel et ne peut servir qu’une fois. Vous n’avez pas besoin de créer de compte."),
});

export const boostReceipt = (o: { name: string; label: string; zone: string | null; duration: string; amount: number; endsAt: string; merged: boolean }) => layout({
  subject: `Paiement reçu : ${o.label} activé`, pre: `Actif jusqu'au ${when(o.endsAt)}.`,
  title: o.merged ? "Votre boost est prolongé" : "Votre boost est actif",
  body: p(`Bonjour ${o.name}, nous avons bien reçu votre paiement.`) +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;font-size:15px;line-height:1.5">
      <tr><td style="padding:6px 0;color:${MUTED}">Boost</td><td align="right"><b>${esc(o.label)}</b></td></tr>
      ${o.zone ? `<tr><td style="padding:6px 0;color:${MUTED}">Zone</td><td align="right"><b>${esc(o.zone)}</b></td></tr>` : ""}
      <tr><td style="padding:6px 0;color:${MUTED}">Durée ajoutée</td><td align="right"><b>${esc(o.duration)}</b></td></tr>
      <tr><td style="padding:6px 0;color:${MUTED}">Montant</td><td align="right"><b>${fcfa(o.amount)}</b></td></tr>
      <tr><td style="padding:6px 0;color:${MUTED}">Actif jusqu'au</td><td align="right"><b>${when(o.endsAt)}</b></td></tr></table>` +
    btn("Voir mes boosts", `${siteUrl()}/boosts`, true),
});

export const accountDeletionScheduled = (name: string, at: string) => layout({
  subject: "Suppression de votre compte Bricolo : vous avez 7 jours", pre: "Votre fiche est masquée. Vous pouvez annuler jusqu'à la date indiquée.",
  title: `${name}, votre compte sera supprimé le ${new Date(at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`,
  body: p("Vous avez demandé la suppression de votre compte. Votre fiche n'est plus visible des clients. À la date indiquée, votre compte, vos photos, vos pièces d'identité et vos statistiques seront effacés définitivement.") +
    p("Si vous avez changé d'avis, connectez-vous et cliquez sur « Annuler la suppression » : votre fiche reviendra comme avant.") +
    p("Si vous n'êtes pas à l'origine de cette demande, annulez-la tout de suite et changez votre mot de passe, puis écrivez-nous à contact@monbricolo.com.") +
    btn("Annuler la suppression", `${siteUrl()}/tableau-de-bord?s=compte`),
});

export const boostExpiring = (name: string, label: string, endsAt: string) => layout({
  subject: `Votre ${label.toLowerCase()} se termine bientôt`, pre: `Fin le ${when(endsAt)}.`,
  title: "Votre boost se termine bientôt",
  body: p(`Bonjour ${name}, votre ${label.toLowerCase()} prend fin le ${when(endsAt)}.`) +
    p("Renouvelez-le maintenant pour garder votre place en tête des résultats : la durée s'ajoute à celle qui reste, rien n'est perdu.") +
    btn("Renouveler mon boost", `${siteUrl()}/boosts`, true),
});

export const proRecap = (o: { name: string; trial: boolean; endsAt: string; vues: number; appels: number; wa: number; demandes: number }) => {
  const total = o.appels + o.wa + o.demandes;
  const line = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;
  return layout({
    subject: o.trial ? "Votre essai du Forfait Pro se termine bientôt" : "Votre Forfait Pro se termine bientôt : voici votre bilan",
    pre: total > 0 ? `${line(total, "contact reçu", "contacts reçus")} pendant votre forfait.` : `Fin le ${when(o.endsAt)}.`,
    title: o.trial ? "Votre essai se termine bientôt" : "Votre Forfait Pro se termine bientôt",
    body: p(`Bonjour ${o.name}, votre ${o.trial ? "essai du Forfait Pro" : "Forfait Pro"} prend fin le ${when(o.endsAt)}.`) +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;border:1px solid #e3e7f0;border-radius:10px"><tr>
        <td align="center" style="padding:14px"><b style="font-size:22px">${o.vues}</b><br><span style="color:${MUTED};font-size:13px">vues</span></td>
        <td align="center" style="padding:14px"><b style="font-size:22px">${o.appels}</b><br><span style="color:${MUTED};font-size:13px">appels</span></td>
        <td align="center" style="padding:14px"><b style="font-size:22px">${o.wa}</b><br><span style="color:${MUTED};font-size:13px">WhatsApp</span></td>
        <td align="center" style="padding:14px"><b style="font-size:22px">${o.demandes}</b><br><span style="color:${MUTED};font-size:13px">demandes</span></td></tr></table>` +
      p(total > 0 ? `Pendant votre forfait : ${line(o.appels, "appel", "appels")}, ${line(o.wa, "message WhatsApp", "messages WhatsApp")} et ${line(o.demandes, "demande", "demandes")}.` : "Les premiers jours servent surtout à être trouvé : photos, prestations et zones complètes font la différence.") +
      p("Pour garder vos 10 prestations, vos 20 photos, vos quartiers en plus et le badge Pro, prolongez votre forfait : la durée s'ajoute à celle qui reste.") +
      btn("Prolonger mon Forfait Pro", `${siteUrl()}/tableau-de-bord?s=forfait`, true),
  });
};

export const documentsReminder = (name: string) => layout({
  subject: "Finalisez votre profil Bricolo : il manque vos documents", pre: "Photo et pièce d'identité requises pour être en ligne.",
  title: `${name}, votre profil n'est pas encore en ligne`,
  body: p("Pour mettre votre profil en ligne, nous devons vérifier votre identité. Il vous reste à envoyer :") +
    p("1. Une photo de vous (votre visage ou votre logo)\n2. Votre pièce d'identité : carte d'identité, passeport, permis ou carte consulaire\n3. Un selfie où vous tenez cette pièce") +
    p("Comptez cinq minutes, depuis votre téléphone. Vos documents ne sont jamais montrés aux clients : seule l'équipe Bricolo les consulte. Réponse sous 24 à 48 heures.") +
    btn("Envoyer mes documents", `${siteUrl()}/activation`) +
    p("Un souci pour envoyer vos photos ? Répondez à ce message, nous vous aidons."),
});

/* ───────── Marketing (avec désabonnement) ───────── */
export const completeProfileNudge = (unsub: string) => layout({
  subject: "Terminez votre profil Bricolo", pre: "Il ne manque que quelques informations.", unsub,
  title: "Il ne manque plus grand-chose",
  body: p("Vous avez créé votre compte Bricolo, mais votre fiche n'existe pas encore : les clients ne peuvent pas vous trouver.") +
    p("Ajoutez votre métier, vos zones et votre numéro de téléphone : cela prend deux minutes, et c'est gratuit.") +
    btn("Terminer mon profil", `${siteUrl()}/tableau-de-bord`),
});

export const firstBoostNudge = (name: string, unsub: string) => layout({
  subject: "Faites-vous remarquer par plus de clients", pre: "Les boosts sont facultatifs : à vous de voir.", unsub,
  title: `${name}, faites-vous remarquer`,
  body: p("Votre profil est en ligne. Avec un boost, vous pouvez apparaître en tête des résultats de votre métier dans votre zone, ou à la une de l'accueil, avec la mention « ⭐ Mis en avant ».") +
    p("C'est facultatif et payable en Mobile Money. Les durées et les tarifs sont affichés avant tout paiement.") +
    btn("Découvrir les boosts", `${siteUrl()}/boosts`, true),
});

export const campaign = (subject: string, text: string, name: string, unsub: string) => layout({
  subject, pre: text.replace(/\s+/g, " ").slice(0, 100), unsub, title: subject,
  body: paragraphs(text.replace(/\{\{\s*nom\s*\}\}/gi, name)),
});

export const reportForAdmin = (o: { artisan: string; artisanId: string; reasonLabel: string; details: string; contact: string }) => layout({
  subject: `Signalement : ${o.artisan}`, pre: o.reasonLabel,
  title: "Nouveau signalement",
  body: p(`Un client signale ${o.artisan}.\nMotif : ${o.reasonLabel}`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(o.details).replace(/\n/g, "<br>")}</blockquote>` +
    p(`Contact du client : ${o.contact}`) + btn("Traiter le signalement", `${siteUrl()}/admin/signalements`),
});

export const sanctionForArtisan = (o: { name: string; kind: "avertissement" | "badge_retire" | "suspension" | "bannissement"; reason: string }) => {
  const t = { avertissement: ["Avertissement sur votre profil Bricolo", "Un signalement vous concernant a été examiné. Ceci est un avertissement."], badge_retire: ["Votre badge « Vérifié » a été retiré", "Suite à un signalement examiné par notre équipe, votre badge « Vérifié » a été retiré."], suspension: ["Votre profil Bricolo est suspendu", "Suite à un signalement examiné par notre équipe, votre profil n’est plus visible sur Bricolo."], bannissement: ["Votre compte Bricolo est fermé", "Suite à des manquements graves à la charte, votre profil est retiré définitivement de Bricolo."] }[o.kind];
  return layout({
    subject: t[0], pre: t[1], title: t[0],
    body: p(`Bonjour ${o.name},`) + p(t[1]) + `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(o.reason).replace(/\n/g, "<br>")}</blockquote>` +
      p("Vous pouvez répondre à ce message si vous pensez qu’il s’agit d’une erreur. Notre charte de l’artisan rappelle les règles à respecter.") + btn("Lire la charte", `${siteUrl()}/charte-artisan`),
  });
};

export const supportForAdmin = (o: { artisan: string; artisanId: string; text: string }) => layout({
  subject: `Message de ${o.artisan}`, pre: o.text.slice(0, 90),
  title: "Nouveau message d’un artisan",
  body: p(`${o.artisan} vous écrit depuis son tableau de bord.`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(o.text).replace(/\n/g, "<br>")}</blockquote>` +
    btn("Répondre", `${siteUrl()}/admin/support/${o.artisanId}`),
});

export const supportReplyForArtisan = (o: { name: string; text: string }) => layout({
  subject: "Réponse de l’équipe Bricolo", pre: o.text.slice(0, 90),
  title: "L’équipe Bricolo vous a répondu",
  body: p(`Bonjour ${o.name},`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(o.text).replace(/\n/g, "<br>")}</blockquote>` +
    p("Vous pouvez continuer la conversation depuis votre tableau de bord.") + btn("Ouvrir la conversation", `${siteUrl()}/tableau-de-bord?s=aide`),
});

export const signupFailureForAdmin = (o: { email: string; kind: string; message: string; count: number }) => layout({
  subject: "Inscription échouée sur Bricolo", pre: `${o.count} inscription(s) échouée(s) récemment.`,
  title: "Une inscription a échoué",
  body: p(`${o.count > 1 ? `${o.count} personnes n'ont pas pu` : "Une personne n'a pas pu"} créer leur compte récemment (dernier cas : ${o.email}).`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid #b3261e;line-height:1.6"><b>${esc(o.kind)}</b><br>${esc(o.message).slice(0, 300)}</blockquote>` +
    p("Cause fréquente : le mot de passe SMTP (clé API Resend) ou la limite d'envoi dans Supabase.") +
    btn("Voir les inscriptions échouées", `${siteUrl()}/admin/inscriptions`),
});

export const appErrorForAdmin = (o: { path: string; method: string; message: string; digest?: string }) => layout({
  subject: "Erreur sur monbricolo.com", pre: `${o.method} ${o.path}`,
  title: "Une erreur serveur est survenue",
  body: p(`Une page a planté (${esc(o.method)} ${esc(o.path)}).`) +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid #b3261e;line-height:1.6;word-break:break-word">${esc(o.message).slice(0, 400)}${o.digest ? `<br><span style="color:#5b6478">Référence : ${esc(o.digest)}</span>` : ""}</blockquote>` +
    p("Pour éviter les doublons, un seul message de ce type part par demi-heure. Les détails sont dans les journaux Vercel (Runtime Logs)."),
});

export const quoteForClient = (names: string[], description: string) => layout({
  subject: `Votre demande de devis a été envoyée à ${names.length} artisans`, pre: "Les artisans vous répondent directement.",
  title: "Votre demande de devis est envoyée",
  body: p(`Votre demande a été envoyée à ${names.length} artisans vérifiés : ${names.map(esc).join(", ")}. Ils vous répondent directement, par téléphone, WhatsApp ou e-mail.`) +
    p("Comparez les réponses : prix, délai, ce qui est inclus. Demandez un prix clair avant le début du travail et ne payez jamais la totalité à l’avance. En cas de problème, vous pouvez signaler un artisan depuis sa fiche sur Bricolo.") +
    `<blockquote style="margin:0 0 16px;padding:12px 16px;background:${BG};border-left:4px solid ${BLUE};line-height:1.6">${esc(description).replace(/\n/g, "<br>")}</blockquote>`,
});

export const zoneMissingForAdmin = (o: { zone: string; country: string; who: string }) => layout({
  subject: `Zone demandée : ${o.zone} (${o.country})`, pre: `Un artisan ne trouve pas « ${o.zone} » dans la liste.`,
  title: "Une ville ou un quartier manque",
  body: p(`Un artisan (${esc(o.who)}) ne trouve pas <b>${esc(o.zone)}</b> dans la liste des zones de <b>${esc(o.country)}</b>.`) +
    p("Ajoutez-la depuis l’administration (Prix, « Ajouter une zone ou une ville »), puis répondez-lui depuis la messagerie pour qu’il la choisisse."),
});
