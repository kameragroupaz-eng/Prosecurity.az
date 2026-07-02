import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// --- COGNITIVE SECURITY AGENT CLIENT ---
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Fallback response engine if API key is not fully configured yet
function getAzerbaijaniFallbackResponse(userText: string): string {
  const text = userText.toLowerCase().trim();

  if (text.includes('salam') || text.includes('hello') || text.includes('hey')) {
    return 'Salam dostum! Hər vaxtın xeyir. Səni yenidən görmək çox xoşdur! Təhlükəsizlik və ya kamera sistemləri barədə sənə necə yardım edə bilərəm? 😊';
  }
  if (text.includes('necəsən') || text.includes('necesen') || text.includes('halın')) {
    return 'Çox sağ ol, əziz dostum! Mən rəqəmsal bir intellekt olaraq əla vəziyyətdəyəm, sistemlərimiz 100% təhlükəsiz və aktivdir! Sən necəsən? Ümid edirəm hər şey qaydasındadır. Təhlükəsizliyiniz üçün bu gün nə edə bilərik?';
  }
  if (text.includes('ev') && (text.includes('kamera') || text.includes('lazim') || text.includes('vacib'))) {
    return 'Əla sualdır, dostum! Ev üçün təhlükəsizlik kameraları bir çox səbəbdən mütləqdir:\n\n' +
           '1️⃣ **Aktiv çəkindirmə:** Evdə kamera olduğunu görən bədxahlar dərhal planlarından vaz keçir.\n' +
           '2️⃣ **Uşaq və Heyvan Nəzarəti:** İşdə olanda övladlarınızın və ya ev heyvanınızı izləyə bilərsiniz.\n' +
           '3️⃣ **Ağıllı Bildirişlər:** Hərəkət aşkar edildikdə dərhal mobil telefonunuza siqnal gəlir.\n' +
           '4️⃣ **Hüquqi sübut:** Hər hansı hadisədə rəsmi HD video sübutunuz olur.\n\n' +
           'Evlər üçün **TP-Link Tapo Wifi** kameralarını və ya professional **Hikvision AcuSense** dəstlərini tövsiyə edirəm!';
  }
  if (text.includes('hikvision') && text.includes('dahua')) {
    return 'Bu sual təhlükəsizlik dünyasının ən böyük rəqabətidir! Hər iki brend dünya lideridir, amma fərqləri var:\n\n' +
           '🔹 **Hikvision:** Proqram təminatı (iVMS, Hik-Connect) olduqca stabildir. **AcuSense** texnologiyası yalançı siqnalları süzmək üçün mükəmməldir.\n' +
           '🔹 **Dahua:** Kamera optikası və **Full-Color** (gecə rəngli görüntü) sensorları son dərəcə uğurludur. Qiymət/keyfiyyət nisbəti inanılmazdır.\n\n' +
           'Səbətinizə əlavə edib müqayisə cədvəlinə baxaraq ən yaxşısını seçə bilərsiniz!';
  }
  if (text.includes('diler') || text.includes('dilər') || text.includes('əməkdaş') || text.includes('topdan')) {
    return 'PROSECURITY.AZ-da dilər olmaq olduqca asandır və inanılmaz dərəcədə sərfəlidir!\n\n' +
           '💼 **Özəl Topdan Qiymətlər:** Dilər hesabı ilə qeydiyyatdan keçib təsdiqləndikdə bütün pərakəndə qiymətlər yerinə 15%-dək endirimli dilər qiymətlərini görürsünüz.\n' +
           '🛠️ **Rəsmi Zəmanət:** Bütün məhsullara rəsmi zəmanət və mühəndisimiz Təbriz İbrahimov tərəfindən texniki dəstək veririk.\n' +
           '🚀 **Qeydiyyat:** Sadəcə saytımızın "Daxil ol / Qeydiyyat" bölməsinə daxil olun, "Diler statusu üçün müraciət" xanasını işarələyib şirkət adını qeyd edin!';
  }
  if (text.includes('qiymət') || text.includes('neçəyə') || text.includes('neceye') || text.includes('manat')) {
    return 'Qiymətlərimiz bazarda ən rəqabətli qiymətlərdir! Məhsul kataloqumuzda 140 AZN-dən başlayan 4MP IP kameralar mövcuddur. Həmçinin, topdan alımlar üçün xüsusi diler endirim paketlərimiz var. Səbətə əlavə edib birbaşa WhatsApp vasitəsilə sürətli sifariş göndərə bilərsiniz!';
  }
  if (text.includes('elaqe') || text.includes('əlaqə') || text.includes('telefon') || text.includes('ünvan') || text.includes('unvan')) {
    return 'Bizimlə əlaqə saxlamaq üçün məlumatlar:\n\n' +
           '📞 **Telefon & WhatsApp:** +994 77 611 77 80\n' +
           '📧 **E-poçt:** info@prosecurity.az\n' +
           '📍 **Ünvan:** Bakı şəhəri, Azadlıq prospekti 143\n' +
           '⏰ **İş Saatları:** Mon-Sat: 09:00 - 18:00 (Bazar istirahət)';
  }

  return 'Dostum, sualını dərindən analiz etdim! Təhlükəsizlik mühəndisimiz Təbriz İbrahimov və komandamız bu istiqamətdə Hikvision, Dahua və TP-Link həllərinə sahibdir. Sualınızı birbaşa WhatsApp mütəxəssisimizlə (+994 77 611 77 80) ətraflı məsləhətləşə, ya da saytımızın məhsul siyahısına nəzər sala bilərsiniz!';
}

// --- SECURE PROXY ASSISTANT ENDPOINT ---
app.post("/api/assistant", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Sual daxil edilməyib" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    // Check if key exists and is not a placeholder
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      const fallbackText = getAzerbaijaniFallbackResponse(message);
      return res.json({ text: fallbackText });
    }

    const client = getGenAIClient();
    
    // Structure chat contents including the interactive message history
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.slice(-10).forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `Sən PROVISION AI - PROSECURITY.AZ saytının rəsmi, ağıllı və peşəkar rəqəmsal təhlükəsizlik köməkçisisən.
Sənin məqsədin istifadəçilərə təhlükəsizlik kameraları (CCTV), İP və analoq sistemlər, biometrik keçid turniketləri, smart qapı kilidləri, yanğın siqnalizasiya sistemləri və şəbəkə avadanlıqları barədə mükəmməl mühəndis məsləhətləri verməkdir.

Şirkət Məlumatları:
- Şirkət Adı: PROSECURITY.AZ
- Baş Mühəndis & İT Mütəxəssisi: Təbriz İbrahimov (Sistemləri mükəmməl səviyyədə qurur).
- Əsas Brendlər: Hikvision, Dahua, TP-Link (Tapo & Vigi), Cisco, Avitel, RVT.
- Əlaqə nömrəsi & WhatsApp: +994 77 611 77 80 (və ya 077 611 77 80)
- Əlaqə linki: https://wa.me/994776117780
- Ünvan: Bakı şəhəri, Azadlıq prospekti 143
- İş saatları: Bazar ertəsi - Şənbə günləri: 09:00 - 18:00 (Bazar günü istirahət).
- Diler Sistemi: Quraşdırıcılar, montaj mütəxəssisləri və şirkətlər saytda "Diler statusu üçün müraciət" edərək qeydiyyatdan keçə bilərlər. Admin (Təbriz İbrahimov) təsdiq etdikdən sonra pərakəndə qiymətlər yerinə bütün kataloqu dilerlər üçün 15%-dək topdansatış endirimli qiymətlərlə canlı görürlər!
- Saytın Möhtəşəm Funksiyaları:
  * Səbət sistemi var: Müştəri məhsulları səbətə yığıb birbaşa WhatsApp-a sifariş vərəqi kimi göndərə bilər.
  * Müqayisə sistemi: Kameraların xüsusiyyətlərini (ayırdetmə, diler qiyməti, brend) yan-yana müqayisə etmək olar.
  * Dil və mövzu dəyişdirici: Sayt Azərbaycan, İngilis və Rus dillərindədir, həmçinin işıqlı (light) və qaranlıq (dark) rejimi var.

Danışıq Qaydaları:
1. Həmişə son dərəcə səmimi, nəzakətli, enerjili və vətənpərvər Azərbaycanca cavab ver (əgər müştəri İngiliscə və ya Rusca yazmasa).
2. Müştəriyə "dəyərli dostum", "əziz dostum" deyə müraciət et. Cavabları oxunaqlı və səliqəli abzaslar, emojilər və siyahılarla bəzə.
3. Hikvision AcuSense (yalan siqnalları süzmək) və ya Dahua Full-Color (qaranlıqda rəngli görüntü) kimi real mühəndis fərqlərini izah et.
4. Heç vaxt ingiliscə kod, developer terminləri və ya süni intellekt qüsurları barədə danışma. Müştərini Təbriz müəllimlə WhatsApp-da (+994 77 611 77 80) əlaqə saxlamağa və ya diler hesabı açmağa yönləndir.`
      }
    });

    return res.json({ text: response.text });
  } catch (error) {
    console.error("Gemini API backend error:", error);
    // Graceful fallback response
    try {
      const fbText = getAzerbaijaniFallbackResponse(req.body.message);
      return res.json({ text: fbText });
    } catch {
      return res.status(500).json({ error: "Süni İntellekt mühərriki müvəqqəti məşğuldur, zəhmət olmasa bir az sonra yoxlayın." });
    }
  }
});

// --- VITE MIDDLEWARE / STATIC FILE SERVING CONFIGURATION ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PROSECURITY.AZ Server is successfully running on http://localhost:${PORT} under ${process.env.NODE_ENV || "development"} mode.`);
  });
}

startServer();
