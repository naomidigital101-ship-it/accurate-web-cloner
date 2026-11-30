import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

/**
 * עמוד תודה בסוף טופס מסירת התפילין (DonateForm מעביר לכאן אחרי שליחה מוצלחת).
 * הנוסח לפי מסמך הלקוח מ-12.11.2026: כותרת בלבד. noindex - אין לו ערך בחיפוש.
 */
export const Route = createFileRoute("/give_/thanks")({
  head: () => ({
    meta: [
      { title: "תודה רבה על תרומתכם | קשר של תפילין" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GiveThanksPage,
});

function GiveThanksPage() {
  return (
    <PageShell title="תודה רבה על תרומתכם">
      <div className="formpage-wrap">
        <p className="thanks-back"><a href="/" className="e-btn-step">לדף הבית</a></p>
      </div>
    </PageShell>
  );
}
