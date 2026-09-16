import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css';

export default function VoucherHub() {
  return <section className="voucher-demo voucher-hub" dir="rtl" aria-labelledby="voucher-hub-title">
    <div className="voucher-demo__notice"><span className="voucher-demo__dot" />מתחם ניסיוני · להצגת האפשרויות לליאור · לא לרכישת שובר</div>
    <div className="voucher-hub__hero">
      <div>
        <span className="voucher-demo__eyebrow">ליאור שחר / שוברי מתנה</span>
        <h1 id="voucher-hub-title">לתת רגע<br /><em>של שקט.</em></h1>
        <p>אותה מתנה. שתי דרכים להזמין אותה.<br />בוחנים יחד איך יהיה הכי נוח לקבל הזמנות לשוברי טיפול.</p>
        <div className="voucher-hub__prices"><span>טיפול קצר <strong>300 ₪</strong></span><span>טיפול ארוך <strong>400 ₪</strong></span></div>
      </div>
      <figure><img src="/voucher-demo/original-voucher.jpeg" alt="שובר המתנה של ליאור שחר, בעיצוב טבעי בגוני קרם וזית" /><figcaption>העיצוב המקורי · התמונה מציגה טיפול של 60 דקות</figcaption></figure>
    </div>
    <div className="voucher-hub__choices">
      <article><span className="voucher-hub__number">01 / תשלום באפליקציה</span><h2>מהאתר לפייבוקס או לביט</h2><p>בוחרים טיפול וממלאים פרטי מתנה. משם עוברים לקבוצת תשלום באפליקציה, או סורקים QR מהמחשב.</p><ul><li>מחוברים קישורי ניסיון שסיפק רפאל; ביט בסכום 1 ₪.</li><li>אישור באפליקציה מעביר כסף אמיתי — לא לליאור.</li><li>פרטי הטופס אינם נשמרים או נשלחים, ואין אימות תשלום אוטומטי.</li></ul><Link className="voucher-demo__primary" to="/voucher/payment">לניסיון עם קישור תשלום <span aria-hidden="true">←</span></Link></article>
      <article><span className="voucher-hub__number">02 / תיאום אישי</span><h2>מהאתר לוואטסאפ של ליאור</h2><p>בוחרים טיפול, ממלאים פרטים וברכה ומקבלים הודעה מוכנה. אפשר לעבור עליה לפני השליחה לליאור.</p><ul><li>אין תשלום בדף; מתאמים אותו עם ליאור.</li><li>פתיחת וואטסאפ מכינה טיוטה. השליחה נעשית על ידכם.</li><li>ליאור בודק את התשלום ושולח את השובר ידנית.</li></ul><Link className="voucher-demo__primary voucher-demo__primary--outline" to="/voucher/whatsapp">לניסיון עם הודעת וואטסאפ <span aria-hidden="true">←</span></Link></article>
    </div>
    <div className="voucher-hub__next"><span className="voucher-demo__eyebrow">מה צריך להחליט?</span><h2>מתחילים פשוט. מחברים לפי הצורך.</h2><p>להזמנות מעטות אפשר לבחור בתיאום בוואטסאפ. למעבר לתשלום באפליקציה צריך להחליף את קישורי הניסיון בקישורים של ליאור ולדאוג להעברת פרטי ההזמנה אליו. משלוח אוטומטי של שוברים יצריך חיבור נוסף לשמירת הזמנות, אימות תשלום ושליחת מיילים.</p><p>קישור הביט הניסיוני תקף עד 15.09.2027 לפי ההזמנה. אין כאן סליקת אשראי או חלופה אוטומטית למי שאין לו את האפליקציות. בשתי הדוגמאות לא נשלחים מיילים.</p><Link to="/">חזרה לאתר של ליאור ←</Link></div>
  </section>;
}
