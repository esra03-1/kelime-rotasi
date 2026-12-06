import { useState } from "react";
export default function MiniTest({ kelimeler, durumKaydet, deftereDon }) {
  // Tur listesi sabittir; cevaplar ayrıca asıl kelime kaydına yazılır.
  const [tur, turAyarla] = useState(() => [...kelimeler]);
  const [cevaplar, cevapAyarla] = useState([]);
  const [acik, acikAyarla] = useState(false);
  if (!tur.length)
    return (
      <section className="panel empty">
        <span className="empty-icon">↗</span>
        <h2>İlk kelimenle yola çık</h2>
        <p>Mini teste başlamak için defterine bir kelime ekle.</p>
        <button className="primary" onClick={deftereDon}>
          Kelime Defteri’ne dön
        </button>
      </section>
    );
  const kelime = tur[cevaplar.length];
  function cevapla(durum) {
    durumKaydet(kelime.id, durum);
    cevapAyarla([...cevaplar, durum]);
    acikAyarla(false);
  }
  return (
    <section className="panel test-panel">
      {kelime ? (
        <>
          <div className="section-label">HATIRLAMAK İÇİN BİR MOLA</div>
          <p className="muted">
            Kelime {cevaplar.length + 1} / {tur.length}
          </p>
          <progress
            aria-label="Test ilerlemesi"
            value={cevaplar.length}
            max={tur.length}
          />
          <h2 className="test-word" lang="en">
            {kelime.ingilizce}
          </h2>
          {acik ? (
            <>
              <p className="translation">{kelime.turkce}</p>
              {kelime.ornekCumle && (
                <p className="example" lang="en">
                  {kelime.ornekCumle}
                </p>
              )}
              <div className="test-actions">
                <button
                  className="secondary"
                  onClick={() => cevapla("Tekrar et")}
                >
                  ↻ Tekrar et
                </button>
                <button className="primary" onClick={() => cevapla("Bildim")}>
                  ✓ Bildim
                </button>
              </div>
            </>
          ) : (
            <button className="primary" onClick={() => acikAyarla(true)}>
              Anlamı Göster
            </button>
          )}
        </>
      ) : (
        <>
          <div className="empty-icon">✓</div>
          <h2>Bir tur daha ilerledin!</h2>
          <p>{tur.length} kelimeyi tekrar ettin.</p>
          <div className="results">
            <span>
              <strong>{cevaplar.filter((c) => c === "Bildim").length}</strong>{" "}
              Bildim
            </span>
            <span>
              <strong>
                {cevaplar.filter((c) => c === "Tekrar et").length}
              </strong>{" "}
              Tekrar et
            </span>
          </div>
          <button
            className="primary"
            onClick={() => {
              turAyarla([...kelimeler]);
              cevapAyarla([]);
              acikAyarla(false);
            }}
          >
            Yeniden başlat
          </button>
        </>
      )}
    </section>
  );
}
