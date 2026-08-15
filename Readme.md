# Kalkulyator — Solar 100

Retro solar-kalkulyator üslubunda hazırlanmış, LCD ekranlı, klaviatura dəstəkli sadə kalkulyator.

## Fayl strukturu

```
├── kalkulyator.html   → HTML, CSS və JavaScript bir faylda
└── README-kalkulyator.md → Bu sənəd
```

Tək fayldır — `kalkulyator.html`-i birbaşa brauzerdə aç, əlavə quraşdırma tələb olunmur.

## Xüsusiyyətlər

- **4 əsas əməliyyat** — toplama (+), çıxma (−), vurma (×), bölmə (÷)
- **LCD-tərzi ekran** — üstdə kiçik ifadə sətri (məs. `12 +`), altda böyük yaşıl-rəngli nəticə, incə scanline (LCD zolaq) effekti ilə
- **Real vaxt rejimi** — rəqəm daxil etdikcə ekran anında yenilənir
- **Clear (C)** düyməsi — bütün hesablamanı sıfırlayır
- **Əlavə funksiyalar**:
  - `⌫` — son rəqəmi silir
  - `%` — cari ədədi faizə çevirir
  - Zəncirvari hesablama dəstəklənir (məs. `5 + 3 + 2 =`)
  - Sıfıra bölmə qorunması — proqram çökmür, ekranda "Sıfıra bölmək olmaz" mesajı göstərilir
- **Klaviatura dəstəyi (bonus)**:

  | Düymə               | Funksiya         |
  | ------------------- | ---------------- |
  | `0`–`9`             | Rəqəm daxil etmə |
  | `+` `-` `*` `/`     | Əməliyyatlar     |
  | `Enter` və ya `=`   | Bərabərdir       |
  | `Backspace`         | Son simvolu sil  |
  | `Esc` və ya `C`/`c` | Təmizlə          |
  | `.` və ya `,`       | Onluq nöqtə      |
  | `%`                 | Faiz             |

- **Dizayn (bonus)** — mexaniki düymə basma effekti (kölgənin batması), amber rəngli əməliyyat düymələri, tünd slate rəngli funksiya düymələri (`C`, `⌫`, `%`), böyük `=` düyməsi

## Necə işləyir (qısa texniki icmal)

`kalkulyator.html` daxilindəki `<script>` bölməsi bütün məntiqi idarə edir:

- **Vəziyyət dəyişənləri**: `firstOperand`, `operator`, `currentInput` — hazırkı hesablamanın vəziyyətini saxlayır
- **`inputDigit()` / `inputDecimal()`** — istifadəçi daxilatını idarə edir və ekranı yeniləyir
- **`chooseOperator()`** — əməliyyat seçiləndə əvvəlki nəticəni yaddaşa alır, zəncirvari hesablamanı dəstəkləyir
- **`evaluate()`** — `=` basılanda və ya növbəti əməliyyat seçiləndə real hesablamanı aparır
- **`showError()`** — sıfıra bölmə kimi hallarda ekranda xəta mesajı göstərir və növbəti daxiletmədə avtomatik sıfırlanır
- **Klaviatura hissəsi** — `keydown` hadisəsini dinləyir və uyğun düymənin funksiyasını çağırır, həm də həmin düyməni vizual olaraq "basılmış" göstərir (`flashKey()`)

## Dizaynı fərdiləşdirmək

Rəng dəyişənləri faylın başındakı CSS `:root` bölməsindədir:

```css
:root {
  --body-teal: #21403a; /* kalkulyatorun gövdə rəngi */
  --key-cream: #f1ead9; /* rəqəm düymələri */
  --key-amber: #d98c3a; /* əməliyyat düymələri (+ − × ÷) */
  --key-slate: #375650; /* funksiya düymələri (C, ⌫, %) */
  --screen: #c9d9ae; /* LCD ekran fonu */
  --digit: #2b3a26; /* ekrandakı rəqəm rəngi */
}


Bu dəyərləri dəyişməklə kalkulyatorun bütün rəng sxemini asanlıqla yeniləyə bilərsən.

## Brauzer dəstəyi

Müasir bütün brauzerlərdə (Chrome, Firefox, Safari, Edge) problemsiz işləyir. Əlavə kitabxana və ya internet bağlantısı tələb olunmur — bütün kod (şriftlər istisna olmaqla) fayl daxilindədir.
```
