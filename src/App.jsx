import { useEffect, useRef, useState } from "react";
import { kayitlariOku, kayitlariYaz } from "./depo.js";
import KelimeFormu from "./KelimeFormu.jsx";
import MiniTest from "./MiniTest.jsx";
import "./App.css";

export default function App() {
  const [baslangic] = useState(kayitlariOku);
  const [kelimeler, kelimeAyarla] = useState(baslangic.kelimeler);
  const [uyari, uyariAyarla] = useState(baslangic.hata);
  const [mesaj, mesajAyarla] = useState("");
  const [bolum, bolumAyarla] = useState("defter");
  const [duzenlenen, duzenle] = useState(null);
  const [silinecek, silinecekAyarla] = useState(null);
  const [arama, aramaAyarla] = useState("");
  const silmeKutusu = useRef(null);
  // Yerel dialog, klavye odağını onay kutusunda tutar ve Escape ile kapanır.
  useEffect(() => {
    if (silinecek && !silmeKutusu.current.open) silmeKutusu.current.showModal();
  }, [silinecek]);
  function sakla(yeniListe) {
    kelimeAyarla(yeniListe);
    // Yazma hatası uygulamayı durdurmaz; kalıcılık konusunda kullanıcı uyarılır.
    const hata = kayitlariYaz(yeniListe);
    uyariAyarla(hata);
    mesajAyarla(hata ? "" : "Değişiklikler bu tarayıcıya kaydedildi.");
  }
  const sorgu = arama.trim().normalize("NFC");
  const ingilizceSorgu = sorgu.toLowerCase();
  const turkceSorgu = sorgu.toLocaleLowerCase("tr");
  const gorunen = kelimeler.filter(
    (k) =>
      k.ingilizce.normalize("NFC").toLowerCase().includes(ingilizceSorgu) ||
      `${k.ingilizce} ${k.turkce}`
        .normalize("NFC")
        .toLocaleLowerCase("tr")
        .includes(turkceSorgu),
  );
  return (
    <>
      <header className="header">
        <a className="brand" href="#" onClick={() => bolumAyarla("defter")}>
          <span className="brand-icon">↗</span>kelime
          <span className="brand-light">rotası</span>
          <span className="brand-dot">.</span>
        </a>
        <span className="header-note">Küçük adımlar, yeni dünyalar.</span>
        <span className="level">
          EN <span>Başlangıç seviyesi</span>
        </span>
      </header>
      <main>
        <section className="hero">
          <div>
            <div className="section-label">KENDİ ÖĞRENME YOLCULUĞUN</div>
            <h1>
              Her kelime,
              <br />
              yeni bir <em>başlangıç.</em>
            </h1>
            <p>
              Kelimelerini biriktir, kendi hızında tekrar et.
              <br />
              İngilizceye giden rotanı adım adım çiz.
            </p>
          </div>
          <div className="route-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="art-star">✳</span>
            <span className="art-note note-one">
              hello <small>merhaba</small>
            </span>
            <span className="art-note note-two">a little every day ↗</span>
            <span className="route-caption">ÖĞREN · HATIRLA · İLERLE</span>
          </div>
        </section>
        <section className="stats" aria-label="Öğrenme istatistikleri">
          {[
            ["▤", kelimeler.length, "Toplam kelime"],
            [
              "✓",
              kelimeler.filter((k) => k.durum === "Bildim").length,
              "Bildiklerim",
            ],
            [
              "↻",
              kelimeler.filter((k) => k.durum === "Tekrar et").length,
              "Tekrar edeceklerim",
            ],
          ].map(([simge, sayi, ad]) => (
            <div key={ad}>
              <span className="stat-icon">{simge}</span>
              <strong>{sayi}</strong>
              <span>{ad}</span>
            </div>
          ))}
          <p>
            Her tekrar, bir adım ileri.<span>Rotana devam et ↗</span>
          </p>
        </section>
        <nav className="tabs" aria-label="Uygulama bölümleri">
          <button
            aria-current={bolum === "defter" ? "page" : undefined}
            className={bolum === "defter" ? "active" : ""}
            onClick={() => bolumAyarla("defter")}
          >
            ▤ Kelime Defteri
          </button>
          <button
            aria-current={bolum === "test" ? "page" : undefined}
            className={bolum === "test" ? "active" : ""}
            onClick={() => bolumAyarla("test")}
          >
            ✧ Mini Test
          </button>
        </nav>
        {uyari && (
          <p className="error notice" role="alert">
            {uyari}
          </p>
        )}
        <p className="save-status" role="status">
          {mesaj}
        </p>
        {bolum === "defter" ? (
          <div className="notebook">
            <KelimeFormu
              key={duzenlenen?.id ?? "yeni"}
              kelimeler={kelimeler}
              duzenlenen={duzenlenen}
              kaydet={(k) => {
                const kayit = {
                  ...k,
                  id: duzenlenen?.id ?? k.id,
                  durum: duzenlenen?.durum ?? "Yeni",
                };
                sakla(
                  duzenlenen
                    ? kelimeler.map((eski) =>
                        eski.id === kayit.id ? kayit : eski,
                      )
                    : [...kelimeler, kayit],
                );
                duzenle(null);
              }}
              iptal={() => duzenle(null)}
            />
            <section className="collection">
              <div className="collection-heading">
                <h2>
                  Kelimelerim <span className="count">{kelimeler.length}</span>
                </h2>
                <p className="muted">
                  Kendi küçük sözlüğün, her gün biraz daha zengin.
                </p>
              </div>
              {kelimeler.length > 0 && (
                <label className="search">
                  <span className="sr-only">Kelime ara</span>
                  <input
                    placeholder="Kelimelerinde ara…"
                    value={arama}
                    onChange={(e) => aramaAyarla(e.target.value)}
                  />
                </label>
              )}
              {!kelimeler.length ? (
                <div className="panel empty">
                  <span className="empty-icon">▤</span>
                  <h3>Rotanın ilk kelimesi seni bekliyor</h3>
                  <p>
                    İngilizce bir kelime ve Türkçe anlamını
                    <br />
                    forma yaz, kendi defterini oluşturmaya başla.
                  </p>
                </div>
              ) : !gorunen.length ? (
                <p className="panel empty">Aramana uygun kelime bulunamadı.</p>
              ) : (
                <ul className="word-list">
                  {gorunen.map((k, sira) => (
                    <li className="panel word-card" key={k.id}>
                      <span className="word-number">
                        {String(sira + 1).padStart(2, "0")}
                      </span>
                      <div className="word-content">
                        <div className="word-top">
                          <h3 lang="en">{k.ingilizce}</h3>
                          <span
                            className={`badge ${k.durum === "Bildim" ? "known" : k.durum === "Tekrar et" ? "repeat" : ""}`}
                          >
                            {k.durum}
                          </span>
                        </div>
                        <p className="meaning">{k.turkce}</p>
                        {k.ornekCumle && (
                          <p className="example" lang="en">
                            {k.ornekCumle}
                          </p>
                        )}
                        <div className="word-actions">
                          <button
                            aria-label={`${k.ingilizce} kelimesini düzenle`}
                            onClick={() => {
                              duzenle(k);
                              document.getElementById("ingilizce")?.focus();
                            }}
                          >
                            Düzenle
                          </button>
                          <button
                            aria-label={`${k.ingilizce} kelimesini sil`}
                            onClick={() => silinecekAyarla(k)}
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ) : (
          <MiniTest
            kelimeler={kelimeler}
            durumKaydet={(id, durum) =>
              sakla(kelimeler.map((k) => (k.id === id ? { ...k, durum } : k)))
            }
            deftereDon={() => bolumAyarla("defter")}
          />
        )}
        {silinecek && (
          <dialog
            ref={silmeKutusu}
            onCancel={() => silinecekAyarla(null)}
            className="panel modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="sil-baslik"
          >
            <h2 id="sil-baslik">Kelime silinsin mi?</h2>
            <p>“{silinecek.ingilizce}” defterinden kaldırılacak.</p>
            <div className="test-actions">
              <button
                autoFocus
                className="secondary"
                onClick={() => silinecekAyarla(null)}
              >
                Vazgeç
              </button>
              <button
                className="danger"
                onClick={() => {
                  sakla(kelimeler.filter((k) => k.id !== silinecek.id));
                  if (duzenlenen?.id === silinecek.id) duzenle(null);
                  silinecekAyarla(null);
                }}
              >
                Evet, sil
              </button>
            </div>
          </dialog>
        )}
      </main>
      <footer>
        <span>kelime rotası.</span>
        <p>Her gün bir kelime, kendine bir yatırım.</p>
        <span>Öğrenmenin tadını çıkar ↗</span>
      </footer>
    </>
  );
}
