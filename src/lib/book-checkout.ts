/** הקשר למעבר ל-Grow בלבד; אינו אישור תשלום ואינו מקור לאירוע purchase. */
export const CHECKOUT_STORAGE_KEY = "kb_checkout";

/**
 * מסמן בדפדפן שהגולש יצא לתשלום ב-Grow, כדי שדף התודה (/book-thanks) ידווח
 * חזרה מהסליקה ואת ההמרה של Google Ads. חייב לרוץ בכל כפתור שמוביל ל-Grow:
 * עד 6.12.2026 הוא רץ רק ב-/book-order, ולכן רכישה שהתחילה ב-/book או
 * בדף הבית לא נספרה גם כשהקונה חזר לדף התודה.
 */
export function markCheckout(quantity: number, total: number, delivery = "chosen_in_grow") {
  try {
    localStorage.setItem(
      CHECKOUT_STORAGE_KEY,
      JSON.stringify({ quantity, delivery, total, at: Date.now() }),
    );
  } catch {
    /* מצב פרטי או חסימת אחסון - המדידה לא שוברת את התשלום */
  }
}
