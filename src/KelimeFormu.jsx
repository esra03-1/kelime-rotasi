import { useState } from "react";
const bosForm = { ingilizce: "", turkce: "", ornekCumle: "" };
export default function KelimeFormu({ kelimeler, duzenlenen, kaydet, iptal }) {
  const [form, formAyarla] = useState(
    duzenlenen
      ? {
          ingilizce: duzenlenen.ingilizce,
          turkce: duzenlenen.turkce,
          ornekCumle: duzenlenen.ornekCumle,
        }
      : bosForm,
  );
  const [hata, hataAyarla] = useState("");
  function gonder(olay) {
    olay.preventDefault();
    const temiz = Object.fromEntries(
      Object.entries(form).map(([alan, deger]) => [alan, deger.trim()]),
    );
    if (!temiz.ingilizce || !temiz.turkce)
      return hataAyarla("İngilizce kelime ve Türkçe anlam boş bırakılamaz.");
    if (
      kelimeler.some(
        (k) =>
          k.id !== duzenlenen?.id &&
          k.ingilizce.toLowerCase() === temiz.ingilizce.toLowerCase(),
      )
    )
      return hataAyarla("Bu İngilizce kelime zaten defterinde var.");
    kaydet({
      ...temiz,
      id: duzenlenen?.id ?? crypto.randomUUID(),
      durum: duzenlenen?.durum ?? "Yeni",
    });
    formAyarla(bosForm);
    hataAyarla("");
  }
  return (
    <section className="panel form-panel">
      <div className="section-label">BİR KELİMEYLE BAŞLA</div>
      <h2>{duzenlenen ? "Kelimeni düzenle" : "Defterine ekle"}</h2>
      <p className="muted">Bugünün yeni kelimesi, yarının bir parçası.</p>
      <form onSubmit={gonder} noValidate>
        {[
          ["ingilizce", "İngilizce kelime", "Örn. discover"],
          ["turkce", "Türkçe anlam", "Örn. keşfetmek"],
          ["ornekCumle", "Örnek cümle", "I discover something new every day."],
        ].map(([alan, etiket, ipucu]) => (
          <label key={alan} htmlFor={alan}>
            {etiket}{" "}
            {alan === "ornekCumle" ? (
              <span className="optional">isteğe bağlı</span>
            ) : (
              <span aria-hidden="true">*</span>
            )}
            {alan === "ornekCumle" ? (
              <textarea
                id={alan}
                value={form[alan]}
                maxLength={500}
                placeholder={ipucu}
                onChange={(e) =>
                  formAyarla({ ...form, [alan]: e.target.value })
                }
              />
            ) : (
              <input
                id={alan}
                value={form[alan]}
                required
                autoFocus={!!duzenlenen && alan === "ingilizce"}
                maxLength={120}
                placeholder={ipucu}
                onChange={(e) =>
                  formAyarla({ ...form, [alan]: e.target.value })
                }
              />
            )}
          </label>
        ))}
        {hata && (
          <p className="error" role="alert">
            {hata}
          </p>
        )}
        <button className="primary full" type="submit">
          {duzenlenen ? "Değişiklikleri kaydet" : "+ Kelime ekle"}
        </button>
        {duzenlenen && (
          <button className="quiet full" type="button" onClick={iptal}>
            Vazgeç
          </button>
        )}
      </form>
      <p className="privacy">◈ Kelimelerin yalnızca bu tarayıcıda saklanır.</p>
    </section>
  );
}
