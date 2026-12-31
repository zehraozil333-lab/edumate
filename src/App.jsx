import { useState, useEffect, useMemo } from "react";
import "./App.css";

const MOTIVATIONS = [
  { cat: "Disiplin", author: "EduMate Koç", text: "Bugünkü emeğin yarınki başarının temelidir!" },
  { cat: "Disiplin", author: "EduMate Koç", text: "Motivasyon kıvılcımdır; alışkanlık ise motoru çalıştırır." },
  { cat: "Disiplin", author: "EduMate Koç", text: "Her gün 40 dakika, haftada bir gelen 5 saatlik maratondan güçlüdür." },
  { cat: "Odaklanma", author: "EduMate Koç", text: "Tek bir konuya 25 dakika vermek, bölünmüş 2 saatten iyidir." },
  { cat: "Odaklanma", author: "EduMate Koç", text: "Yanlış yaptığın soru düşmanın değil; en net öğretmenindir." },
  { cat: "Sınav Kaygısı", author: "EduMate Koç", text: "Tek bir deneme kapasiteni değil, o günkü yorgunluğunu ölçer." },
  { cat: "Başlangıç", author: "EduMate Koç", text: "Mükemmel planı beklemek yerine, şu anki planla ilk adımı at." },
  { cat: "Ünlüler", author: "Mustafa Kemal Atatürk", text: "Dinlenmemek üzere yürümeye karar verenler, asla ve asla yorulmazlar." },
  { cat: "Ünlüler", author: "Cahit Arf", text: "Matematikte asıl olan, ezberlemek değil, problemin özünü kavramaktır." },
  { cat: "Ünlüler", author: "Aziz Sancar", text: "Ben zekâya değil, çalışmaya inanırım." },
  { cat: "Ünlüler", author: "Albert Einstein", text: "Hayat bisiklet sürmek gibidir; dengenizi korumak için hareket etmelisiniz." },
  { cat: "Ünlüler", author: "Marie Curie", text: "Hayatta hiçbir şeyden korkulmamalıdır; yalnızca anlaşılmalıdır." },
  { cat: "Ünlüler", author: "Seneca", text: "Hangi limana yelken açtığını bilmeyen rüzgârdan medet umamaz." },
  { cat: "Ünlüler", author: "Bruce Lee", text: "Günde bir kez korktuğunuz şeyin üzerine gidin." },
  { cat: "Ünlüler", author: "Angela Duckworth", text: "Yetenek önemlidir ama azim ve tutku uzun vadede fark yaratır." },
  { cat: "Ünlüler", author: "Haruki Murakami", text: "Fırtına bittiğinde, ondan çıkan kişi sen olacaksın." },
  { cat: "Ünlüler", author: "Aristoteles", text: "Mükemmellik bir eylem değil, bir alışkanlıktır." },
  { cat: "Ünlüler", author: "Leonardo da Vinci", text: "Öğrenmek, zihni asla tüketmeyen tek şeydir." },
];

const TURKEY_CONTRIBUTORS = [
  { name: "Mustafa Kemal Atatürk", field: "Devlet Adamı & Reformcu", note: "Eğitim, bilim ve çağdaşlaşma kurumlarının temelini attı." },
  { name: "Cahit Arf", field: "Matematik", note: "Arf sabiti ve Arf değişmeziyle dünya matematiğine iz bıraktı." },
  { name: "Aziz Sancar", field: "Biyokimya", note: "DNA onarım mekanizmaları alanındaki çalışmalarıyla Nobel Kimya Ödülü aldı." },
  { name: "Feza Gürsey", field: "Teorik Fizik", note: "Parçacık fiziği ve simetri kuramlarında uluslararası katkılar sundu." },
  { name: "Ali Kuşçu", field: "Astronomi & Matematik", note: "Semerkand ve İstanbul rasathanelerinde bilimsel çalışmaları taşıdı." },
  { name: "Türkan Saylan", field: "Tıp & Eğitim", note: "Halk sağlığı ve kız çocuklarının eğitime erişimi için çalıştı." },
];

const CURRICULUM_DATA = [
  {
    group: "Maarif Modeli",
    title: "Türkiye Yüzyılı Maarif Modeli Çerçevesi",
    topics: [
      "Kavramsal & Alan Becerileri (çıkarım, ilişkilendirme, modelleme)",
      "Erdem-Değer-Eylem Çerçevesi & Sosyal-Duygusal Öğrenme",
      "Okuryazarlık Becerileri (bilgi, veri, dijital, bilimsel)",
      "Matematik: Sayılar, fonksiyonlar, geometri, veri ve olasılık",
      "Fen: Hareket, enerji, elektrik, dalgalar, optik, sürdürülebilirlik",
    ],
  },
  {
    group: "Güncel YKS",
    title: "TYT & AYT Temel Başlıklar",
    topics: [
      "TYT Türkçe: Paragraf, sözcük/cümlede anlam, yazım-noktalama, dil bilgisi",
      "TYT Matematik & Geometri: Temel kavramlar, problemler, üçgen-çokgen-çember",
      "AYT Matematik: Polinom, parabol, trigonometri, logaritma, diziler, limit, türev, integral",
      "AYT Fen: Vektörler, Newton/atışlar, denge/elektrik/manyetizma, gazlar/organik, sistemler/genetik",
    ],
  },
  {
    group: "Eski Müfredat / Farklar",
    title: "Eski Müfredat & Dönüşüm Kontrol Listesi",
    topics: [
      "TYT'de eskiden yoğun işlenen bazı ileri konular AYT eksenine kaydı",
      "Eski YGS/LYS dönemindeki bazı ayrıntı başlıklar sadeleştirildi/kaldırıldı",
      "İkinci el kitap kullanırken güncel kazanım listesiyle karşılaştır",
    ],
  },
];

const YOUTUBE_CHANNELS = [
  { ders: "Matematik & Geometri", kanallar: "Eyüp B., Mert Hoca, Bıyıklı Matematik, Kenan Kara" },
  { ders: "Türkçe & Edebiyat", kanallar: "Rüştü Hoca ile Türkçe, Nazlı Hoca'm" },
  { ders: "Fizik", kanallar: "Özcan Aykın Fizik" },
  { ders: "Kimya", kanallar: "Görkem Şahin / Benim Hocam" },
  { ders: "Biyoloji", kanallar: "Dr. Biyoloji, Biosem" },
  { ders: "Coğrafya", kanallar: "Coğrafyanın Kodları" },
];

const RESOURCES_BY_LEVEL = [
  {
    level: "Temel / Basit",
    desc: "Konuyu ilk kez oturtanlar ve net tabanı kuranlar için",
    items: ["Aktif Matematik", "Matematiğin İlacı", "Geometrinin İlacı", "Video ders kitapları"],
  },
  {
    level: "Orta",
    desc: "Soru kalıplarına alışmak ve hızlanmak için",
    items: ["Bilgi Sarmal", "345 (Üç Dört Beş)", "Orijinal (başlangıç/orta)", "Biyotik / Orbital"],
  },
  {
    level: "Zor",
    desc: "İleri seviye seçici sorular ve derece hedefi için",
    items: ["3D", "Apotemi", "Limit", "Barış / Ergi + Çıkmış sorular"],
  },
];

const UNIVERSITIES = [
  { id: 1, name: "ODTÜ", dept: "Bilgisayar Mühendisliği", city: "Ankara", type: "Devlet", track: "SAY", minTyt: 102, minAyt: 70, estScore: 538, features: "İngilizce eğitim, teknokent, araştırma" },
  { id: 2, name: "Boğaziçi Üniversitesi", dept: "Endüstri Mühendisliği", city: "İstanbul", type: "Devlet", track: "SAY", minTyt: 100, minAyt: 68, estScore: 530, features: "Kampüs kültürü, mezun ağı" },
  { id: 3, name: "Hacettepe Üniversitesi", dept: "Tıp Fakültesi", city: "Ankara", type: "Devlet", track: "SAY", minTyt: 101, minAyt: 69, estScore: 536, features: "Hastane altyapısı, klinik çeşitlilik" },
  { id: 4, name: "İTÜ", dept: "Elektrik-Elektronik Müh.", city: "İstanbul", type: "Devlet", track: "SAY", minTyt: 96, minAyt: 62, estScore: 515, features: "Laboratuvar ve kulüp imkanı" },
  { id: 5, name: "Harran Üniversitesi", dept: "Bilgisayar Mühendisliği", city: "Şanlıurfa", type: "Devlet", track: "SAY", minTyt: 66, minAyt: 28, estScore: 375, features: "Bölgesel devlet üniversitesi" },
  { id: 6, name: "Galatasaray Üniversitesi", dept: "Hukuk", city: "İstanbul", type: "Devlet", track: "EA", minTyt: 95, minAyt: 56, estScore: 508, features: "Fransızca akademik yapı" },
  { id: 7, name: "Ankara Üniversitesi", dept: "Psikoloji", city: "Ankara", type: "Devlet", track: "EA", minTyt: 82, minAyt: 42, estScore: 446, features: "Köklü sosyal bilimler" },
  { id: 8, name: "Gazi Üniversitesi", dept: "Özel Eğitim Öğretmenliği", city: "Ankara", type: "Devlet", track: "SÖZ", minTyt: 74, minAyt: 44, estScore: 418, features: "Eğitim fakültesi geleneği" },
  { id: 9, name: "Bilkent Üniversitesi", dept: "Bilgisayar Müh. (Burslu)", city: "Ankara", type: "Vakıf", track: "SAY", minTyt: 101, minAyt: 69, estScore: 535, features: "Tam burs, yurt imkanı" },
  { id: 10, name: "Anadolu Üniversitesi", dept: "İktisat", city: "Eskişehir", type: "Devlet", track: "TYT", minTyt: 42, minAyt: 0, estScore: 265, features: "Esnek uzaktan erişim" },
];

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState("Ana Panel");
  const [darkMode, setDarkMode] = useState(() => loadSaved("edumate_dark", false));

  // Görevler
  const [tasks, setTasks] = useState(() =>
    loadSaved("edumate_tasks", [
      { id: 1, name: "Matematik - 20 soru çöz", done: false },
      { id: 2, name: "İngilizce - Kelime tekrarı", done: false },
    ])
  );
  const [newTask, setNewTask] = useState("");

  // Ders Programı
  const [schedule, setSchedule] = useState(() =>
    loadSaved("edumate_schedule", [{ id: 1, day: "Pazartesi", lesson: "Matematik (17:00 - 18:30)" }])
  );
  const [schedDay, setSchedDay] = useState("Pazartesi");
  const [schedLesson, setSchedLesson] = useState("");

  // Sınav & Notlar
  const [exams, setExams] = useState(() => loadSaved("edumate_exams", [{ id: 1, title: "TYT Deneme 1", score: "72.5 net" }]));
  const [examTitle, setExamTitle] = useState("");
  const [examScore, setExamScore] = useState("");
  const [notes, setNotes] = useState(() => loadSaved("edumate_notes", "Bugün öğrendiklerim:\n- "));

  // AI Öğretmen & Koç
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([{ sender: "ai", text: "Merhaba! Ben EduMate Öğretmen. Müfredat, kaynak veya net hedefi sorabilirsin." }]);
  const [subject, setSubject] = useState("Matematik");
  const [duration, setDuration] = useState(45);
  const [planText, setPlanText] = useState("");

  // Motivasyon & Filtreler
  const [quoteCat, setQuoteCat] = useState("Tümü");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [currFilter, setCurrFilter] = useState("Tümü");
  const [currSearch, setCurrSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("Tümü");

  // Üniversite Radar
  const [searchQuery, setSearchQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState("Tümü");
  const [typeFilter, setTypeFilter] = useState("Tümü");
  const [tytNet, setTytNet] = useState(78);
  const [aytNet, setAytNet] = useState(42);
  const [diplomaGrade, setDiplomaGrade] = useState(85);
  const [manualScore, setManualScore] = useState("");
  const [matchMode, setMatchMode] = useState("tahmini");

  useEffect(() => localStorage.setItem("edumate_dark", JSON.stringify(darkMode)), [darkMode]);
  useEffect(() => localStorage.setItem("edumate_tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("edumate_schedule", JSON.stringify(schedule)), [schedule]);
  useEffect(() => localStorage.setItem("edumate_exams", JSON.stringify(exams)), [exams]);
  useEffect(() => localStorage.setItem("edumate_notes", JSON.stringify(notes)), [notes]);

  const completed = tasks.filter((t) => t.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const filteredQuotes = useMemo(
    () => (quoteCat === "Tümü" ? MOTIVATIONS : MOTIVATIONS.filter((q) => q.cat === quoteCat)),
    [quoteCat]
  );
  const currentQuote = filteredQuotes[quoteIndex % filteredQuotes.length] || MOTIVATIONS[0];

  const obpBonus = Math.min(500, Math.max(250, Number(diplomaGrade || 0) * 5)) * 0.12;
  const computedScore = useMemo(() => {
    const manual = Number(manualScore);
    if (manual > 0) return manual;
    const t = Number(tytNet) || 0;
    const a = Number(aytNet) || 0;
    const base = trackFilter === "TYT" ? 150 + t * 2.4 : 130 + t * 1.25 + a * 3.1;
    return Math.min(560, Math.round((base + obpBonus) * 10) / 10);
  }, [manualScore, tytNet, aytNet, trackFilter, obpBonus]);

  const matchingUniversities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UNIVERSITIES.filter((u) => {
      const trackOk = trackFilter === "Tümü" || u.track === trackFilter;
      const typeOk = typeFilter === "Tümü" || u.type === typeFilter;
      const textOk = !q || `${u.name} ${u.dept} ${u.city} ${u.features}`.toLowerCase().includes(q);
      const netOk = u.track === "TYT" ? Number(tytNet) >= u.minTyt - 5 : Number(tytNet) >= u.minTyt - 8 && Number(aytNet) >= u.minAyt - 8;
      const fitOk = matchMode === "tumu" || (netOk && computedScore >= u.estScore - 20);
      return trackOk && typeOk && textOk && fitOk;
    });
  }, [searchQuery, trackFilter, typeFilter, tytNet, aytNet, computedScore, matchMode]);

  const menu = [
    { label: "Ana Panel", icon: "📊" },
    { label: "Üniversite Radar", icon: "🎓" },
    { label: "Ders Programım", icon: "🗓️" },
    { label: "Müfredat & Konular", icon: "📚" },
    { label: "Kanal & Kaynaklar", icon: "🎧" },
    { label: "Yapay Zekâ Öğretmen", icon: "🤖" },
    { label: "Öğrenci Koçum", icon: "🎯" },
    { label: "Sınav Takibim", icon: "📝" },
    { label: "Notlarım", icon: "📒" },
    { label: "Türkiye'ye Değer Katanlar", icon: "🇹🇷" },
  ];

  function nextQuote() {
    if (filteredQuotes.length <= 1) return;
    let next = Math.floor(Math.random() * filteredQuotes.length);
    if (next === quoteIndex % filteredQuotes.length) next = (next + 1) % filteredQuotes.length;
    setQuoteIndex(next);
  }

  function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), name: newTask.trim(), done: false }]);
    setNewTask("");
  }

  function sendMessage(e) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    const reply = q.toLowerCase().includes("maarif")
      ? "Maarif Modeli beceri ve bağlam temelli ilerler; ezber yerine neden-sonuç notları çıkar."
      : "Sorunu aldım! Ücretsiz Gemini API anahtarı bağlandığında konuya özel adım adım çözüm vereceğim.";
    setMessages([...messages, { sender: "user", text: q }, { sender: "ai", text: reply }]);
    setChatInput("");
  }

  function createPlan() {
    const mins = Number(duration);
    if (!mins || mins < 1 || mins > 600) {
      setPlanText("1 ile 600 arasında bir dakika gir.");
      return;
    }
    setPlanText(`${subject}: ${Math.round(mins * 0.15)} dk tekrar, ${Math.round(mins * 0.65)} dk soru, ${Math.round(mins * 0.2)} dk analiz.`);
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <aside className="sidebar fixed-sidebar">
        <div className="brand">
          <div className="tr-flag" aria-label="Türk Bayrağı">
            <span className="crescent" />
            <span className="star">★</span>
          </div>
          <div>
            <h2 className="logo">EduMate</h2>
            <small className="muted-light">Türkiye Öğrenci Koçu</small>
          </div>
        </div>

        <nav className="nav-list">
          {menu.map((m) => (
            <button
              key={m.label}
              className={activePage === m.label ? "menu active" : "menu"}
              onClick={() => setActivePage(m.label)}
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <strong>Tahmini Puan</strong>
          <div className="big-score">{computedScore}</div>
          <small>İlerleme: %{progress}</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar glass">
          <div>
            <h1>{activePage}</h1>
            <p>{completed}/{tasks.length} görev tamamlandı</p>
          </div>
          <button onClick={() => setDarkMode((p) => !p)}>
            {darkMode ? "☀️ Gündüz" : "🌙 Gece"}
          </button>
        </header>

        {activePage === "Ana Panel" && (
          <>
            <section className="hero-glass">
              <div>
                <span className="badge">{currentQuote.cat} • {currentQuote.author}</span>
                <h2>“{currentQuote.text}”</h2>
              </div>
              <button className="ghost-btn" onClick={nextQuote}>Yeni Söz</button>
            </section>

            <section className="card glass">
              <h2>Günlük Görevler</h2>
              <form className="row" onSubmit={addTask}>
                <input className="grow" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Yeni görev ekle..." />
                <button type="submit">Ekle</button>
              </form>
              {tasks.map((t) => (
                <div className="task-row" key={t.id}>
                  <label className="task">
                    <input type="checkbox" checked={t.done} onChange={() => setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
                    <span className={t.done ? "done" : ""}>{t.name}</span>
                  </label>
                  <button className="btn-delete" onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>Sil</button>
                </div>
              ))}
            </section>

            <section className="card glass">
              <div className="row">
                <h2>Motivasyon Koçu</h2>
                {["Tümü", "Ünlüler", "Disiplin", "Odaklanma", "Sınav Kaygısı", "Başlangıç"].map((c) => (
                  <button key={c} className={quoteCat === c ? "chip active" : "chip"} onClick={() => { setQuoteCat(c); setQuoteIndex(0); }}>{c}</button>
                ))}
              </div>
              <p className="quote-big">“{currentQuote.text}” — <strong>{currentQuote.author}</strong></p>
              <button onClick={nextQuote}>Söz Değiştir ({filteredQuotes.length})</button>
            </section>
          </>
        )}

        {activePage === "Üniversite Radar" && (
          <>
            <section className="card glass">
              <h2>Net / Puan ile Üniversite Arama Motoru</h2>
              <div className="grid-4">
                <label className="field"><span>TYT Net</span><input type="number" value={tytNet} onChange={(e) => setTytNet(e.target.value)} /></label>
                <label className="field"><span>AYT Net</span><input type="number" value={aytNet} onChange={(e) => setAytNet(e.target.value)} /></label>
                <label className="field"><span>Diploma (OBP)</span><input type="number" value={diplomaGrade} onChange={(e) => setDiplomaGrade(e.target.value)} /></label>
                <label className="field"><span>Puan (Opsiyonel)</span><input type="number" value={manualScore} onChange={(e) => setManualScore(e.target.value)} placeholder="Örn: 465" /></label>
              </div>
              <div className="row">
                <input className="grow" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Üniversite, bölüm veya şehir ara..." />
                <select value={trackFilter} onChange={(e) => setTrackFilter(e.target.value)}>
                  <option value="Tümü">Tüm Türler</option><option value="SAY">SAY</option><option value="EA">EA</option><option value="SÖZ">SÖZ</option><option value="TYT">TYT</option>
                </select>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                  <option value="Tümü">Devlet + Vakıf</option><option value="Devlet">Devlet</option><option value="Vakıf">Vakıf</option>
                </select>
                <button className={matchMode === "tahmini" ? "chip active" : "chip"} onClick={() => setMatchMode((m) => (m === "tahmini" ? "tumu" : "tahmini"))}>
                  {matchMode === "tahmini" ? "Tahmini Uyanlar" : "Tüm Liste"}
                </button>
              </div>
              <div className="summary-strip">
                <span>Puan: <strong>{computedScore}</strong></span>
                <span>Eşleşen: <strong>{matchingUniversities.length}</strong></span>
              </div>
            </section>
            <section className="uni-grid">
              {matchingUniversities.map((u) => (
                <article className="uni-card glass" key={u.id}>
                  <span className="pill">{u.track} • {u.type}</span>
                  <h3>{u.name}</h3>
                  <p>{u.dept} — <strong>{u.city}</strong></p>
                  <small>{u.features}</small>
                  <small>Tahmini ~{u.estScore} | TYT {u.minTyt} / AYT {u.minAyt}</small>
                </article>
              ))}
            </section>
          </>
        )}

        {activePage === "Müfredat & Konular" && (
          <>
            <section className="card glass">
              <div className="row">
                <input className="grow" value={currSearch} onChange={(e) => setCurrSearch(e.target.value)} placeholder="Konu ara..." />
                {["Tümü", "Maarif Modeli", "Güncel YKS", "Eski Müfredat / Farklar"].map((g) => (
                  <button key={g} className={currFilter === g ? "chip active" : "chip"} onClick={() => setCurrFilter(g)}>{g}</button>
                ))}
              </div>
            </section>
            {CURRICULUM_DATA.filter((b) => (currFilter === "Tümü" || b.group === currFilter) && (!currSearch.trim() || JSON.stringify(b).toLowerCase().includes(currSearch.toLowerCase()))).map((b) => (
              <section className="card glass" key={b.title}>
                <span className="pill">{b.group}</span>
                <h2>{b.title}</h2>
                <ul>{b.topics.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            ))}
          </>
        )}

        {activePage === "Kanal & Kaynaklar" && (
          <>
            <section className="card glass">
              <h2>YouTube Kanalları</h2>
              {YOUTUBE_CHANNELS.map((c) => (
                <div className="task-row" key={c.ders}><strong>{c.ders}</strong><span>{c.kanallar}</span></div>
              ))}
            </section>
            <section className="card glass">
              <div className="row">
                <h2>Kaynaklar</h2>
                {["Tümü", "Temel / Basit", "Orta", "Zor"].map((l) => (
                  <button key={l} className={levelFilter === l ? "chip active" : "chip"} onClick={() => setLevelFilter(l)}>{l}</button>
                ))}
              </div>
              {RESOURCES_BY_LEVEL.filter((r) => levelFilter === "Tümü" || r.level === levelFilter).map((r) => (
                <div className="sub-card" key={r.level}>
                  <h3>{r.level}</h3><p>{r.desc}</p>
                  <ul>{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </section>
          </>
        )}

        {activePage === "Ders Programım" && (
          <section className="card glass">
            <h2>Haftalık Ders Programı</h2>
            <form className="row" onSubmit={(e) => { e.preventDefault(); if (!schedLesson.trim()) return; setSchedule([...schedule, { id: Date.now(), day: schedDay, lesson: schedLesson.trim() }]); setSchedLesson(""); }}>
              <select value={schedDay} onChange={(e) => setSchedDay(e.target.value)}>{["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"].map((d) => <option key={d}>{d}</option>)}</select>
              <input className="grow" value={schedLesson} onChange={(e) => setSchedLesson(e.target.value)} placeholder="Örn: Kimya (19:00 - 20:00)" />
              <button type="submit">Ekle</button>
            </form>
            {schedule.map((s) => (
              <div className="task-row" key={s.id}><span><strong>{s.day}:</strong> {s.lesson}</span><button className="btn-delete" onClick={() => setSchedule(schedule.filter((x) => x.id !== s.id))}>Sil</button></div>
            ))}
          </section>
        )}

        {activePage === "Yapay Zekâ Öğretmen" && (
          <section className="card glass">
            <h2>Yapay Zekâ Öğretmen</h2>
            <div className="chat-box">{messages.map((m, i) => <div key={i} className={`msg ${m.sender}`}>{m.text}</div>)}</div>
            <form className="row" onSubmit={sendMessage}><input className="grow" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Soru yaz..." /><button type="submit">Gönder</button></form>
          </section>
        )}

        {activePage === "Öğrenci Koçum" && (
          <section className="card glass">
            <h2>Öğrenci Koçum</h2>
            <div className="row">
              <select value={subject} onChange={(e) => setSubject(e.target.value)}>{["Matematik","Fizik","Kimya","Biyoloji","Türkçe","İngilizce"].map((s) => <option key={s}>{s}</option>)}</select>
              <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} />
              <button onClick={createPlan}>Plan Oluştur</button>
            </div>
            {planText && <p className="plan-box">{planText}</p>}
          </section>
        )}

        {activePage === "Sınav Takibim" && (
          <section className="card glass">
            <h2>Sınav Takibim</h2>
            <form className="row" onSubmit={(e) => { e.preventDefault(); if (!examTitle.trim() || !examScore.trim()) return; setExams([...exams, { id: Date.now(), title: examTitle.trim(), score: examScore.trim() }]); setExamTitle(""); setExamScore(""); }}>
              <input value={examTitle} onChange={(e) => setExamTitle(e.target.value)} placeholder="Sınav adı" />
              <input value={examScore} onChange={(e) => setExamScore(e.target.value)} placeholder="Sonuç" />
              <button type="submit">Kaydet</button>
            </form>
            {exams.map((ex) => <div className="task-row" key={ex.id}><span><strong>{ex.title}:</strong> {ex.score}</span><button className="btn-delete" onClick={() => setExams(exams.filter((x) => x.id !== ex.id))}>Sil</button></div>)}
          </section>
        )}

        {activePage === "Notlarım" && (
          <section className="card glass">
            <h2>Notlarım</h2>
            <textarea className="notes-area" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </section>
        )}

        {activePage === "Türkiye'ye Değer Katanlar" && (
          <section className="uni-grid">
            {TURKEY_CONTRIBUTORS.map((p) => (
              <article className="uni-card glass" key={p.name}>
                <span className="pill">{p.field}</span>
                <h3>{p.name}</h3>
                <p>{p.note}</p>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}