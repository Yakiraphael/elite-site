# אתר התדמית של עילית ישראלית

האתר הציבורי של העמותה, בכתובת https://elite-cic.com.
כל שינוי שנשמר בענף `main` מתפרסם לאתר אוטומטית תוך כמה דקות (GitHub Pages).

- מערכת הניהול נמצאת בנפרד, ב-Base44, בכתובת https://elite-israel.base44.app. הכתובת מוגדרת ב-`src/config.js`.
- טופס ההרשמה המוקדמת וטופס יצירת הקשר נשלחים למייל של העמותה דרך FormSubmit (`src/lib/sendForm.js`). התמונות שמורות ב-`public/images`.

## הרצה מקומית

```
npm install
npm run dev
```
