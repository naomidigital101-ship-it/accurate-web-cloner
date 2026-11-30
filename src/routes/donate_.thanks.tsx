import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

/**
 * עמוד תודה בסוף תרומה כספית. עובד רק אם בהגדרות דף התשלום במשולם מוגדרת כתובת חזרה אחרי הצלחה: https://or-hadash.org.il/donate/thanks.
 * הנוסח לפי מסמך הלקוח מ-12.11.2026: כותרת בלבד. noindex - אין לו ערך בחיפוש.
 */
export const Route = createFileRoute("/donate_/thanks")({
  head: () => ({
    meta: [
      { title: "תודה רבה על תרומתכם | קשר של תפילין" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DonateThanksPage,
});

function DonateThanksPage() {
  return (
    <PageShell title="תודה רבה על תרומתכם">
      <div className="formpage-wrap">
        <p className="thanks-back"><a href="/" className="e-btn-step">לדף הבית</a></p>
      </div>
    </PageShell>
  );
}
