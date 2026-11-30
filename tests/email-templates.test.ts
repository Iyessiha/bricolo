import { describe, it, expect } from "vitest";
import * as T from "../src/lib/email-templates";

const samples = () => [
  T.profileReceived("Awa"), T.profileDecision("Awa", true, "id1"), T.profileDecision("Awa", false, "id1", "Pièce illisible"),
  T.badgeGranted("Awa", "id1"), T.documentsReminder("Awa"), T.completeProfileNudge("https://x/u"), T.firstBoostNudge("Awa", "https://x/u"),
  T.accountDeletionScheduled("Awa", "2026-12-05T10:00:00Z"),
];

describe("e-mails", () => {
  it("chaque modèle a un objet, un html et un texte propres", () => {
    for (const m of samples()) {
      expect(m.subject.length).toBeGreaterThan(5);
      expect(m.html).not.toMatch(/undefined|\[object/);
      expect(m.text).not.toMatch(/undefined|<\w+/);
    }
  });
  it("le rappel de premier boost n'annonce aucun prix", () => {
    const m = T.firstBoostNudge("Awa", "https://x/u");
    expect(m.subject + m.html).not.toMatch(/FCFA|\d{3}\s?F/);
    expect(m.html).toContain("Mis en avant");
  });
  it("le refus affiche le motif et les conseils", () => {
    const m = T.profileDecision("Awa", false, "id1", "Pièce illisible");
    expect(m.text).toContain("Pièce illisible");
    expect(m.text).toContain("à plat");
  });
});
