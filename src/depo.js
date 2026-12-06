export const ANAHTAR = "kelime-rotasi.kelimeler.v1";
export function kayitlariYaz(kelimeler, depolama) {
  try {
    (depolama ?? localStorage).setItem(ANAHTAR, JSON.stringify(kelimeler));
    return "";
  } catch {
    return "Değişiklikler kalıcı olarak kaydedilemedi. Sayfa kapanırsa kaybolabilir. Tarayıcının depolama iznini ve boş alanını kontrol et.";
  }
}
export function kayitlariOku(depolama) {
  try {
    const veri = JSON.parse(
      (depolama ?? localStorage).getItem(ANAHTAR) ?? "[]",
    );
    if (
      !Array.isArray(veri) ||
      veri.some(
        (k) =>
          !k ||
          typeof k.id !== "string" ||
          !["ingilizce", "turkce", "ornekCumle"].every(
            (a) => typeof k[a] === "string",
          ) ||
          !k.ingilizce.trim() ||
          !k.turkce.trim() ||
          !["Yeni", "Bildim", "Tekrar et"].includes(k.durum),
      ) ||
      new Set(veri.map((k) => k.id)).size !== veri.length
    )
      throw new Error("Geçersiz kayıt");
    return { kelimeler: veri, hata: "" };
  } catch {
    return {
      kelimeler: [],
      hata: "Kayıtlar okunamadı. Önceki veriler korunuyor; yeni değişiklikler bu tarayıcıdaki eski kaydın yerini alır.",
    };
  }
}
