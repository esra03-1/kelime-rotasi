import { test } from "node:test";
import assert from "node:assert/strict";
import { ANAHTAR, kayitlariOku, kayitlariYaz } from "../src/depo.js";

const kelime = {
  id: "1",
  ingilizce: "learn",
  turkce: "öğrenmek",
  ornekCumle: "",
  durum: "Bildim",
};
test("Kayıt yoksa boş başlar", () => {
  assert.deepEqual(kayitlariOku({ getItem: () => null }), {
    kelimeler: [],
    hata: "",
  });
});
test("Kelime ve tekrar durumu yazılıp geri okunur", () => {
  const bellek = new Map();
  const depo = {
    getItem: (k) => bellek.get(k),
    setItem: (k, v) => bellek.set(k, v),
  };
  assert.equal(kayitlariYaz([kelime], depo), "");
  assert.ok(bellek.has(ANAHTAR));
  assert.deepEqual(kayitlariOku(depo).kelimeler, [kelime]);
});
test("Bozuk JSON ve geçersiz veri beyaz ekran yerine uyarı üretir", () => {
  for (const veri of [
    "{bozuk",
    "null",
    "{}",
    "[null]",
    JSON.stringify([{ ...kelime, durum: "yanlış" }]),
    JSON.stringify([kelime, kelime]),
  ]) {
    const sonuc = kayitlariOku({ getItem: () => veri });
    assert.deepEqual(sonuc.kelimeler, []);
    assert.match(sonuc.hata, /okunamadı/);
  }
});
test("Okuma engeli yakalanır ve eski kayıt üzerine yazılmaz", () => {
  let yazildi = false;
  const sonuc = kayitlariOku({
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      yazildi = true;
    },
  });
  assert.match(sonuc.hata, /okunamadı/);
  assert.equal(yazildi, false);
});
test("Depolama kotası dolduğunda kalıcı kayıt başarısı bildirilmez", () => {
  assert.match(
    kayitlariYaz([kelime], {
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    }),
    /kalıcı olarak kaydedilemedi/,
  );
});
