(function () {
  'use strict';

  const STYLE_ID = 'lb-cashier-styles';
  const SIM_STORAGE_KEY = 'lb_cashier_sim_best_v1';
  const ASSET_BASE = '../assets/lemon-bread/images/';

  const PRODUCT_CATEGORIES = ['Semua', 'Bakery', 'Minuman', 'Kopi'];

  const SPECIAL_NOTES = [
    'Less Sugar',
    'Less Ice',
    'Extra Lemon',
    'Potong Jadi 2',
    'Pisah Kantong',
  ];

  const SERVICE_TYPES = [
    { id: 'dine-in', label: 'Dine-In' },
    { id: 'take-away', label: 'Take-Away' },
  ];

  const PAYMENT_METHODS = [
    { id: 'qris', label: 'QRIS' },
    { id: 'cash', label: 'Tunai' },
    { id: 'ewallet', label: 'E-Wallet' },
    { id: 'debit', label: 'Kartu Debit' },
  ];

  // Harga simulasi terpisah dari database CRM asli (mengacu pada katalog menu Lemon Bread)
  const SIM_PRODUCTS = [
    {
      id: 'tiramisu-tart',
      name: 'Tiramisu Tart',
      category: 'Bakery',
      price: 38000,
      image: null,
      isSimulatedPrice: true,
      shortDesc: 'Tart renyah dengan krim mascarpone lembut.',
    },
    {
      id: 'quick-bread-original',
      name: 'Quick Bread Original',
      category: 'Bakery',
      price: 29000,
      image: null,
      isSimulatedPrice: true,
      shortDesc: 'Roti panggang hangat, lembut, dan praktis.',
    },
    {
      id: 'lemon-tea',
      name: 'Lemon Tea',
      category: 'Minuman',
      price: 22000,
      image: ASSET_BASE + 'produk-3.png',
      isSimulatedPrice: true,
      shortDesc: 'Teh dingin segar dengan perasan lemon asli.',
    },
    {
      id: 'lemon-sunrise',
      name: 'Lemon Sunrise',
      category: 'Minuman',
      price: 28000,
      image: ASSET_BASE + 'produk-4.png',
      isSimulatedPrice: true,
      shortDesc: 'Paduan sitrus segar berlapis warna cerah.',
    },
    {
      id: 'lemon-matcha',
      name: 'Lemon Matcha',
      category: 'Minuman',
      price: 32000,
      image: ASSET_BASE + 'produk-2.png',
      isSimulatedPrice: true,
      shortDesc: 'Matcha lembut berpadu sentuhan lemon segar.',
    },
    {
      id: 'cloud-matcha',
      name: 'Cloud Matcha',
      category: 'Minuman',
      price: 34000,
      image: ASSET_BASE + 'produk-2.png',
      isSimulatedPrice: true,
      shortDesc: 'Minuman matcha creamy dengan foam awan lembut.',
    },
    {
      id: 'brown-sugar-latte',
      name: 'Brown Sugar Latte',
      category: 'Kopi',
      price: 30000,
      image: ASSET_BASE + 'produk-1.png',
      isSimulatedPrice: true,
      shortDesc: 'Espresso susu dingin dengan manis gula aren.',
    },
    {
      id: 'honey-lemon-tea',
      name: 'Honey Lemon Tea',
      category: 'Minuman',
      price: 26000,
      image: ASSET_BASE + 'produk-3.png',
      isSimulatedPrice: true,
      shortDesc: 'Teh lemon dengan manis madu yang menenangkan.',
    },
  ];

  const PRODUCT_MAP = Object.create(null);
  for (let i = 0; i < SIM_PRODUCTS.length; i++) {
    PRODUCT_MAP[SIM_PRODUCTS[i].id] = SIM_PRODUCTS[i];
  }

  const CUSTOMER_SCENARIOS = [
    {
      id: 'rina',
      name: 'Rina',
      archetype: 'Pelanggan Biasa',
      avatar: 'rina',
      initialMood: 'neutral',
      serviceType: 'take-away',
      paymentMethod: 'qris',
      targetSec: 35,
      items: [{ productId: 'lemon-tea', qty: 1 }],
      notes: [],
      greeting:
        'Halo Kak! Aku mau pesan satu Lemon Tea ya. Dibungkus take-away aja, bayarnya pakai QRIS.',
      reactions: {
        perfect: 'Makasih banyak Kak! Cepet dan pas banget pesanan Lemon Tea-nya.',
        good: 'Oke Kak, terima kasih ya sudah dibantu, nanti aku cek lagi sebelum jalan.',
        wrong: 'Waduh Kak, ini kayaknya beda sama yang aku pesan tadi. Mohon lebih teliti ya.',
      },
    },
    {
      id: 'bima',
      name: 'Bima',
      archetype: 'Terburu-buru',
      avatar: 'bima',
      initialMood: 'rushed',
      serviceType: 'take-away',
      paymentMethod: 'ewallet',
      targetSec: 25,
      items: [
        { productId: 'brown-sugar-latte', qty: 1 },
        { productId: 'quick-bread-original', qty: 1 },
      ],
      notes: [],
      greeting:
        'Pagi Kak, maaf buru-buru mau ngejar kereta! Satu Brown Sugar Latte sama satu Quick Bread Original. Take-away ya, bayar E-Wallet.',
      reactions: {
        perfect: 'Wah ngebut dan akurat! Mantap Kak, saya masih keburu masuk stasiun!',
        good: 'Sip Kak, makasih sudah cepat. Agak ada sedikit beda tapi oke lah.',
        wrong: 'Aduh Kak, saya sudah mepet jadwal malah pesanan atau pembayarannya meleset nih.',
      },
    },
    {
      id: 'dina',
      name: 'Dina',
      archetype: 'Bingung Memilih',
      avatar: 'dina',
      initialMood: 'thinking',
      serviceType: 'dine-in',
      paymentMethod: 'qris',
      targetSec: 45,
      items: [],
      notes: [],
      greeting:
        'Hmm, aku lagi pengin cemilan manis yang ringan plus minuman yang seger, tapi masih bingung nih. Menurut Kakak lebih cocok paket yang mana ya? Aku makan di tempat (Dine-In) dan bayar pakai QRIS.',
      recommendationOptions: [
        {
          id: 'dina-opt-a',
          label: 'Lemon Sunrise + Tiramisu Tart',
          summary: 'Paduan sitrus cerah & tart mascarpone lembut',
          items: [
            { productId: 'lemon-sunrise', qty: 1 },
            { productId: 'tiramisu-tart', qty: 1 },
          ],
          bonusPts: 10,
          customerReply:
            'Ooh seru banget kombinasi Lemon Sunrise sama Tiramisu Tart! Oke deh aku ambil itu ya, Dine-In dan bayar QRIS.',
        },
        {
          id: 'dina-opt-b',
          label: 'Honey Lemon Tea + Tiramisu Tart',
          summary: 'Manis madu lemon yang kalem & tart klasik',
          items: [
            { productId: 'honey-lemon-tea', qty: 1 },
            { productId: 'tiramisu-tart', qty: 1 },
          ],
          bonusPts: 10,
          customerReply:
            'Ide bagus! Honey Lemon Tea biar manisnya lembut ditemani Tiramisu Tart. Aku pesan yang itu ya, Dine-In dan bayar QRIS.',
        },
      ],
      reactions: {
        perfect: 'Suka banget sama rekomendasinya! Pas di lidah, makasih ya Kak!',
        good: 'Rekomendasinya oke, cuma tadi ada sedikit detail pesanan yang meleset nih.',
        wrong: 'Yah Kak, tadi padahal sudah aku konfirmasi pilihanku tapi input kasirnya beda.',
      },
    },
    {
      id: 'hendra',
      name: 'Pak Hendra',
      archetype: 'Minta Rekomendasi',
      avatar: 'hendra',
      initialMood: 'thinking',
      serviceType: 'dine-in',
      paymentMethod: 'debit',
      targetSec: 45,
      items: [],
      notes: [],
      greeting:
        'Selamat siang, baru pertama kali mampir ke Lemon Bread. Bisa rekomendasikan pasangan roti atau tart dan minuman terbaik di sini? Saya mau Dine-In dan bayar pakai Kartu Debit.',
      recommendationOptions: [
        {
          id: 'hendra-opt-a',
          label: 'Tiramisu Tart + Lemon Matcha',
          summary: 'Pasangan Signature favorit Lemon Bread',
          isSignature: true,
          items: [
            { productId: 'tiramisu-tart', qty: 1 },
            { productId: 'lemon-matcha', qty: 1 },
          ],
          bonusPts: 15,
          customerReply:
            'Nah ini menarik! Menu signature Tiramisu Tart dengan Lemon Matcha. Saya pesan itu Dine-In, bayar pakai Kartu Debit ya.',
        },
        {
          id: 'hendra-opt-b',
          label: 'Quick Bread Original + Lemon Tea',
          summary: 'Pasangan klasik ringan & segar',
          isSignature: false,
          items: [
            { productId: 'quick-bread-original', qty: 1 },
            { productId: 'lemon-tea', qty: 1 },
          ],
          bonusPts: 5,
          customerReply:
            'Boleh, saya coba paket klasik Quick Bread Original dan Lemon Tea. Dine-In ya, pembayarannya Kartu Debit.',
        },
      ],
      reactions: {
        perfect: 'Luar biasa pelayanannya! Rekomendasinya memuaskan dan pencatatan sangat rapi.',
        good: 'Terima kasih rekomendasinya, meskipun masih ada sedikit kekeliruan saat input.',
        wrong: 'Sayang sekali, pesanan yang masuk di struk kurang sesuai dengan yang saya sepakati.',
      },
    },
    {
      id: 'sinta',
      name: 'Sinta',
      archetype: 'Pesanan Banyak',
      avatar: 'sinta',
      initialMood: 'neutral',
      serviceType: 'take-away',
      paymentMethod: 'qris',
      targetSec: 55,
      items: [
        { productId: 'cloud-matcha', qty: 2 },
        { productId: 'honey-lemon-tea', qty: 1 },
        { productId: 'quick-bread-original', qty: 2 },
      ],
      notes: [],
      greeting:
        'Halo Kak, ini titipan tim kantor nih lumayan banyak: dua Cloud Matcha, satu Honey Lemon Tea, sama dua Quick Bread Original. Semuanya take-away ya, bayarnya langsung QRIS.',
      reactions: {
        perfect: 'Keren banget! Lima item lengkap semua tanpa kurang satu pun. Makasih banyak!',
        good: 'Makasih Kak, cuma ada sedikit jumlah atau detail yang perlu dicek ulang ya.',
        wrong: 'Waduh, pesanan kantor ada yang meleset lumayan nih, nanti teman-teman bisa bingung.',
      },
    },
    {
      id: 'nadia',
      name: 'Nadia',
      archetype: 'Permintaan Khusus',
      avatar: 'nadia',
      initialMood: 'neutral',
      serviceType: 'dine-in',
      paymentMethod: 'cash',
      targetSec: 45,
      items: [
        { productId: 'lemon-matcha', qty: 1 },
        { productId: 'tiramisu-tart', qty: 1 },
      ],
      notes: ['Less Sugar', 'Potong Jadi 2'],
      greeting:
        'Hai Kak! Aku mau satu Lemon Matcha tapi Less Sugar ya, terus satu Tiramisu Tart minta tolong Potong Jadi 2 buat sharing. Aku Dine-In dan bayar Tunai.',
      reactions: {
        perfect: 'Yeay, makasih Kak! Catatan Less Sugar sama Potong Jadi 2-nya lengkap semua!',
        good: 'Minuman dan tart-nya sudah dekat, tapi ada detail catatan atau layanan yang kelewat sedikit.',
        wrong: 'Yah Kak, permintaan khususnya jadi belum sesuai sama yang aku minta tadi nih.',
      },
    },
  ];

  const CUSTOMER_STYLES = {
    rina: { skin: '#F7D2B8', hair: '#4A2C1D', shirt: '#7FCBEE', accent: '#FEDA50' },
    bima: { skin: '#F0C4A5', hair: '#2D211D', shirt: '#7B472C', accent: '#FFF1B8' },
    dina: { skin: '#F8D7C2', hair: '#5A3626', shirt: '#F6B8C6', accent: '#FEDA50' },
    hendra: { skin: '#E9BC9D', hair: '#5A5552', shirt: '#5F7F67', accent: '#E0B72E' },
    sinta: { skin: '#F5CFB4', hair: '#3B2318', shirt: '#3F5266', accent: '#7FCBEE' },
    nadia: { skin: '#F3CCA9', hair: '#4A2C1D', shirt: '#D97B66', accent: '#F5E7CE' },
  };

  function noteSlug(note) {
    return String(note)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function getProductById(id) {
    return PRODUCT_MAP[id] || null;
  }

  function formatRupiah(amount) {
    const num = Math.round(Number(amount) || 0);
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function getServiceLabel(id) {
    for (let i = 0; i < SERVICE_TYPES.length; i++) {
      if (SERVICE_TYPES[i].id === id) return SERVICE_TYPES[i].label;
    }
    return String(id || '-');
  }

  function getPaymentLabel(id) {
    for (let i = 0; i < PAYMENT_METHODS.length; i++) {
      if (PAYMENT_METHODS[i].id === id) return PAYMENT_METHODS[i].label;
    }
    return String(id || '-');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function itemsToMap(items) {
    const map = new Map();
    const list = items || [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item || !item.productId || !item.qty || item.qty <= 0) continue;
      map.set(item.productId, (map.get(item.productId) || 0) + item.qty);
    }
    return map;
  }

  function evaluateOrder(expected, submitted, elapsedSec, targetSec, bonusPts) {
    const safeBonus = bonusPts || 0;
    const expMap = itemsToMap(expected && expected.items);
    const subMap = itemsToMap(submitted && submitted.items);
    const feedbackList = [];

    const allProductIds = new Set();
    expMap.forEach(function (_v, k) {
      allProductIds.add(k);
    });
    subMap.forEach(function (_v, k) {
      allProductIds.add(k);
    });

    let expectedQtyTotal = 0;
    let submittedQtyTotal = 0;
    let matchedQtyTotal = 0;
    let hasItemIssue = false;

    allProductIds.forEach(function (pid) {
      const expQty = expMap.get(pid) || 0;
      const subQty = subMap.get(pid) || 0;
      const prod = getProductById(pid);
      const name = prod ? prod.name : pid;

      expectedQtyTotal += expQty;
      submittedQtyTotal += subQty;

      if (expQty > 0 && subQty === expQty) {
        matchedQtyTotal += expQty;
        feedbackList.push({
          type: 'ok',
          text: 'Sesuai: ' + expQty + '× ' + name + '.',
        });
      } else if (expQty > 0 && subQty === 0) {
        hasItemIssue = true;
        feedbackList.push({
          type: 'error',
          text: 'Pesanan kurang: ' + expQty + '× ' + name + ' belum dimasukkan.',
        });
      } else if (expQty === 0 && subQty > 0) {
        hasItemIssue = true;
        feedbackList.push({
          type: 'error',
          text: 'Produk keliru: ' + subQty + '× ' + name + ' tidak diminta pelanggan.',
        });
      } else {
        hasItemIssue = true;
        matchedQtyTotal += Math.min(expQty, subQty);
        feedbackList.push({
          type: 'error',
          text:
            'Pelanggan memesan ' +
            expQty +
            '× ' +
            name +
            ', tetapi Anda memasukkan ' +
            subQty +
            '× ' +
            name +
            '.',
        });
      }
    });

    const denomQty = Math.max(expectedQtyTotal, submittedQtyTotal, 1);
    const itemRatio = matchedQtyTotal / denomQty;

    const expService = expected && expected.serviceType;
    const subService = submitted && submitted.serviceType;
    const serviceMatch = expService === subService;
    if (serviceMatch) {
      feedbackList.push({
        type: 'ok',
        text: 'Jenis layanan sesuai: ' + getServiceLabel(expService) + '.',
      });
    } else {
      feedbackList.push({
        type: 'error',
        text:
          'Jenis layanan tidak sesuai: seharusnya ' +
          getServiceLabel(expService) +
          ', bukan ' +
          getServiceLabel(subService) +
          '.',
      });
    }

    const expPayment = expected && expected.paymentMethod;
    const subPayment = submitted && submitted.paymentMethod;
    const paymentMatch = expPayment === subPayment;
    if (paymentMatch) {
      feedbackList.push({
        type: 'ok',
        text: 'Metode pembayaran sesuai: ' + getPaymentLabel(expPayment) + '.',
      });
    } else {
      feedbackList.push({
        type: 'error',
        text:
          'Metode pembayaran berbeda: pelanggan memilih ' +
          getPaymentLabel(expPayment) +
          ', bukan ' +
          getPaymentLabel(subPayment) +
          '.',
      });
    }

    const expNotes = new Set((expected && expected.notes) || []);
    const subNotes = new Set((submitted && submitted.notes) || []);
    const missingNotes = [];
    const extraNotes = [];
    expNotes.forEach(function (n) {
      if (!subNotes.has(n)) missingNotes.push(n);
    });
    subNotes.forEach(function (n) {
      if (!expNotes.has(n)) extraNotes.push(n);
    });
    const notesMatch = missingNotes.length === 0 && extraNotes.length === 0;

    let notesRatio = 1;
    if (!notesMatch) {
      const unionNotes = new Set();
      expNotes.forEach(function (n) {
        unionNotes.add(n);
      });
      subNotes.forEach(function (n) {
        unionNotes.add(n);
      });
      const unionCount = unionNotes.size || 1;
      let matchedNotes = 0;
      expNotes.forEach(function (n) {
        if (subNotes.has(n)) matchedNotes++;
      });
      notesRatio = matchedNotes / unionCount;

      for (let i = 0; i < missingNotes.length; i++) {
        feedbackList.push({
          type: 'warn',
          text: 'Catatan khusus belum dipilih: ' + missingNotes[i] + '.',
        });
      }
      for (let j = 0; j < extraNotes.length; j++) {
        feedbackList.push({
          type: 'warn',
          text: 'Catatan khusus tidak diminta pelanggan: ' + extraNotes[j] + '.',
        });
      }
    } else if (expNotes.size > 0) {
      feedbackList.push({
        type: 'ok',
        text: 'Catatan khusus lengkap: ' + Array.from(expNotes).join(', ') + '.',
      });
    }

    const rawAccuracy =
      itemRatio * 60 +
      (serviceMatch ? 15 : 0) +
      (paymentMatch ? 15 : 0) +
      notesRatio * 10;
    const accuracyPct = Math.max(0, Math.min(100, Math.round(rawAccuracy)));

    const isPerfect = !hasItemIssue && serviceMatch && paymentMatch && notesMatch;
    const status = isPerfect ? 'perfect' : accuracyPct >= 60 ? 'partial' : 'mismatch';

    const safeElapsed = Math.max(0, Math.round(elapsedSec || 0));
    const safeTarget = Math.max(1, Math.round(targetSec || 35));
    let speedBonus = 0;

    if (safeElapsed <= Math.round(safeTarget * 0.65)) {
      speedBonus = isPerfect ? 20 : status === 'partial' ? 10 : 0;
      feedbackList.push({
        type: 'ok',
        text:
          'Pelayanan super cepat (' +
          safeElapsed +
          ' dtk dari target ' +
          safeTarget +
          ' dtk) · Bonus +' +
          speedBonus +
          ' poin!',
      });
    } else if (safeElapsed <= safeTarget) {
      speedBonus = isPerfect ? 10 : status === 'partial' ? 5 : 0;
      feedbackList.push({
        type: 'ok',
        text:
          'Waktu pelayanan tepat target (' +
          safeElapsed +
          ' dtk / ' +
          safeTarget +
          ' dtk)' +
          (speedBonus ? ' · Bonus +' + speedBonus + ' poin' : '') +
          '.',
      });
    } else {
      feedbackList.push({
        type: 'warn',
        text:
          'Melewati target waktu (' +
          safeElapsed +
          ' dtk dari target ' +
          safeTarget +
          ' dtk). Coba lebih cekatan di pelanggan berikutnya!',
      });
    }

    const speedPenalty =
      safeElapsed > safeTarget ? Math.min(14, Math.round((safeElapsed - safeTarget) * 0.6)) : 0;
    const speedBoost = safeElapsed <= safeTarget * 0.65 ? 4 : 0;
    const satisfactionPct = Math.max(
      15,
      Math.min(100, Math.round(accuracyPct + speedBoost - speedPenalty))
    );

    let satisfactionStars = 1;
    if (satisfactionPct >= 90) satisfactionStars = 5;
    else if (satisfactionPct >= 75) satisfactionStars = 4;
    else if (satisfactionPct >= 55) satisfactionStars = 3;
    else if (satisfactionPct >= 35) satisfactionStars = 2;

    const appliedRecBonus = isPerfect
      ? Math.max(0, safeBonus)
      : status === 'partial'
      ? Math.round(Math.max(0, safeBonus) / 2)
      : 0;

    const score = Math.max(
      0,
      Math.round(accuracyPct * 1.2) + speedBonus + (isPerfect ? 25 : 0) + appliedRecBonus
    );

    return {
      status: status,
      isPerfect: isPerfect,
      accuracyPct: accuracyPct,
      satisfactionStars: satisfactionStars,
      satisfactionPct: satisfactionPct,
      score: score,
      speedBonus: speedBonus,
      recBonus: appliedRecBonus,
      feedbackList: feedbackList,
    };
  }

  function getShiftGrade(avgAccuracy) {
    if (avgAccuracy >= 95) {
      return { grade: 'S', label: 'Kasir Bintang Utama', cls: 'lb-cash-grade-s' };
    }
    if (avgAccuracy >= 82) {
      return { grade: 'A', label: 'Pelayanan Sangat Baik', cls: 'lb-cash-grade-a' };
    }
    if (avgAccuracy >= 65) {
      return { grade: 'B', label: 'Cukup Baik, Terus Latih', cls: 'lb-cash-grade-b' };
    }
    return { grade: 'C', label: 'Perlu Lebih Teliti', cls: 'lb-cash-grade-c' };
  }

  function loadBestScore() {
    try {
      const raw = window.localStorage.getItem(SIM_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'number' && Number.isFinite(parsed)) {
        return { score: parsed, grade: null };
      }
      if (parsed && typeof parsed.score === 'number' && Number.isFinite(parsed.score)) {
        return parsed;
      }
      return null;
    } catch (_err) {
      return null;
    }
  }

  function saveBestScore(entry) {
    try {
      const current = loadBestScore();
      if (!current || entry.score > current.score) {
        window.localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(entry));
        return true;
      }
      return false;
    } catch (_err) {
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .lb-cash-root {
        box-sizing: border-box;
        width: 100%;
        max-width: 100%;
        min-height: 100%;
        overflow-x: clip;
        background: var(--cream, #FEF7E8);
        color: var(--ink, #4A2C1D);
        font-family: var(--font-body, "Nunito", -apple-system, BlinkMacSystemFont, sans-serif);
        padding: 16px;
        line-height: 1.5;
      }
      .lb-cash-root *, .lb-cash-root *::before, .lb-cash-root *::after {
        box-sizing: border-box;
      }
      .lb-cash-root button {
        font-family: inherit;
        color: inherit;
        cursor: pointer;
        border: 0;
        background: transparent;
      }
      .lb-cash-root button:focus-visible {
        outline: 2px solid var(--ink, #4A2C1D);
        outline-offset: 2px;
      }
      .lb-cash-root button:disabled {
        cursor: not-allowed;
      }
      .lb-cash-header {
        margin-bottom: 14px;
        padding-right: 40px;
      }
      .lb-cash-title {
        font-family: var(--font-display, "Fredoka", "Nunito", sans-serif);
        font-size: clamp(1.3rem, 3vw, 1.85rem);
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        line-height: 1.15;
        margin: 0 0 6px;
      }
      .lb-cash-subtitle {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
        margin: 0;
        max-width: 66ch;
        line-height: 1.48;
      }
      .lb-cash-badges {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin: 0 0 16px;
      }
      .lb-cash-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.75rem;
        font-weight: 800;
        line-height: 1.25;
        padding: 6px 12px;
        border-radius: 999px;
      }
      .lb-cash-badge-sim {
        background: var(--lemon-soft, #FFF1B8);
        color: var(--ink, #4A2C1D);
        border: 2px solid rgba(74, 44, 29, 0.24);
      }
      .lb-cash-badge-note {
        background: var(--white, #FFFFFF);
        color: var(--ink-mute, #6E5142);
        border: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-badge-best {
        background: var(--ice-soft, #E3F4FC);
        color: #144966;
        border: 1px solid #96CEE8;
      }
      .lb-cash-card {
        background: var(--white, #FFFFFF);
        border: 2px solid var(--cream-line, #EFE0B9);
        border-radius: 22px;
        padding: 16px;
        box-shadow: 0 8px 22px rgba(74, 44, 29, 0.06);
        min-width: 0;
      }
      .lb-cash-stage {
        position: relative;
        width: 100%;
        overflow: hidden;
        border-radius: 20px;
        border: 2px solid var(--cream-line, #EFE0B9);
        background: #FFF9EC;
      }
      .lb-cash-awning {
        position: relative;
        height: 36px;
        display: flex;
        overflow: hidden;
        border-bottom: 2px solid rgba(74, 44, 29, 0.18);
        z-index: 2;
      }
      .lb-cash-stripe {
        flex: 1;
        height: 100%;
        position: relative;
        border-right: 1px solid rgba(74, 44, 29, 0.08);
      }
      .lb-cash-stripe:last-child {
        border-right: 0;
      }
      .lb-cash-stripe.is-yellow {
        background: var(--lemon, #FEDA50);
      }
      .lb-cash-stripe.is-cream {
        background: #FFFDF6;
      }
      .lb-cash-stripe::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: -8px;
        height: 14px;
        border-radius: 0 0 999px 999px;
        background: inherit;
        border-bottom: 2px solid rgba(74, 44, 29, 0.14);
      }
      .lb-cash-wall {
        position: relative;
        min-height: 228px;
        padding: 16px 14px 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        background: linear-gradient(180deg, #FFF3D6 0%, #FEF7E8 58%, #F7E9C8 100%);
      }
      .lb-cash-lamp {
        position: absolute;
        top: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
      }
      .lb-cash-lamp-l { left: 13%; }
      .lb-cash-lamp-r { right: 17%; }
      .lb-cash-lamp-wire {
        width: 2px;
        height: 16px;
        background: rgba(74, 44, 29, 0.38);
      }
      .lb-cash-lamp-shade {
        width: 28px;
        height: 14px;
        border-radius: 14px 14px 0 0;
        background: var(--bread, #7B472C);
        border: 2px solid rgba(74, 44, 29, 0.72);
      }
      .lb-cash-lamp-bulb {
        width: 14px;
        height: 6px;
        border-radius: 0 0 8px 8px;
        background: var(--lemon, #FEDA50);
      }
      .lb-cash-menu-board {
        position: absolute;
        top: 16px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--ink, #4A2C1D);
        color: var(--cream, #FEF7E8);
        border: 2px solid var(--bread, #7B472C);
        border-radius: 12px;
        padding: 6px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        box-shadow: 0 4px 12px rgba(74, 44, 29, 0.16);
        z-index: 1;
        white-space: nowrap;
      }
      .lb-cash-menu-board strong {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.68rem;
        letter-spacing: 0.08em;
        color: var(--lemon, #FEDA50);
      }
      .lb-cash-menu-board span {
        font-size: 0.62rem;
        font-weight: 700;
        color: rgba(254, 247, 232, 0.85);
      }
      .lb-cash-prop-coffee {
        position: absolute;
        bottom: 62px;
        left: 16px;
        display: flex;
        align-items: flex-end;
        gap: 6px;
        pointer-events: none;
        opacity: 0.92;
      }
      .lb-cash-coffee-body {
        width: 38px;
        height: 46px;
        border-radius: 8px 8px 0 0;
        background: #6B4E3D;
        border: 2px solid rgba(74, 44, 29, 0.68);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding: 5px;
      }
      .lb-cash-coffee-bar {
        width: 22px;
        height: 6px;
        border-radius: 2px;
        background: var(--lemon, #FEDA50);
        margin-bottom: 4px;
      }
      .lb-cash-coffee-cup {
        width: 14px;
        height: 14px;
        border-radius: 0 0 4px 4px;
        background: var(--cream, #FEF7E8);
        border: 1.5px solid rgba(74, 44, 29, 0.6);
      }
      .lb-cash-jar {
        width: 22px;
        height: 32px;
        border-radius: 6px;
        background: var(--ice-soft, #E3F4FC);
        border: 2px solid rgba(74, 44, 29, 0.45);
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }
      .lb-cash-jar-fill {
        width: 100%;
        height: 55%;
        background: rgba(254, 218, 80, 0.85);
      }
      .lb-cash-prop-pastry {
        position: absolute;
        bottom: 62px;
        right: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
        opacity: 0.94;
      }
      .lb-cash-pastry-case {
        width: 88px;
        height: 44px;
        border-radius: 12px 12px 0 0;
        background: rgba(255, 255, 255, 0.68);
        border: 2px solid rgba(74, 44, 29, 0.28);
        display: flex;
        align-items: flex-end;
        justify-content: space-around;
        padding: 0 6px 5px;
      }
      .lb-cash-pastry-tart {
        width: 22px;
        height: 15px;
        border-radius: 8px 8px 2px 2px;
        background: #C98A4B;
        border: 1.5px solid rgba(74, 44, 29, 0.6);
        position: relative;
      }
      .lb-cash-pastry-tart::before {
        content: "";
        position: absolute;
        left: -1px;
        right: -1px;
        top: -5px;
        height: 7px;
        border-radius: 999px;
        background: var(--cream, #FEF7E8);
        border: 1px solid rgba(74, 44, 29, 0.45);
      }
      .lb-cash-pastry-loaf {
        width: 24px;
        height: 16px;
        border-radius: 8px 8px 2px 2px;
        background: #D99B52;
        border: 1.5px solid rgba(74, 44, 29, 0.6);
      }
      .lb-cash-pastry-bun {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--lemon, #FEDA50);
        border: 1.5px solid rgba(74, 44, 29, 0.52);
      }
      .lb-cash-pastry-base {
        width: 98px;
        height: 7px;
        border-radius: 3px;
        background: var(--bread, #7B472C);
      }
      .lb-cash-stage-body {
        position: relative;
        z-index: 3;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 8px;
        min-height: 162px;
        padding: 18px 8px 0;
      }
      .lb-cash-stage-slot {
        flex: 1;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        min-width: 0;
      }
      .lb-cash-mascot {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex-shrink: 0;
        margin-bottom: -6px;
        animation: lb-cash-bob 2.8s ease-in-out infinite;
      }
      .lb-cash-mascot.is-cheer {
        animation: lb-cash-cheer 0.6s ease-in-out 2;
      }
      .lb-cash-mascot.is-sympathy {
        animation: lb-cash-sympathy 1.1s ease-in-out 1;
      }
      .lb-cash-mascot-tag {
        font-size: 0.64rem;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--white, #FFFFFF);
        border: 1px solid var(--cream-line, #EFE0B9);
        color: var(--bread, #7B472C);
        margin-bottom: 3px;
        box-shadow: 0 2px 6px rgba(74, 44, 29, 0.08);
        white-space: nowrap;
      }
      .lb-cash-mascot img {
        width: 78px;
        height: auto;
        display: block;
        filter: drop-shadow(0 6px 10px rgba(74, 44, 29, 0.16));
        user-select: none;
      }
      .lb-cash-counter {
        position: relative;
        z-index: 4;
        margin: -8px -14px 0;
      }
      .lb-cash-counter-top {
        height: 14px;
        background: #D89B56;
        border-top: 2px solid rgba(74, 44, 29, 0.72);
        border-bottom: 2px solid rgba(74, 44, 29, 0.72);
      }
      .lb-cash-counter-front {
        height: 44px;
        background: linear-gradient(180deg, var(--lemon, #FEDA50) 0%, var(--lemon-deep, #D9AD1C) 100%);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 14px;
        gap: 8px;
      }
      .lb-cash-counter-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.8rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-counter-pill {
        font-size: 0.68rem;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(74, 44, 29, 0.11);
        color: var(--ink, #4A2C1D);
        white-space: nowrap;
      }
      .lb-cash-counter-pill.is-ticket {
        background: var(--white, #FFFFFF);
        border: 1px solid rgba(74, 44, 29, 0.25);
      }
      .lb-cash-avatar-svg {
        width: 142px;
        height: 162px;
        display: block;
        filter: drop-shadow(0 6px 10px rgba(74, 44, 29, 0.15));
        user-select: none;
        animation: lb-cash-enter 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .lb-cash-avatar-svg.is-mini {
        width: 112px;
        height: 128px;
        animation: none;
      }
      .lb-cash-lobby-row {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        gap: 14px;
        width: 100%;
      }
      .lb-cash-lobby-banner {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: 14px;
        padding: 0 6px;
      }
      .lb-cash-lobby-banner img {
        width: 92px;
        height: auto;
        margin-bottom: 8px;
        display: none;
      }
      .lb-cash-lobby-banner span {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: clamp(1rem, 2.4vw, 1.35rem);
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        background: rgba(255, 255, 255, 0.96);
        border: 2px solid rgba(74, 44, 29, 0.2);
        border-radius: 16px;
        padding: 8px 16px;
        box-shadow: 0 4px 12px rgba(74, 44, 29, 0.08);
      }
      .lb-cash-lobby-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-top: 16px;
      }
      .lb-cash-stat-box {
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 16px;
        padding: 12px;
        min-width: 0;
      }
      .lb-cash-stat-label {
        font-size: 0.67rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--ink-mute, #6E5142);
        margin: 0 0 2px;
      }
      .lb-cash-stat-value {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        margin: 0;
        line-height: 1.2;
      }
      .lb-cash-lobby-foot {
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid var(--cream-line, #EFE0B9);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      .lb-cash-lobby-desc {
        font-size: 0.87rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
        margin: 0;
        max-width: 56ch;
      }
      .lb-cash-lobby-desc strong {
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-btn-primary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 44px;
        padding: 10px 22px;
        border-radius: 14px;
        background: var(--lemon, #FEDA50);
        color: var(--ink, #4A2C1D);
        border: 2px solid var(--ink, #4A2C1D);
        box-shadow: 0 4px 0 var(--ink, #4A2C1D);
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.96rem;
        font-weight: 700;
        transition: transform 0.12s ease, background 0.15s ease, box-shadow 0.12s ease;
        flex-shrink: 0;
      }
      .lb-cash-btn-primary:hover:not(:disabled) {
        background: var(--lemon-deep, #D9AD1C);
      }
      .lb-cash-btn-primary:active:not(:disabled) {
        transform: translateY(2px);
        box-shadow: 0 2px 0 var(--ink, #4A2C1D);
      }
      .lb-cash-btn-primary:disabled {
        background: var(--cream, #FEF7E8);
        color: var(--ink-mute, #6E5142);
        border-color: var(--cream-line, #EFE0B9);
        box-shadow: none;
      }
      .lb-cash-btn-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        padding: 8px 14px;
        border-radius: 12px;
        background: var(--white, #FFFFFF);
        color: var(--ink, #4A2C1D);
        border: 1.5px solid var(--cream-line, #EFE0B9);
        font-size: 0.78rem;
        font-weight: 800;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      .lb-cash-btn-secondary:hover {
        background: var(--cream, #FEF7E8);
        border-color: rgba(123, 71, 44, 0.35);
      }
      .lb-cash-btn-full {
        width: 100%;
      }
      .lb-cash-hud {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px;
        margin-bottom: 14px;
      }
      .lb-cash-hud-left, .lb-cash-hud-right {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .lb-cash-hud-counter {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.84rem;
        font-weight: 700;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--ink, #4A2C1D);
        color: var(--lemon, #FEDA50);
      }
      .lb-cash-hud-arch {
        font-size: 0.73rem;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--lemon-soft, #FFF1B8);
        color: var(--bread, #7B472C);
        border: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-hud-score {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 0.78rem;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-timer-wrap {
        display: flex;
        align-items: center;
        gap: 7px;
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 12px;
        padding: 6px 10px;
        min-height: 40px;
      }
      .lb-cash-timer-icon {
        color: var(--bread, #7B472C);
        display: inline-flex;
      }
      .lb-cash-timer-icon.is-warn { color: #B45309; }
      .lb-cash-timer-icon.is-over { color: #BE123C; }
      .lb-cash-timer-meta {
        min-width: 82px;
      }
      .lb-cash-timer-nums {
        display: flex;
        justify-content: space-between;
        font-size: 0.72rem;
        font-weight: 800;
        line-height: 1.1;
        margin-bottom: 4px;
      }
      .lb-cash-timer-nums .is-warn { color: #92400E; }
      .lb-cash-timer-nums .is-over { color: #9F1239; }
      .lb-cash-timer-target { color: var(--ink-mute, #6E5142); }
      .lb-cash-timer-track {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--cream-line, #EFE0B9);
        overflow: hidden;
      }
      .lb-cash-timer-fill {
        height: 100%;
        background: #16A34A;
        transition: width 0.25s linear, background-color 0.2s ease;
      }
      .lb-cash-timer-fill.is-warn { background: #D97706; }
      .lb-cash-timer-fill.is-over { background: #E11D48; }
      .lb-cash-main-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
        gap: 14px;
        align-items: start;
      }
      .lb-cash-col {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .lb-cash-stage-wrap {
        position: relative;
      }
      .lb-cash-kitchen-overlay {
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: 20px;
        background: rgba(74, 44, 29, 0.9);
        color: var(--cream, #FEF7E8);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 20px;
      }
      .lb-cash-kitchen-icon {
        width: 52px;
        height: 52px;
        border-radius: 16px;
        background: var(--lemon, #FEDA50);
        color: var(--ink, #4A2C1D);
        border: 2px solid var(--white, #FFFFFF);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 10px;
        animation: lb-cash-pulse 0.8s ease-in-out infinite;
      }
      .lb-cash-kitchen-ticket {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--lemon, #FEDA50);
        margin-bottom: 4px;
      }
      .lb-cash-kitchen-title {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.2rem;
        font-weight: 700;
        margin: 0 0 14px;
      }
      .lb-cash-kitchen-bar {
        width: 100%;
        max-width: 260px;
      }
      .lb-cash-kitchen-track {
        height: 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.2);
        overflow: hidden;
        margin-bottom: 6px;
      }
      .lb-cash-kitchen-fill {
        height: 100%;
        border-radius: 999px;
        background: var(--lemon, #FEDA50);
        transition: width 0.35s ease;
      }
      .lb-cash-kitchen-steps {
        display: flex;
        justify-content: space-between;
        font-size: 0.68rem;
        font-weight: 700;
        color: rgba(254, 247, 232, 0.72);
      }
      .lb-cash-kitchen-steps .is-active {
        color: var(--lemon, #FEDA50);
      }
      .lb-cash-speech-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
      }
      .lb-cash-cust-name {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-arch-pill {
        font-size: 0.69rem;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--ice-soft, #E3F4FC);
        color: #144966;
        border: 1px solid #9FD0E8;
      }
      .lb-cash-pos-open-pill {
        font-size: 0.69rem;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: #DCFCE7;
        color: #14532D;
        border: 1px solid #86EFAC;
      }
      .lb-cash-speech-text {
        font-size: 0.92rem;
        font-weight: 600;
        color: var(--ink, #4A2C1D);
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 16px;
        padding: 12px 14px;
        margin: 0;
        line-height: 1.5;
      }
      .lb-cash-rec-wrap {
        margin-top: 12px;
      }
      .lb-cash-section-kicker {
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--bread, #7B472C);
        margin: 0 0 8px;
      }
      .lb-cash-rec-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .lb-cash-rec-btn {
        text-align: left;
        min-height: 44px;
        padding: 11px 12px;
        border-radius: 14px;
        background: var(--white, #FFFFFF);
        border: 2px solid var(--cream-line, #EFE0B9);
        transition: border-color 0.15s ease, background 0.15s ease;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .lb-cash-rec-btn:hover {
        border-color: rgba(123, 71, 44, 0.5);
      }
      .lb-cash-rec-btn.is-selected {
        background: var(--lemon-soft, #FFF1B8);
        border-color: var(--ink, #4A2C1D);
        box-shadow: 0 2px 8px rgba(74, 44, 29, 0.08);
      }
      .lb-cash-rec-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 6px;
        width: 100%;
      }
      .lb-cash-rec-title {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        line-height: 1.25;
      }
      .lb-cash-sig-tag {
        font-size: 0.62rem;
        font-weight: 800;
        padding: 2px 6px;
        border-radius: 999px;
        background: var(--lemon, #FEDA50);
        color: var(--ink, #4A2C1D);
        border: 1px solid var(--ink, #4A2C1D);
        flex-shrink: 0;
      }
      .lb-cash-rec-summary {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
      }
      .lb-cash-rec-bonus {
        font-size: 0.68rem;
        font-weight: 800;
        color: var(--bread, #7B472C);
      }
      .lb-cash-cta-row {
        margin-top: 12px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .lb-cash-cta-hint {
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
        margin: 0;
        flex: 1;
        min-width: 180px;
      }
      .lb-cash-placeholder {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 248px;
        background: #FFFBF0;
        border-style: dashed;
        border-color: rgba(123, 71, 44, 0.35);
      }
      .lb-cash-placeholder-icon {
        width: 50px;
        height: 50px;
        border-radius: 16px;
        background: var(--lemon-soft, #FFF1B8);
        border: 2px solid var(--cream-line, #EFE0B9);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--bread, #7B472C);
        margin-bottom: 10px;
      }
      .lb-cash-placeholder h3 {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.05rem;
        font-weight: 700;
        margin: 0 0 6px;
      }
      .lb-cash-placeholder p {
        font-size: 0.84rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
        margin: 0 0 12px;
        max-width: 30ch;
      }
      .lb-cash-checklist {
        width: 100%;
        max-width: 280px;
        text-align: left;
        background: var(--white, #FFFFFF);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 14px;
        padding: 10px 12px;
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
      }
      .lb-cash-checklist strong {
        display: block;
        color: var(--ink, #4A2C1D);
        margin-bottom: 4px;
      }
      .lb-cash-checklist div {
        margin: 2px 0;
      }
      .lb-cash-pos {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .lb-cash-pos-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-pos-head h3 {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.05rem;
        font-weight: 700;
        margin: 0;
        line-height: 1.15;
      }
      .lb-cash-pos-head p {
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
        margin: 2px 0 0;
      }
      .lb-cash-item-pill {
        font-size: 0.74rem;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--lemon-soft, #FFF1B8);
        color: var(--ink, #4A2C1D);
        border: 1px solid rgba(74, 44, 29, 0.22);
        white-space: nowrap;
      }
      .lb-cash-cats {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 2px;
        scrollbar-width: none;
      }
      .lb-cash-cats::-webkit-scrollbar {
        display: none;
      }
      .lb-cash-cat-btn {
        min-height: 40px;
        padding: 6px 14px;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 800;
        border: 1.5px solid var(--cream-line, #EFE0B9);
        background: var(--cream, #FEF7E8);
        color: var(--ink-mute, #6E5142);
        flex-shrink: 0;
        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
      }
      .lb-cash-cat-btn.is-active {
        background: var(--ink, #4A2C1D);
        color: var(--lemon, #FEDA50);
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-products {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        max-height: 310px;
        overflow-y: auto;
        padding-right: 2px;
      }
      .lb-cash-prod-card {
        border-radius: 14px;
        border: 2px solid var(--cream-line, #EFE0B9);
        background: var(--white, #FFFFFF);
        padding: 8px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-width: 0;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .lb-cash-prod-card.is-in-cart {
        background: #FFF8D6;
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-prod-tap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        width: 100%;
        padding: 2px 0 6px;
        min-width: 0;
      }
      .lb-cash-prod-thumb {
        width: 100%;
        height: 58px;
        border-radius: 10px;
        background: var(--cream, #FEF7E8);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 6px;
      }
      .lb-cash-prod-thumb img,
      .lb-cash-prod-thumb svg {
        width: 50px;
        height: 50px;
        object-fit: contain;
        display: block;
      }
      .lb-cash-prod-name {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.78rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        line-height: 1.2;
        min-height: 1.9rem;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .lb-cash-prod-price {
        font-size: 0.72rem;
        font-weight: 800;
        color: var(--bread, #7B472C);
        margin-top: 2px;
      }
      .lb-cash-qty-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        padding-top: 6px;
        border-top: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-qty-btn {
        min-width: 38px;
        width: 38px;
        min-height: 40px;
        height: 40px;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 1rem;
        transition: background 0.12s ease;
      }
      .lb-cash-qty-btn.is-dec {
        background: var(--white, #FFFFFF);
        border: 1.5px solid rgba(74, 44, 29, 0.35);
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-qty-btn.is-dec:disabled {
        background: var(--cream, #FEF7E8);
        border-color: var(--cream-line, #EFE0B9);
        color: rgba(110, 81, 66, 0.45);
      }
      .lb-cash-qty-btn.is-add {
        background: var(--lemon, #FEDA50);
        border: 1.5px solid var(--ink, #4A2C1D);
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-qty-btn.is-add:hover {
        background: var(--lemon-deep, #D9AD1C);
      }
      .lb-cash-qty-val {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.92rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        min-width: 18px;
        text-align: center;
      }
      .lb-cash-cart {
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 14px;
        padding: 10px 12px;
      }
      .lb-cash-cart-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .lb-cash-clear-btn {
        font-size: 0.72rem;
        font-weight: 800;
        color: var(--ink-mute, #6E5142);
        min-height: 30px;
        padding: 2px 6px;
      }
      .lb-cash-clear-btn:hover {
        color: #9F1239;
      }
      .lb-cash-cart-empty {
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
        margin: 0;
      }
      .lb-cash-cart-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 108px;
        overflow-y: auto;
      }
      .lb-cash-cart-item {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-cart-item span:first-child {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }
      .lb-cash-cart-item span:last-child {
        color: var(--ink-mute, #6E5142);
        flex-shrink: 0;
      }
      .lb-cash-opt-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }
      .lb-cash-opt-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 42px;
        padding: 8px 10px;
        border-radius: 12px;
        font-size: 0.78rem;
        font-weight: 800;
        background: var(--white, #FFFFFF);
        color: var(--ink-mute, #6E5142);
        border: 2px solid var(--cream-line, #EFE0B9);
        transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }
      .lb-cash-opt-btn:hover {
        color: var(--ink, #4A2C1D);
        border-color: rgba(123, 71, 44, 0.4);
      }
      .lb-cash-opt-btn.is-service-active {
        background: var(--lemon, #FEDA50);
        color: var(--ink, #4A2C1D);
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-opt-btn.is-pay-active {
        background: var(--ice-soft, #E3F4FC);
        color: var(--ink, #4A2C1D);
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-notes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .lb-cash-note-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-height: 40px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 0.74rem;
        font-weight: 800;
        background: var(--white, #FFFFFF);
        color: var(--ink-mute, #6E5142);
        border: 1.5px solid var(--cream-line, #EFE0B9);
        transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }
      .lb-cash-note-btn.is-active {
        background: var(--ink, #4A2C1D);
        color: var(--lemon, #FEDA50);
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-pos-foot {
        padding-top: 10px;
        border-top: 1px solid var(--cream-line, #EFE0B9);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .lb-cash-total-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .lb-cash-total-row span {
        font-size: 0.78rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
      }
      .lb-cash-total-row strong {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-missing-hint {
        font-size: 0.73rem;
        font-weight: 700;
        color: #78350F;
        text-align: center;
        margin: 0;
      }
      .lb-cash-ticket {
        background: #FFFBF0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .lb-cash-ticket-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 8px;
        border-bottom: 1.5px dashed rgba(123, 71, 44, 0.4);
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-weight: 700;
      }
      .lb-cash-ticket-no {
        font-size: 0.74rem;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--lemon, #FEDA50);
        border: 1.5px solid var(--ink, #4A2C1D);
      }
      .lb-cash-ticket-list {
        list-style: none;
        margin: 0;
        padding: 0;
        font-size: 0.84rem;
        font-weight: 700;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .lb-cash-ticket-list li {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }
      .lb-cash-ticket-meta {
        border-top: 1px solid var(--cream-line, #EFE0B9);
        padding-top: 8px;
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
      }
      .lb-cash-ticket-meta p {
        margin: 2px 0;
      }
      .lb-cash-eval {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .lb-cash-status-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.76rem;
        font-weight: 800;
        padding: 5px 12px;
        border-radius: 999px;
        border: 2px solid transparent;
      }
      .lb-cash-status-pill.is-perfect {
        background: #DCFCE7;
        color: #14532D;
        border-color: #16A34A;
      }
      .lb-cash-status-pill.is-partial {
        background: #FEF3C7;
        color: #78350F;
        border-color: #D97706;
      }
      .lb-cash-status-pill.is-mismatch {
        background: #FFE4E6;
        color: #881337;
        border-color: #E11D48;
      }
      .lb-cash-metrics-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .lb-cash-metric {
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 14px;
        padding: 10px 11px;
      }
      .lb-cash-metric.is-score {
        background: var(--lemon-soft, #FFF1B8);
        border-color: rgba(74, 44, 29, 0.22);
      }
      .lb-cash-metric-label {
        font-size: 0.64rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--ink-mute, #6E5142);
        margin: 0;
      }
      .lb-cash-metric-val {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.08rem;
        font-weight: 700;
        color: var(--ink, #4A2C1D);
        margin: 2px 0 0;
        line-height: 1.2;
      }
      .lb-cash-metric-sub {
        font-size: 0.67rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
        margin: 2px 0 0;
      }
      .lb-cash-stars {
        display: flex;
        align-items: center;
        gap: 2px;
        margin-top: 2px;
        font-size: 0.95rem;
        line-height: 1;
      }
      .lb-cash-star-on { color: #D97706; }
      .lb-cash-star-off { color: #E2D2AC; }
      .lb-cash-feedback {
        background: #FFFBF0;
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 14px;
        padding: 10px 12px;
        max-height: 190px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .lb-cash-fb-row {
        display: flex;
        align-items: flex-start;
        gap: 7px;
        font-size: 0.77rem;
        font-weight: 700;
        line-height: 1.35;
      }
      .lb-cash-fb-row.is-ok { color: #14532D; }
      .lb-cash-fb-row.is-warn { color: #78350F; }
      .lb-cash-fb-row.is-error { color: #881337; }
      .lb-cash-fb-dot {
        flex-shrink: 0;
        font-weight: 900;
      }
      .lb-cash-summary-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-grade-group {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }
      .lb-cash-grade-box {
        width: 78px;
        height: 78px;
        border-radius: 20px;
        border: 3px solid;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .lb-cash-grade-box small {
        font-size: 0.62rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        opacity: 0.85;
      }
      .lb-cash-grade-box strong {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 2.3rem;
        line-height: 1;
      }
      .lb-cash-grade-s {
        background: var(--lemon, #FEDA50);
        color: var(--ink, #4A2C1D);
        border-color: var(--ink, #4A2C1D);
      }
      .lb-cash-grade-a {
        background: #DCFCE7;
        color: #14532D;
        border-color: #15803D;
      }
      .lb-cash-grade-b {
        background: var(--ice-soft, #E3F4FC);
        color: #144966;
        border-color: #0369A1;
      }
      .lb-cash-grade-c {
        background: #FEF3C7;
        color: #78350F;
        border-color: #B45309;
      }
      .lb-cash-summary-title {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: clamp(1.2rem, 2.8vw, 1.55rem);
        font-weight: 700;
        margin: 2px 0 4px;
      }
      .lb-cash-summary-desc {
        font-size: 0.84rem;
        font-weight: 600;
        color: var(--ink-mute, #6E5142);
        margin: 0;
      }
      .lb-cash-best-card {
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--lemon-soft, #FFF1B8);
        border: 2px solid rgba(74, 44, 29, 0.2);
        border-radius: 16px;
        padding: 10px 14px;
        flex-shrink: 0;
      }
      .lb-cash-best-card small {
        display: block;
        font-size: 0.67rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--bread, #7B472C);
      }
      .lb-cash-best-card strong {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.15rem;
        color: var(--ink, #4A2C1D);
      }
      .lb-cash-kpi-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 8px;
        margin: 16px 0;
      }
      .lb-cash-kpi {
        border-radius: 14px;
        padding: 11px;
        background: var(--cream, #FEF7E8);
        border: 1px solid var(--cream-line, #EFE0B9);
        min-width: 0;
      }
      .lb-cash-kpi.is-lemon {
        background: var(--lemon-soft, #FFF1B8);
        border-color: rgba(74, 44, 29, 0.2);
      }
      .lb-cash-kpi.is-ice {
        background: var(--ice-soft, #E3F4FC);
        border-color: #9FD0E8;
      }
      .lb-cash-kpi small {
        display: block;
        font-size: 0.64rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--ink-mute, #6E5142);
      }
      .lb-cash-kpi strong {
        display: block;
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1.18rem;
        color: var(--ink, #4A2C1D);
        margin-top: 2px;
        line-height: 1.2;
      }
      .lb-cash-kpi span {
        display: block;
        font-size: 0.64rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
        margin-top: 2px;
      }
      .lb-cash-recap-title {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 1rem;
        font-weight: 700;
        margin: 0 0 10px;
      }
      .lb-cash-recap-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 9px;
      }
      .lb-cash-recap-card {
        background: #FFFBF0;
        border: 1px solid var(--cream-line, #EFE0B9);
        border-radius: 14px;
        padding: 11px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
        min-width: 0;
      }
      .lb-cash-recap-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 6px;
      }
      .lb-cash-recap-name {
        font-family: var(--font-display, "Fredoka", sans-serif);
        font-size: 0.9rem;
        font-weight: 700;
        margin: 0;
        line-height: 1.2;
      }
      .lb-cash-recap-arch {
        font-size: 0.68rem;
        font-weight: 700;
        color: var(--ink-mute, #6E5142);
        margin: 2px 0 0;
      }
      .lb-cash-recap-foot {
        display: flex;
        justify-content: space-between;
        font-size: 0.74rem;
        font-weight: 800;
        padding-top: 7px;
        border-top: 1px solid var(--cream-line, #EFE0B9);
      }
      .lb-cash-recap-foot span:last-child {
        color: var(--bread, #7B472C);
      }
      .lb-cash-summary-actions {
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid var(--cream-line, #EFE0B9);
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 10px;
      }
      @keyframes lb-cash-bob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }
      @keyframes lb-cash-cheer {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        30% { transform: translateY(-8px) rotate(-4deg); }
        70% { transform: translateY(-6px) rotate(4deg); }
      }
      @keyframes lb-cash-sympathy {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(-3deg); }
      }
      @keyframes lb-cash-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.08); }
      }
      @keyframes lb-cash-enter {
        from { opacity: 0; transform: translateX(-20px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @media (max-width: 900px) {
        .lb-cash-main-grid {
          grid-template-columns: 1fr;
        }
        .lb-cash-kpi-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .lb-cash-kpi.is-ice {
          grid-column: span 2;
        }
        .lb-cash-recap-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 640px) {
        .lb-cash-root {
          padding: 12px;
        }
        .lb-cash-card {
          padding: 12px;
          border-radius: 18px;
        }
        .lb-cash-header {
          padding-right: 44px;
        }
        .lb-cash-lamp-r,
        .lb-cash-menu-board,
        .lb-cash-prop-coffee,
        .lb-cash-prop-pastry,
        .lb-cash-mascot,
        .lb-cash-avatar-svg.is-mini {
          display: none;
        }
        .lb-cash-wall {
          min-height: 190px;
          padding: 12px 10px 0;
        }
        .lb-cash-counter {
          margin: -8px -10px 0;
        }
        .lb-cash-counter-front {
          padding: 0 12px;
        }
        .lb-cash-stage-body {
          justify-content: center;
          min-height: 144px;
          padding-top: 8px;
        }
        .lb-cash-avatar-svg {
          width: 124px;
          height: 142px;
        }
        .lb-cash-lobby-banner img {
          display: block;
        }
        .lb-cash-lobby-stats {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .lb-cash-lobby-foot {
          flex-direction: column;
          align-items: stretch;
        }
        .lb-cash-rec-grid {
          grid-template-columns: 1fr;
        }
        .lb-cash-recap-grid {
          grid-template-columns: 1fr;
        }
        .lb-cash-hud {
          padding: 10px 12px;
        }
        .lb-cash-products {
          max-height: 290px;
          gap: 7px;
        }
        .lb-cash-prod-card {
          padding: 7px;
        }
        .lb-cash-qty-btn {
          min-width: 34px;
          width: 34px;
          min-height: 40px;
          height: 40px;
        }
        .lb-cash-summary-actions {
          flex-direction: column;
        }
        .lb-cash-summary-actions button {
          width: 100%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .lb-cash-root *,
        .lb-cash-root *::before,
        .lb-cash-root *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function svgIcon(name) {
    const common = 'width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (name === 'sparkles') return '<svg ' + common + '><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>';
    if (name === 'trophy') return '<svg ' + common + '><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>';
    if (name === 'play') return '<svg ' + common + '><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>';
    if (name === 'clock') return '<svg ' + common + '><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>';
    if (name === 'vol-on') return '<svg ' + common + '><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    if (name === 'vol-off') return '<svg ' + common + '><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
    if (name === 'reset') return '<svg ' + common + '><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
    if (name === 'store') return '<svg ' + common + '><path d="M3 9l2-5h14l2 5"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9 20v-6h6v6"/></svg>';
    if (name === 'bag') return '<svg ' + common + '><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    if (name === 'dine') return '<svg ' + common + '><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>';
    if (name === 'chef') return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/></svg>';
    if (name === 'arrow') return '<svg ' + common + '><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    if (name === 'check') return '<svg ' + common + '><polyline points="20 6 9 17 4 12"/></svg>';
    if (name === 'check-circle') return '<svg ' + common + '><circle cx="12" cy="12" r="9"/><polyline points="9 12 11 14 15 10"/></svg>';
    if (name === 'warn') return '<svg ' + common + '><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    if (name === 'x-circle') return '<svg ' + common + '><circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    if (name === 'qris') return '<svg ' + common + '><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 20h3"/></svg>';
    if (name === 'cash') return '<svg ' + common + '><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>';
    if (name === 'ewallet') return '<svg ' + common + '><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>';
    if (name === 'debit') return '<svg ' + common + '><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>';
    if (name === 'award') return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>';
    return '';
  }

  function productIllustrationHtml(product) {
    if (product.image) {
      return (
        '<img src="' +
        escapeHtml(product.image) +
        '" alt="' +
        escapeHtml(product.name) +
        '" loading="lazy" />'
      );
    }
    if (product.id === 'tiramisu-tart') {
      return (
        '<svg viewBox="0 0 80 80" aria-hidden="true">' +
        '<ellipse cx="40" cy="64" rx="28" ry="6" fill="#EAD6B1" />' +
        '<path d="M15 44 L21 61 Q40 67 59 61 L65 44 Z" fill="#C98A4B" stroke="#4A2C1D" stroke-width="2.5" stroke-linejoin="round" />' +
        '<path d="M23 47 L26 59 M34 48 L35 61 M46 48 L45 61 M57 47 L54 59" stroke="#A66A32" stroke-width="2" stroke-linecap="round" />' +
        '<rect x="16" y="40" width="48" height="7" rx="3" fill="#6F4128" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="24" cy="36" r="8" fill="#FFF8EC" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="35" cy="33" r="9" fill="#FFFDF7" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="47" cy="33" r="9" fill="#FFF8EC" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="57" cy="36" r="8" fill="#FFFDF7" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="40" cy="24" r="8" fill="#FFFDF7" stroke="#4A2C1D" stroke-width="2" />' +
        '<circle cx="34" cy="25" r="1.4" fill="#6F4128" />' +
        '<circle cx="40" cy="21" r="1.5" fill="#6F4128" />' +
        '<circle cx="45" cy="26" r="1.3" fill="#6F4128" />' +
        '<circle cx="28" cy="34" r="1.2" fill="#6F4128" />' +
        '<circle cx="52" cy="34" r="1.2" fill="#6F4128" />' +
        '<path d="M40 16 Q49 12 51 20 Q44 21 40 16 Z" fill="#FEDA50" stroke="#4A2C1D" stroke-width="1.6" />' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<ellipse cx="40" cy="64" rx="30" ry="6" fill="#EAD6B1" />' +
      '<path d="M14 42 Q12 24 40 22 Q68 24 66 42 L64 59 Q40 65 16 59 Z" fill="#D99B52" stroke="#4A2C1D" stroke-width="2.5" stroke-linejoin="round" />' +
      '<path d="M19 36 Q26 27 40 26 Q54 27 61 36" fill="none" stroke="#F5D08A" stroke-width="3.5" stroke-linecap="round" />' +
      '<path d="M27 29 Q30 35 28 40" fill="none" stroke="#8C4F23" stroke-width="2.4" stroke-linecap="round" />' +
      '<path d="M40 26 Q42 33 40 39" fill="none" stroke="#8C4F23" stroke-width="2.4" stroke-linecap="round" />' +
      '<path d="M53 29 Q55 35 52 40" fill="none" stroke="#8C4F23" stroke-width="2.4" stroke-linecap="round" />' +
      '<rect x="33" y="42" width="14" height="9" rx="2.5" fill="#FFF3B8" stroke="#4A2C1D" stroke-width="1.8" transform="rotate(-6 40 46)" />' +
      '<circle cx="59" cy="56" r="8" fill="#FEDA50" stroke="#4A2C1D" stroke-width="1.8" />' +
      '<circle cx="59" cy="56" r="5" fill="#FFF8CF" />' +
      '</svg>'
    );
  }

  function customerAvatarSvg(avatar, mood, isMini) {
    const c = CUSTOMER_STYLES[avatar] || CUSTOMER_STYLES.rina;
    const isHappy = mood === 'happy' || mood === 'delighted';
    const isSad = mood === 'sad' || mood === 'disappointed';
    const isRushed = mood === 'rushed';
    const isThinking = mood === 'thinking';

    let hairBack = '';
    if (avatar === 'rina') {
      hairBack =
        '<path d="M52 88 Q48 42 90 36 Q132 42 128 88 L131 118 Q118 124 114 106 L66 106 Q62 124 49 118 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="3" />';
    } else if (avatar === 'dina') {
      hairBack =
        '<circle cx="130" cy="64" r="18" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="3" />' +
        '<path d="M114 60 Q120 48 126 60 Q120 72 114 60 Z" fill="#FEDA50" stroke="#4A2C1D" stroke-width="2" />' +
        '<path d="M54 88 Q52 40 90 36 Q128 40 126 88 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="3" />';
    } else if (avatar === 'sinta') {
      hairBack =
        '<path d="M48 92 Q46 38 90 35 Q134 38 132 92 L135 128 Q116 132 112 110 L68 110 Q64 132 45 128 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="3" />';
    } else if (avatar === 'nadia') {
      hairBack =
        '<path d="M48 92 Q46 34 90 32 Q134 34 132 92 L138 150 Q90 162 42 150 Z" fill="' +
        c.accent +
        '" stroke="#4A2C1D" stroke-width="3" />';
    }

    let outfitDetail = '';
    if (avatar === 'rina') {
      outfitDetail = '<path d="M74 135 L90 162 L106 135" fill="#FFFDF5" stroke="#4A2C1D" stroke-width="2.5" />';
    } else if (avatar === 'bima') {
      outfitDetail =
        '<path d="M76 134 L90 170 L104 134" fill="#FFF7E2" stroke="#4A2C1D" stroke-width="2.5" />' +
        '<path d="M90 144 L86 168 L90 176 L94 168 Z" fill="#FEDA50" stroke="#4A2C1D" stroke-width="1.8" />';
    } else if (avatar === 'dina') {
      outfitDetail =
        '<path d="M68 140 Q90 156 112 140" fill="none" stroke="#FFFDF5" stroke-width="4" stroke-linecap="round" />';
    } else if (avatar === 'hendra') {
      outfitDetail =
        '<path d="M74 133 L90 156 L106 133" fill="#FEF7E8" stroke="#4A2C1D" stroke-width="2.5" />' +
        '<circle cx="90" cy="166" r="2.6" fill="#E0B72E" />' +
        '<circle cx="90" cy="179" r="2.6" fill="#E0B72E" />';
    } else if (avatar === 'sinta') {
      outfitDetail =
        '<path d="M74 133 L90 170 L106 133" fill="#FFFFFF" stroke="#4A2C1D" stroke-width="2.5" />' +
        '<line x1="81" y1="138" x2="90" y2="178" stroke="#FEDA50" stroke-width="3" />' +
        '<line x1="99" y1="138" x2="90" y2="178" stroke="#FEDA50" stroke-width="3" />' +
        '<rect x="83" y="177" width="14" height="16" rx="2.5" fill="#FEDA50" stroke="#4A2C1D" stroke-width="2" />';
    } else if (avatar === 'nadia') {
      outfitDetail =
        '<path d="M52 150 Q90 176 128 150 L128 135 Q90 158 52 135 Z" fill="' +
        c.accent +
        '" stroke="#4A2C1D" stroke-width="2.5" />';
    }

    const ears =
      avatar !== 'nadia'
        ? '<circle cx="53" cy="88" r="8" fill="' +
          c.skin +
          '" stroke="#4A2C1D" stroke-width="2.5" />' +
          '<circle cx="127" cy="88" r="8" fill="' +
          c.skin +
          '" stroke="#4A2C1D" stroke-width="2.5" />'
        : '';

    let frontHair = '';
    if (avatar === 'rina') {
      frontHair =
        '<path d="M54 78 Q66 48 92 48 Q116 48 126 74 Q112 58 92 60 Q72 60 54 78 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="2.5" />' +
        '<rect x="57" y="61" width="16" height="6" rx="3" fill="#FEDA50" stroke="#4A2C1D" stroke-width="1.6" transform="rotate(-18 65 64)" />';
    } else if (avatar === 'bima') {
      frontHair =
        '<path d="M52 78 Q50 40 88 38 Q128 36 128 78 Q118 58 98 56 Q80 58 64 56 Q56 64 52 78 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="2.8" />';
    } else if (avatar === 'dina') {
      frontHair =
        '<path d="M55 76 Q66 46 92 46 Q116 46 125 74 Q108 58 90 59 Q72 58 55 76 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="2.5" />';
    } else if (avatar === 'hendra') {
      frontHair =
        '<path d="M54 76 Q58 38 92 38 Q124 38 126 74 Q112 54 90 54 Q68 54 54 76 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="2.6" />' +
        '<path d="M62 56 Q72 50 82 52" stroke="#D7D3CE" stroke-width="3.5" stroke-linecap="round" fill="none" />';
    } else if (avatar === 'sinta') {
      frontHair =
        '<path d="M54 77 Q66 46 90 46 Q114 46 126 77 Q110 56 90 57 Q70 56 54 77 Z" fill="' +
        c.hair +
        '" stroke="#4A2C1D" stroke-width="2.5" />' +
        '<path d="M57 59 Q90 42 123 59" fill="none" stroke="#7FCBEE" stroke-width="5.5" stroke-linecap="round" />';
    } else if (avatar === 'nadia') {
      frontHair =
        '<path d="M54 84 Q56 44 90 42 Q124 44 126 84" fill="none" stroke="#4A2C1D" stroke-width="2.5" />';
    }

    let brows = '';
    if (isRushed) {
      brows =
        '<line x1="68" y1="69" x2="81" y2="73" stroke="#4A2C1D" stroke-width="3" stroke-linecap="round" />' +
        '<line x1="112" y1="69" x2="99" y2="73" stroke="#4A2C1D" stroke-width="3" stroke-linecap="round" />';
    } else if (isSad) {
      brows =
        '<line x1="68" y1="74" x2="81" y2="70" stroke="#4A2C1D" stroke-width="2.8" stroke-linecap="round" />' +
        '<line x1="112" y1="74" x2="99" y2="70" stroke="#4A2C1D" stroke-width="2.8" stroke-linecap="round" />';
    } else if (isThinking) {
      brows =
        '<line x1="69" y1="71" x2="81" y2="71" stroke="#4A2C1D" stroke-width="2.8" stroke-linecap="round" />' +
        '<path d="M98 72 Q105 66 112 71" fill="none" stroke="#4A2C1D" stroke-width="2.8" stroke-linecap="round" />';
    } else {
      brows =
        '<path d="M68 72 Q75 68 81 71" fill="none" stroke="#4A2C1D" stroke-width="2.6" stroke-linecap="round" />' +
        '<path d="M99 71 Q105 68 112 72" fill="none" stroke="#4A2C1D" stroke-width="2.6" stroke-linecap="round" />';
    }

    const eyes = isHappy
      ? '<path d="M69 83 Q75 76 81 83" fill="none" stroke="#4A2C1D" stroke-width="3.2" stroke-linecap="round" />' +
        '<path d="M99 83 Q105 76 111 83" fill="none" stroke="#4A2C1D" stroke-width="3.2" stroke-linecap="round" />'
      : '<circle cx="75" cy="83" r="4.3" fill="#4A2C1D" />' +
        '<circle cx="76.5" cy="81.4" r="1.4" fill="#FFFFFF" />' +
        '<circle cx="105" cy="83" r="4.3" fill="#4A2C1D" />' +
        '<circle cx="106.5" cy="81.4" r="1.4" fill="#FFFFFF" />';

    const glasses =
      avatar === 'bima' || avatar === 'hendra'
        ? '<g fill="none" stroke="#4A2C1D" stroke-width="2.3">' +
          '<rect x="64" y="75" width="22" height="16" rx="6" />' +
          '<rect x="94" y="75" width="22" height="16" rx="6" />' +
          '<line x1="86" y1="82" x2="94" y2="82" />' +
          '</g>'
        : '';

    const mustache =
      avatar === 'hendra'
        ? '<path d="M77 97 Q90 92 103 97 Q96 102 90 99 Q84 102 77 97 Z" fill="#5A5552" stroke="#4A2C1D" stroke-width="1.5" />'
        : '';

    let mouth = '';
    if (isHappy) {
      mouth = '<path d="M78 100 Q90 116 102 100 Z" fill="#D95E5B" stroke="#4A2C1D" stroke-width="2.4" />';
    } else if (isSad) {
      mouth = '<path d="M80 108 Q90 99 100 108" fill="none" stroke="#4A2C1D" stroke-width="2.8" stroke-linecap="round" />';
    } else if (isRushed) {
      mouth = '<ellipse cx="90" cy="105" rx="5.5" ry="4" fill="#A64B46" stroke="#4A2C1D" stroke-width="2" />';
    } else if (isThinking) {
      mouth = '<path d="M83 105 Q91 103 97 106" fill="none" stroke="#4A2C1D" stroke-width="2.6" stroke-linecap="round" />';
    } else {
      mouth = '<path d="M80 101 Q90 110 100 101" fill="none" stroke="#4A2C1D" stroke-width="2.6" stroke-linecap="round" />';
    }

    let badge = '';
    if (isRushed) {
      badge =
        '<path d="M133 56 Q140 68 133 74 Q126 68 133 56 Z" fill="#7FCBEE" stroke="#4A2C1D" stroke-width="2" />';
    } else if (isThinking) {
      badge =
        '<g><circle cx="144" cy="40" r="14" fill="#FFF1B8" stroke="#4A2C1D" stroke-width="2.2" />' +
        '<text x="144" y="46" text-anchor="middle" fill="#4A2C1D" font-size="18" font-weight="800" font-family="Fredoka, sans-serif">?</text></g>';
    } else if (isHappy) {
      badge =
        '<g fill="#FEDA50" stroke="#4A2C1D" stroke-width="1.6">' +
        '<path d="M36 48 L39 56 L47 56 L41 61 L43 69 L36 64 L29 69 L31 61 L25 56 L33 56 Z" />' +
        '<path d="M144 40 L146 46 L152 46 L147 50 L149 56 L144 52 L139 56 L141 50 L136 46 L142 46 Z" />' +
        '</g>';
    }

    return (
      '<svg viewBox="0 0 180 210" class="lb-cash-avatar-svg' +
      (isMini ? ' is-mini' : '') +
      '" aria-hidden="true">' +
      hairBack +
      '<path d="M36 202 Q38 136 90 132 Q142 136 144 202 Z" fill="' +
      c.shirt +
      '" stroke="#4A2C1D" stroke-width="3.2" stroke-linejoin="round" />' +
      outfitDetail +
      '<rect x="79" y="114" width="22" height="24" rx="8" fill="' +
      c.skin +
      '" stroke="#4A2C1D" stroke-width="2.5" />' +
      ears +
      '<ellipse cx="90" cy="84" rx="37" ry="40" fill="' +
      c.skin +
      '" stroke="#4A2C1D" stroke-width="3.2" />' +
      frontHair +
      brows +
      eyes +
      glasses +
      '<ellipse cx="66" cy="94" rx="6" ry="3.5" fill="' +
      (isHappy ? '#F58A9A' : '#F4ABA2') +
      '" opacity="' +
      (isHappy ? '0.8' : '0.55') +
      '" />' +
      '<ellipse cx="114" cy="94" rx="6" ry="3.5" fill="' +
      (isHappy ? '#F58A9A' : '#F4ABA2') +
      '" opacity="' +
      (isHappy ? '0.8' : '0.55') +
      '" />' +
      mustache +
      mouth +
      badge +
      '</svg>'
    );
  }

  function bakeryStageHtml(innerHtml, mascotMood, ticketLabel) {
    let stripes = '';
    for (let i = 0; i < 12; i++) {
      stripes += '<div class="lb-cash-stripe ' + (i % 2 === 0 ? 'is-yellow' : 'is-cream') + '"></div>';
    }
    const mascotCls =
      mascotMood === 'cheer' ? ' is-cheer' : mascotMood === 'sympathy' ? ' is-sympathy' : '';
    const mascotText =
      mascotMood === 'cheer'
        ? 'Hebat!'
        : mascotMood === 'sympathy'
        ? 'Yuk cek lagi'
        : 'Siap bantu!';

    return (
      '<div class="lb-cash-stage">' +
      '<div class="lb-cash-awning">' +
      stripes +
      '</div>' +
      '<div class="lb-cash-wall">' +
      '<div class="lb-cash-lamp lb-cash-lamp-l"><div class="lb-cash-lamp-wire"></div><div class="lb-cash-lamp-shade"></div><div class="lb-cash-lamp-bulb"></div></div>' +
      '<div class="lb-cash-lamp lb-cash-lamp-r"><div class="lb-cash-lamp-wire"></div><div class="lb-cash-lamp-shade"></div><div class="lb-cash-lamp-bulb"></div></div>' +
      '<div class="lb-cash-menu-board"><strong>LEMON BREAD</strong><span>Tart · Bread · Lemon Drinks</span></div>' +
      '<div class="lb-cash-prop-coffee"><div class="lb-cash-coffee-body"><div class="lb-cash-coffee-bar"></div><div class="lb-cash-coffee-cup"></div></div><div class="lb-cash-jar"><div class="lb-cash-jar-fill"></div></div></div>' +
      '<div class="lb-cash-prop-pastry"><div class="lb-cash-pastry-case"><div class="lb-cash-pastry-tart"></div><div class="lb-cash-pastry-loaf"></div><div class="lb-cash-pastry-bun"></div></div><div class="lb-cash-pastry-base"></div></div>' +
      '<div class="lb-cash-stage-body">' +
      '<div class="lb-cash-stage-slot">' +
      innerHtml +
      '</div>' +
      '<div class="lb-cash-mascot' +
      mascotCls +
      '"><span class="lb-cash-mascot-tag">' +
      mascotText +
      '</span><img src="' +
      ASSET_BASE +
      'mascot.png" alt="Maskot Pinguin Lemon Bread" /></div>' +
      '</div>' +
      '<div class="lb-cash-counter">' +
      '<div class="lb-cash-counter-top"></div>' +
      '<div class="lb-cash-counter-front">' +
      '<span class="lb-cash-counter-label">' +
      svgIcon('store') +
      ' Meja Kasir Simulasi</span>' +
      '<span class="lb-cash-counter-pill' +
      (ticketLabel ? ' is-ticket' : '') +
      '">' +
      escapeHtml(ticketLabel || 'Harga Simulasi') +
      '</span>' +
      '</div></div></div></div>'
    );
  }

  function createSfxPlayer() {
    let ctx = null;
    let soundOn = true;
    let disposed = false;

    function ensureCtx() {
      if (disposed || typeof window === 'undefined') return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function tone(freq, dur, type, vol, delay) {
      if (!soundOn || disposed) return;
      try {
        const audio = ensureCtx();
        if (!audio) return;
        const start = audio.currentTime + (delay || 0);
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(vol || 0.05, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + (dur || 0.09));
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(start);
        osc.stop(start + (dur || 0.09) + 0.02);
      } catch (_err) {
        // Ignore audio errors on restricted browsers
      }
    }

    return {
      isOn: function () {
        return soundOn;
      },
      toggle: function () {
        soundOn = !soundOn;
        return soundOn;
      },
      play: function (kind) {
        if (!soundOn || disposed) return;
        if (kind === 'start') {
          tone(523.25, 0.12, 'triangle', 0.055, 0);
          tone(659.25, 0.12, 'triangle', 0.055, 0.08);
          tone(783.99, 0.18, 'triangle', 0.06, 0.16);
        } else if (kind === 'add') {
          tone(620, 0.07, 'sine', 0.045, 0);
          tone(820, 0.08, 'sine', 0.04, 0.03);
        } else if (kind === 'dec') {
          tone(420, 0.06, 'sine', 0.035, 0);
        } else if (kind === 'toggle') {
          tone(540, 0.06, 'triangle', 0.035, 0);
        } else if (kind === 'door') {
          tone(659.25, 0.14, 'sine', 0.045, 0);
          tone(880, 0.2, 'sine', 0.04, 0.1);
        } else if (kind === 'bell') {
          tone(1046.5, 0.28, 'sine', 0.055, 0);
          tone(1567.98, 0.22, 'sine', 0.025, 0.03);
        } else if (kind === 'perfect') {
          tone(523.25, 0.12, 'triangle', 0.06, 0);
          tone(659.25, 0.12, 'triangle', 0.06, 0.09);
          tone(783.99, 0.12, 'triangle', 0.06, 0.18);
          tone(1046.5, 0.25, 'triangle', 0.065, 0.27);
        } else if (kind === 'partial') {
          tone(523.25, 0.12, 'triangle', 0.05, 0);
          tone(587.33, 0.16, 'triangle', 0.05, 0.11);
        } else if (kind === 'wrong') {
          tone(311.13, 0.16, 'sawtooth', 0.028, 0);
          tone(261.63, 0.22, 'sawtooth', 0.025, 0.12);
        }
      },
      dispose: function () {
        disposed = true;
        if (ctx) {
          const toClose = ctx;
          ctx = null;
          if (typeof toClose.close === 'function') {
            toClose.close().catch(function () {});
          }
        }
      },
    };
  }

  window.mountLemonBreadCashierGame = function (containerEl) {
    if (!containerEl) {
      return { unmount: function () {} };
    }

    injectStyles();

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sfx = createSfxPlayer();
    let mounted = true;
    let tickIntervalId = null;
    let kitchenTimers = [];

    const state = {
      phase: 'lobby', // lobby | greeting | ordering | kitchen | result | summary
      customerIdx: 0,
      selectedRecId: null,
      activeCategory: 'Semua',
      cart: Object.create(null),
      serviceType: null,
      selectedNotes: [],
      paymentMethod: null,
      elapsedSec: 0,
      roundElapsedSec: 0,
      kitchenStage: 0,
      currentEval: null,
      history: [],
      bestScoreInfo: loadBestScore(),
      isNewBest: false,
    };

    const root = document.createElement('div');
    root.className = 'lb-cash-root';
    root.setAttribute('data-testid', 'cashier-game-embedded');
    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    function clearKitchenTimers() {
      for (let i = 0; i < kitchenTimers.length; i++) {
        window.clearTimeout(kitchenTimers[i]);
      }
      kitchenTimers = [];
    }

    function stopTick() {
      if (tickIntervalId !== null) {
        window.clearInterval(tickIntervalId);
        tickIntervalId = null;
      }
    }

    function syncTick() {
      const shouldRun = state.phase === 'greeting' || state.phase === 'ordering';
      if (shouldRun && tickIntervalId === null) {
        tickIntervalId = window.setInterval(function () {
          if (!mounted) return;
          state.elapsedSec += 1;
          updateTimerHud();
        }, 1000);
      } else if (!shouldRun) {
        stopTick();
      }
    }

    function getCustomer() {
      return CUSTOMER_SCENARIOS[state.customerIdx] || CUSTOMER_SCENARIOS[0];
    }

    function needsRecommendation(customer) {
      return Boolean(customer.recommendationOptions && customer.recommendationOptions.length > 0);
    }

    function getChosenRec(customer) {
      if (!needsRecommendation(customer) || !state.selectedRecId) return null;
      for (let i = 0; i < customer.recommendationOptions.length; i++) {
        if (customer.recommendationOptions[i].id === state.selectedRecId) {
          return customer.recommendationOptions[i];
        }
      }
      return null;
    }

    function getExpectedOrder(customer) {
      const rec = getChosenRec(customer);
      return {
        items: needsRecommendation(customer) ? (rec ? rec.items : []) : customer.items || [],
        serviceType: customer.serviceType,
        paymentMethod: customer.paymentMethod,
        notes: customer.notes || [],
      };
    }

    function getCartSummary() {
      const items = [];
      let total = 0;
      let count = 0;
      const keys = Object.keys(state.cart);
      for (let i = 0; i < keys.length; i++) {
        const pid = keys[i];
        const qty = state.cart[pid] || 0;
        if (qty <= 0) continue;
        const prod = getProductById(pid);
        const subtotal = (prod ? prod.price : 0) * qty;
        items.push({ productId: pid, qty: qty, product: prod, subtotal: subtotal });
        total += subtotal;
        count += qty;
      }
      return { items: items, total: total, count: count };
    }

    function getTotalScore() {
      let sum = 0;
      for (let i = 0; i < state.history.length; i++) {
        sum += state.history[i].score;
      }
      return sum;
    }

    function getMissingRequirements(cartCount) {
      const missing = [];
      if (cartCount === 0) missing.push('produk');
      if (!state.serviceType) missing.push('jenis layanan');
      if (!state.paymentMethod) missing.push('metode pembayaran');
      return missing;
    }

    function resetRoundDraft() {
      state.selectedRecId = null;
      state.activeCategory = 'Semua';
      state.cart = Object.create(null);
      state.serviceType = null;
      state.selectedNotes = [];
      state.paymentMethod = null;
      state.elapsedSec = 0;
      state.roundElapsedSec = 0;
      state.kitchenStage = 0;
      state.currentEval = null;
    }

    function updateTimerHud() {
      const customer = getCustomer();
      const shownSec =
        state.phase === 'kitchen' || state.phase === 'result'
          ? state.roundElapsedSec
          : state.elapsedSec;
      const ratio = Math.min(100, (shownSec / Math.max(1, customer.targetSec)) * 100);
      const isOver = shownSec > customer.targetSec;
      const isWarn = !isOver && shownSec >= customer.targetSec * 0.75;
      const toneCls = isOver ? ' is-over' : isWarn ? ' is-warn' : '';

      const numEl = root.querySelector('[data-lb-timer-num]');
      const fillEl = root.querySelector('[data-lb-timer-fill]');
      const iconEl = root.querySelector('[data-lb-timer-icon]');
      if (numEl) {
        numEl.textContent = formatClock(shownSec);
        numEl.className = toneCls.trim();
      }
      if (fillEl) {
        fillEl.style.width = ratio + '%';
        fillEl.className = 'lb-cash-timer-fill' + toneCls;
      }
      if (iconEl) {
        iconEl.className = 'lb-cash-timer-icon' + toneCls;
      }
    }

    function updateKitchenOverlay() {
      const titleEl = root.querySelector('[data-lb-kitchen-title]');
      const fillEl = root.querySelector('[data-lb-kitchen-fill]');
      const stepEls = root.querySelectorAll('[data-lb-kitchen-step]');
      if (titleEl) {
        if (state.kitchenStage === 0) titleEl.textContent = 'Pesanan Diteruskan ke Dapur Virtual';
        else if (state.kitchenStage === 1) titleEl.textContent = 'Sedang Disiapkan...';
        else titleEl.textContent = 'Siap Disajikan!';
      }
      if (fillEl) {
        fillEl.style.width =
          state.kitchenStage === 0 ? '35%' : state.kitchenStage === 1 ? '72%' : '100%';
      }
      for (let i = 0; i < stepEls.length; i++) {
        const idx = Number(stepEls[i].getAttribute('data-lb-kitchen-step'));
        stepEls[i].className = state.kitchenStage >= idx ? 'is-active' : '';
      }
    }

    function renderHeaderAndBadges() {
      const bestBadge = state.bestScoreInfo
        ? '<span class="lb-cash-badge lb-cash-badge-best">' +
          svgIcon('trophy') +
          'Rekor Pribadi: ' +
          escapeHtml(state.bestScoreInfo.score) +
          ' pts</span>'
        : '';

      return (
        '<div class="lb-cash-header">' +
        '<h3 class="lb-cash-title">Lemon Bread Cashier Experience</h3>' +
        '<p class="lb-cash-subtitle">Rasakan pengalaman menjadi kasir Lemon Bread. Layani pelanggan, terima pesanan, dan selesaikan transaksi dalam simulasi interaktif.</p>' +
        '</div>' +
        '<div class="lb-cash-badges">' +
        '<span class="lb-cash-badge lb-cash-badge-sim">' +
        svgIcon('sparkles') +
        'Simulasi Interaktif · Data Terpisah dari CRM</span>' +
        '<span class="lb-cash-badge lb-cash-badge-note">Harga &amp; omzet bersifat simulasi edukasi</span>' +
        bestBadge +
        '</div>'
      );
    }

    function renderLobby() {
      const inner =
        '<div class="lb-cash-lobby-row">' +
        customerAvatarSvg('rina', 'happy', true) +
        '<div class="lb-cash-lobby-banner">' +
        '<img src="' +
        ASSET_BASE +
        'mascot.png" alt="Maskot Pinguin Lemon Bread" />' +
        '<span>Shift Kasir Siap Dimulai!</span>' +
        '</div>' +
        customerAvatarSvg('bima', 'neutral', true) +
        '</div>';

      return (
        '<div class="lb-cash-card">' +
        bakeryStageHtml(inner, 'idle', null) +
        '<div class="lb-cash-lobby-stats">' +
        '<div class="lb-cash-stat-box"><p class="lb-cash-stat-label">Antrean</p><p class="lb-cash-stat-value">6 Pelanggan Unik</p></div>' +
        '<div class="lb-cash-stat-box"><p class="lb-cash-stat-label">Target Waktu</p><p class="lb-cash-stat-value">25-55 dtk / orang</p></div>' +
        '<div class="lb-cash-stat-box"><p class="lb-cash-stat-label">Katalog POS</p><p class="lb-cash-stat-value">8 Menu Simulasi</p></div>' +
        '<div class="lb-cash-stat-box"><p class="lb-cash-stat-label">Rekor Pribadi</p><p class="lb-cash-stat-value">' +
        (state.bestScoreInfo ? escapeHtml(state.bestScoreInfo.score) + ' pts' : 'Belum ada') +
        '</p></div>' +
        '</div>' +
        '<div class="lb-cash-lobby-foot">' +
        '<p class="lb-cash-lobby-desc">Perhatikan dialog pelanggan, berikan rekomendasi saat diminta, lalu input pesanan, layanan (<strong>Dine-In / Take-Away</strong>), catatan khusus, serta metode pembayaran di <strong>POS Virtual</strong>.</p>' +
        '<button type="button" class="lb-cash-btn-primary" data-action="start" data-testid="cashier-start-btn">' +
        svgIcon('play') +
        'Mulai Bermain</button>' +
        '</div></div>'
      );
    }

    function renderPosPanelHtml() {
      const cartSummary = getCartSummary();
      const missing = getMissingRequirements(cartSummary.count);
      const canConfirm = missing.length === 0;

      let catHtml = '';
      for (let i = 0; i < PRODUCT_CATEGORIES.length; i++) {
        const cat = PRODUCT_CATEGORIES[i];
        catHtml +=
          '<button type="button" class="lb-cash-cat-btn' +
          (state.activeCategory === cat ? ' is-active' : '') +
          '" data-action="cat" data-cat="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          '</button>';
      }

      let prodHtml = '';
      for (let i = 0; i < SIM_PRODUCTS.length; i++) {
        const p = SIM_PRODUCTS[i];
        if (state.activeCategory !== 'Semua' && p.category !== state.activeCategory) continue;
        const qty = state.cart[p.id] || 0;
        prodHtml +=
          '<div class="lb-cash-prod-card' +
          (qty > 0 ? ' is-in-cart' : '') +
          '">' +
          '<button type="button" class="lb-cash-prod-tap" data-action="add" data-pid="' +
          escapeHtml(p.id) +
          '" aria-label="Pilih ' +
          escapeHtml(p.name) +
          '">' +
          '<div class="lb-cash-prod-thumb">' +
          productIllustrationHtml(p) +
          '</div>' +
          '<span class="lb-cash-prod-name">' +
          escapeHtml(p.name) +
          '</span>' +
          '<span class="lb-cash-prod-price">' +
          escapeHtml(formatRupiah(p.price)) +
          '</span>' +
          '</button>' +
          '<div class="lb-cash-qty-row">' +
          '<button type="button" class="lb-cash-qty-btn is-dec" data-action="dec" data-pid="' +
          escapeHtml(p.id) +
          '" data-testid="pos-dec-' +
          escapeHtml(p.id) +
          '" aria-label="Kurangi ' +
          escapeHtml(p.name) +
          '"' +
          (qty === 0 ? ' disabled' : '') +
          '>-</button>' +
          '<span class="lb-cash-qty-val" data-testid="pos-qty-' +
          escapeHtml(p.id) +
          '">' +
          qty +
          '</span>' +
          '<button type="button" class="lb-cash-qty-btn is-add" data-action="add" data-pid="' +
          escapeHtml(p.id) +
          '" data-testid="pos-add-' +
          escapeHtml(p.id) +
          '" aria-label="Tambah ' +
          escapeHtml(p.name) +
          '">+</button>' +
          '</div></div>';
      }

      let cartHtml = '';
      if (cartSummary.items.length === 0) {
        cartHtml =
          '<p class="lb-cash-cart-empty">Belum ada item dipilih. Klik produk atau tombol + di atas.</p>';
      } else {
        cartHtml = '<ul class="lb-cash-cart-list">';
        for (let i = 0; i < cartSummary.items.length; i++) {
          const entry = cartSummary.items[i];
          cartHtml +=
            '<li class="lb-cash-cart-item"><span>' +
            entry.qty +
            '× ' +
            escapeHtml(entry.product ? entry.product.name : entry.productId) +
            '</span><span>' +
            escapeHtml(formatRupiah(entry.subtotal)) +
            '</span></li>';
        }
        cartHtml += '</ul>';
      }

      let serviceHtml = '';
      for (let i = 0; i < SERVICE_TYPES.length; i++) {
        const s = SERVICE_TYPES[i];
        const active = state.serviceType === s.id;
        serviceHtml +=
          '<button type="button" class="lb-cash-opt-btn' +
          (active ? ' is-service-active' : '') +
          '" data-action="service" data-service="' +
          escapeHtml(s.id) +
          '" data-testid="pos-service-' +
          escapeHtml(s.id) +
          '">' +
          svgIcon(s.id === 'dine-in' ? 'dine' : 'bag') +
          escapeHtml(s.label) +
          '</button>';
      }

      let notesHtml = '';
      for (let i = 0; i < SPECIAL_NOTES.length; i++) {
        const note = SPECIAL_NOTES[i];
        const active = state.selectedNotes.indexOf(note) !== -1;
        notesHtml +=
          '<button type="button" class="lb-cash-note-btn' +
          (active ? ' is-active' : '') +
          '" data-action="note" data-note="' +
          escapeHtml(note) +
          '" data-testid="pos-note-' +
          escapeHtml(noteSlug(note)) +
          '">' +
          (active ? svgIcon('check') : '') +
          escapeHtml(note) +
          '</button>';
      }

      let payHtml = '';
      for (let i = 0; i < PAYMENT_METHODS.length; i++) {
        const pm = PAYMENT_METHODS[i];
        const active = state.paymentMethod === pm.id;
        payHtml +=
          '<button type="button" class="lb-cash-opt-btn' +
          (active ? ' is-pay-active' : '') +
          '" data-action="pay" data-pay="' +
          escapeHtml(pm.id) +
          '" data-testid="pos-pay-' +
          escapeHtml(pm.id) +
          '">' +
          svgIcon(pm.id) +
          escapeHtml(pm.label) +
          '</button>';
      }

      return (
        '<div class="lb-cash-card lb-cash-pos">' +
        '<div class="lb-cash-pos-head">' +
        '<div><h3>POS Virtual</h3><p>Simulasi Kasir · Harga bukan data CRM asli</p></div>' +
        '<span class="lb-cash-item-pill">' +
        cartSummary.count +
        ' item</span>' +
        '</div>' +
        '<div class="lb-cash-cats">' +
        catHtml +
        '</div>' +
        '<div class="lb-cash-products" data-lb-pos-scroll>' +
        prodHtml +
        '</div>' +
        '<div class="lb-cash-cart">' +
        '<div class="lb-cash-cart-head"><span class="lb-cash-section-kicker" style="margin:0;">Keranjang Pesanan</span>' +
        (cartSummary.count > 0
          ? '<button type="button" class="lb-cash-clear-btn" data-action="clear-cart">Kosongkan</button>'
          : '') +
        '</div>' +
        cartHtml +
        '</div>' +
        '<div><p class="lb-cash-section-kicker">Jenis Layanan</p><div class="lb-cash-opt-grid">' +
        serviceHtml +
        '</div></div>' +
        '<div><p class="lb-cash-section-kicker">Catatan Khusus (Opsional)</p><div class="lb-cash-notes">' +
        notesHtml +
        '</div></div>' +
        '<div><p class="lb-cash-section-kicker">Metode Pembayaran</p><div class="lb-cash-opt-grid">' +
        payHtml +
        '</div></div>' +
        '<div class="lb-cash-pos-foot">' +
        '<div class="lb-cash-total-row"><span>Total Simulasi</span><strong>' +
        escapeHtml(formatRupiah(cartSummary.total)) +
        '</strong></div>' +
        '<button type="button" class="lb-cash-btn-primary lb-cash-btn-full" data-action="confirm" data-testid="cashier-confirm-btn"' +
        (canConfirm ? '' : ' disabled') +
        '>' +
        svgIcon('check-circle') +
        'Konfirmasi Transaksi</button>' +
        (!canConfirm
          ? '<p class="lb-cash-missing-hint">Lengkapi dulu: ' +
            escapeHtml(missing.join(', ')) +
            '.</p>'
          : '') +
        '</div></div>'
      );
    }

    function renderActiveGame() {
      const customer = getCustomer();
      const needsRec = needsRecommendation(customer);
      const chosenRec = getChosenRec(customer);
      const ticketNumber = '#SIM-0' + (state.customerIdx + 1);

      let avatarMood = customer.initialMood;
      let mascotMood = 'idle';
      if (state.phase === 'result' && state.currentEval) {
        avatarMood =
          state.currentEval.status === 'perfect'
            ? 'happy'
            : state.currentEval.status === 'partial'
            ? 'neutral'
            : 'sad';
        mascotMood = state.currentEval.status === 'perfect' ? 'cheer' : 'sympathy';
      } else if (state.phase === 'kitchen') {
        avatarMood = 'neutral';
        mascotMood = 'cheer';
      } else if (needsRec && chosenRec) {
        avatarMood = 'happy';
      }

      let speechText = customer.greeting;
      if (state.phase === 'result' && state.currentEval) {
        if (state.currentEval.status === 'perfect') speechText = customer.reactions.perfect;
        else if (state.currentEval.status === 'partial') speechText = customer.reactions.good;
        else speechText = customer.reactions.wrong;
      } else if (needsRec && chosenRec) {
        speechText = chosenRec.customerReply;
      }

      const shownSec =
        state.phase === 'kitchen' || state.phase === 'result'
          ? state.roundElapsedSec
          : state.elapsedSec;
      const ratio = Math.min(100, (shownSec / Math.max(1, customer.targetSec)) * 100);
      const isOver = shownSec > customer.targetSec;
      const isWarn = !isOver && shownSec >= customer.targetSec * 0.75;
      const toneCls = isOver ? ' is-over' : isWarn ? ' is-warn' : '';

      const hud =
        '<div class="lb-cash-card lb-cash-hud">' +
        '<div class="lb-cash-hud-left">' +
        '<span class="lb-cash-hud-counter">Pelanggan ' +
        (state.customerIdx + 1) +
        ' / ' +
        CUSTOMER_SCENARIOS.length +
        '</span>' +
        '<span class="lb-cash-hud-arch">' +
        escapeHtml(customer.archetype) +
        '</span>' +
        '<span class="lb-cash-hud-score">' +
        svgIcon('trophy') +
        'Skor: ' +
        getTotalScore() +
        '</span>' +
        '</div>' +
        '<div class="lb-cash-hud-right">' +
        '<div class="lb-cash-timer-wrap">' +
        '<span class="lb-cash-timer-icon' +
        toneCls +
        '" data-lb-timer-icon>' +
        svgIcon('clock') +
        '</span>' +
        '<div class="lb-cash-timer-meta">' +
        '<div class="lb-cash-timer-nums"><span class="' +
        toneCls.trim() +
        '" data-lb-timer-num>' +
        formatClock(shownSec) +
        '</span><span class="lb-cash-timer-target">/ ' +
        customer.targetSec +
        's</span></div>' +
        '<div class="lb-cash-timer-track"><div class="lb-cash-timer-fill' +
        toneCls +
        '" data-lb-timer-fill style="width:' +
        ratio +
        '%;"></div></div>' +
        '</div></div>' +
        '<button type="button" class="lb-cash-btn-secondary" data-action="sound" aria-label="' +
        (sfx.isOn() ? 'Matikan suara' : 'Nyalakan suara') +
        '">' +
        svgIcon(sfx.isOn() ? 'vol-on' : 'vol-off') +
        (sfx.isOn() ? 'Suara On' : 'Mute') +
        '</button>' +
        '<button type="button" class="lb-cash-btn-secondary" data-action="lobby" aria-label="Ulangi simulasi">' +
        svgIcon('reset') +
        'Ulangi</button>' +
        '</div></div>';

      const kitchenOverlay =
        state.phase === 'kitchen'
          ? '<div class="lb-cash-kitchen-overlay">' +
            '<div class="lb-cash-kitchen-icon">' +
            svgIcon('chef') +
            '</div>' +
            '<span class="lb-cash-kitchen-ticket">Tiket ' +
            escapeHtml(ticketNumber) +
            '</span>' +
            '<p class="lb-cash-kitchen-title" data-lb-kitchen-title>Pesanan Diteruskan ke Dapur Virtual</p>' +
            '<div class="lb-cash-kitchen-bar">' +
            '<div class="lb-cash-kitchen-track"><div class="lb-cash-kitchen-fill" data-lb-kitchen-fill style="width:35%;"></div></div>' +
            '<div class="lb-cash-kitchen-steps">' +
            '<span class="is-active" data-lb-kitchen-step="0">Diteruskan</span>' +
            '<span data-lb-kitchen-step="1">Disiapkan</span>' +
            '<span data-lb-kitchen-step="2">Siap!</span>' +
            '</div></div></div>'
          : '';

      let recHtml = '';
      if (needsRec && state.phase === 'greeting') {
        let cards = '';
        for (let i = 0; i < customer.recommendationOptions.length; i++) {
          const opt = customer.recommendationOptions[i];
          const selected = state.selectedRecId === opt.id;
          cards +=
            '<button type="button" class="lb-cash-rec-btn' +
            (selected ? ' is-selected' : '') +
            '" data-action="rec" data-rec-id="' +
            escapeHtml(opt.id) +
            '" data-testid="rec-opt-' +
            escapeHtml(opt.id) +
            '">' +
            '<div class="lb-cash-rec-top"><span class="lb-cash-rec-title">' +
            escapeHtml(opt.label) +
            '</span>' +
            (opt.isSignature ? '<span class="lb-cash-sig-tag">Signature</span>' : '') +
            '</div>' +
            '<span class="lb-cash-rec-summary">' +
            escapeHtml(opt.summary) +
            '</span>' +
            '<span class="lb-cash-rec-bonus">Bonus Rekomendasi +' +
            opt.bonusPts +
            ' pts</span>' +
            '</button>';
        }
        recHtml =
          '<div class="lb-cash-rec-wrap">' +
          '<p class="lb-cash-section-kicker">Pilih rekomendasi untuk ' +
          escapeHtml(customer.name) +
          ':</p>' +
          '<div class="lb-cash-rec-grid">' +
          cards +
          '</div></div>';
      }

      const openPosCta =
        state.phase === 'greeting'
          ? '<div class="lb-cash-cta-row">' +
            '<p class="lb-cash-cta-hint">' +
            (needsRec && !chosenRec
              ? 'Pilih salah satu rekomendasi terlebih dahulu sebelum membuka POS.'
              : 'Sudah paham pesanannya? Buka POS Virtual untuk menginput transaksi.') +
            '</p>' +
            '<button type="button" class="lb-cash-btn-primary" data-action="open-pos" data-testid="cashier-open-pos-btn"' +
            (needsRec && !chosenRec ? ' disabled' : '') +
            '>Buka POS Virtual ' +
            svgIcon('arrow') +
            '</button></div>'
          : '';

      const leftCol =
        '<div class="lb-cash-col">' +
        '<div class="lb-cash-stage-wrap">' +
        bakeryStageHtml(
          customerAvatarSvg(customer.avatar, avatarMood, false),
          mascotMood,
          state.phase === 'kitchen' || state.phase === 'result' ? ticketNumber : null
        ) +
        kitchenOverlay +
        '</div>' +
        '<div class="lb-cash-card">' +
        '<div class="lb-cash-speech-head">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<span class="lb-cash-cust-name">' +
        escapeHtml(customer.name) +
        '</span>' +
        '<span class="lb-cash-arch-pill">' +
        escapeHtml(customer.archetype) +
        '</span></div>' +
        (state.phase === 'ordering'
          ? '<span class="lb-cash-pos-open-pill">POS Virtual Terbuka</span>'
          : '') +
        '</div>' +
        '<p class="lb-cash-speech-text">&ldquo;' +
        escapeHtml(speechText) +
        '&rdquo;</p>' +
        recHtml +
        openPosCta +
        '</div></div>';

      let rightCol = '';
      if (state.phase === 'greeting') {
        rightCol =
          '<div class="lb-cash-card lb-cash-placeholder">' +
          '<div class="lb-cash-placeholder-icon">' +
          svgIcon('bag') +
          '</div>' +
          '<h3>POS Virtual Siap Digunakan</h3>' +
          '<p>Dengarkan pesanan <strong>' +
          escapeHtml(customer.name) +
          '</strong>, lalu tekan <strong>Buka POS Virtual</strong> untuk mulai mencatat.</p>' +
          '<div class="lb-cash-checklist">' +
          '<strong>Checklist Kasir:</strong>' +
          '<div>&bull; Pilih produk &amp; jumlah yang tepat</div>' +
          '<div>&bull; Tentukan Dine-In atau Take-Away</div>' +
          '<div>&bull; Tambahkan catatan khusus bila diminta</div>' +
          '<div>&bull; Pilih metode pembayaran yang sesuai</div>' +
          '</div></div>';
      } else if (state.phase === 'ordering') {
        rightCol = renderPosPanelHtml();
      } else if (state.phase === 'kitchen') {
        const summary = getCartSummary();
        let listHtml = '';
        for (let i = 0; i < summary.items.length; i++) {
          const entry = summary.items[i];
          listHtml +=
            '<li><span>' +
            entry.qty +
            '× ' +
            escapeHtml(entry.product ? entry.product.name : entry.productId) +
            '</span><span style="color:var(--ink-mute);">' +
            escapeHtml(formatRupiah(entry.subtotal)) +
            '</span></li>';
        }
        rightCol =
          '<div class="lb-cash-card lb-cash-ticket">' +
          '<div class="lb-cash-ticket-head"><span>Tiket Dapur Virtual</span><span class="lb-cash-ticket-no">' +
          escapeHtml(ticketNumber) +
          '</span></div>' +
          '<ul class="lb-cash-ticket-list">' +
          listHtml +
          '</ul>' +
          '<div class="lb-cash-ticket-meta">' +
          '<p>Layanan: ' +
          escapeHtml(getServiceLabel(state.serviceType)) +
          '</p>' +
          '<p>Pembayaran: ' +
          escapeHtml(getPaymentLabel(state.paymentMethod)) +
          '</p>' +
          (state.selectedNotes.length > 0
            ? '<p>Catatan: ' + escapeHtml(state.selectedNotes.join(', ')) + '</p>'
            : '') +
          '</div></div>';
      } else if (state.phase === 'result' && state.currentEval) {
        const ev = state.currentEval;
        const statusLabel =
          ev.status === 'perfect'
            ? 'Sempurna!'
            : ev.status === 'partial'
            ? 'Perlu Perbaikan'
            : 'Ada Ketidaksesuaian';
        const statusIcon =
          ev.status === 'perfect' ? 'check-circle' : ev.status === 'partial' ? 'warn' : 'x-circle';
        let starsHtml = '';
        for (let i = 0; i < 5; i++) {
          starsHtml +=
            '<span class="' +
            (i < ev.satisfactionStars ? 'lb-cash-star-on' : 'lb-cash-star-off') +
            '" aria-hidden="true">&#9733;</span>';
        }
        let fbHtml = '';
        for (let i = 0; i < ev.feedbackList.length; i++) {
          const fb = ev.feedbackList[i];
          const cls = fb.type === 'ok' ? 'is-ok' : fb.type === 'warn' ? 'is-warn' : 'is-error';
          const icon = fb.type === 'ok' ? 'check-circle' : fb.type === 'warn' ? 'warn' : 'x-circle';
          fbHtml +=
            '<div class="lb-cash-fb-row ' +
            cls +
            '"><span class="lb-cash-fb-dot">' +
            svgIcon(icon) +
            '</span><span>' +
            escapeHtml(fb.text) +
            '</span></div>';
        }
        rightCol =
          '<div class="lb-cash-card lb-cash-eval">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span class="lb-cash-status-pill is-' +
          escapeHtml(ev.status) +
          '">' +
          svgIcon(statusIcon) +
          statusLabel +
          '</span>' +
          '<span style="font-size:0.75rem;font-weight:800;color:var(--ink-mute);">' +
          escapeHtml(ticketNumber) +
          '</span></div>' +
          '<div class="lb-cash-metrics-grid">' +
          '<div class="lb-cash-metric"><p class="lb-cash-metric-label">Waktu Pelayanan</p><p class="lb-cash-metric-val">' +
          ev.elapsedSec +
          ' dtk</p><p class="lb-cash-metric-sub">Target ' +
          ev.targetSec +
          ' dtk</p></div>' +
          '<div class="lb-cash-metric"><p class="lb-cash-metric-label">Ketepatan</p><p class="lb-cash-metric-val">' +
          ev.accuracyPct +
          '%</p><p class="lb-cash-metric-sub">Akurasi pesanan</p></div>' +
          '<div class="lb-cash-metric"><p class="lb-cash-metric-label">Kepuasan</p><div class="lb-cash-stars" aria-label="' +
          ev.satisfactionStars +
          ' dari 5 bintang">' +
          starsHtml +
          '</div><p class="lb-cash-metric-sub">' +
          ev.satisfactionPct +
          '%</p></div>' +
          '<div class="lb-cash-metric is-score"><p class="lb-cash-metric-label">Skor Ronde</p><p class="lb-cash-metric-val">+' +
          ev.score +
          ' pts</p>' +
          (ev.recBonus > 0
            ? '<p class="lb-cash-metric-sub">Bonus rekom +' + ev.recBonus + '</p>'
            : '') +
          '</div></div>' +
          '<div class="lb-cash-feedback"><p class="lb-cash-section-kicker" style="margin:0;">Rincian Evaluasi Transaksi</p>' +
          fbHtml +
          '</div>' +
          '<button type="button" class="lb-cash-btn-primary lb-cash-btn-full" data-action="next" data-testid="cashier-next-btn">' +
          (state.customerIdx + 1 < CUSTOMER_SCENARIOS.length
            ? 'Pelanggan Berikutnya &rarr;'
            : 'Lihat Ringkasan Shift') +
          '</button></div>';
      }

      return hud + '<div class="lb-cash-main-grid">' + leftCol + '<div class="lb-cash-col">' + rightCol + '</div></div>';
    }

    function renderSummary() {
      const count = state.history.length;
      let totalScore = 0;
      let sumAcc = 0;
      let sumTime = 0;
      let sumSat = 0;
      let totalRev = 0;
      for (let i = 0; i < count; i++) {
        totalScore += state.history[i].score;
        sumAcc += state.history[i].accuracyPct;
        sumTime += state.history[i].elapsedSec;
        sumSat += state.history[i].satisfactionPct;
        totalRev += state.history[i].submittedTotal || 0;
      }
      const avgAcc = count > 0 ? Math.round(sumAcc / count) : 0;
      const avgTime = count > 0 ? Math.round(sumTime / count) : 0;
      const avgSat = count > 0 ? Math.round(sumSat / count) : 0;
      const gradeInfo = getShiftGrade(avgAcc);

      let recapHtml = '';
      for (let i = 0; i < count; i++) {
        const h = state.history[i];
        const statusTxt =
          h.status === 'perfect' ? 'Sempurna' : h.status === 'partial' ? 'Perbaikan' : 'Selisih';
        recapHtml +=
          '<div class="lb-cash-recap-card">' +
          '<div class="lb-cash-recap-head">' +
          '<div><p class="lb-cash-recap-name">' +
          (i + 1) +
          '. ' +
          escapeHtml(h.customerName) +
          '</p><p class="lb-cash-recap-arch">' +
          escapeHtml(h.archetype) +
          '</p></div>' +
          '<span class="lb-cash-status-pill is-' +
          escapeHtml(h.status) +
          '" style="padding:3px 8px;font-size:0.66rem;border-width:1px;">' +
          statusTxt +
          '</span></div>' +
          '<div class="lb-cash-recap-foot"><span>' +
          h.accuracyPct +
          '% · ' +
          h.elapsedSec +
          's</span><span>+' +
          h.score +
          ' pts</span></div></div>';
      }

      return (
        '<div class="lb-cash-card">' +
        '<div class="lb-cash-summary-top">' +
        '<div class="lb-cash-grade-group">' +
        '<div class="lb-cash-grade-box ' +
        gradeInfo.cls +
        '"><small>Grade</small><strong>' +
        gradeInfo.grade +
        '</strong></div>' +
        '<div><p class="lb-cash-section-kicker" style="margin:0;">Ringkasan Shift Selesai</p>' +
        '<h3 class="lb-cash-summary-title">' +
        escapeHtml(gradeInfo.label) +
        '</h3>' +
        '<p class="lb-cash-summary-desc">Semua 6 pelanggan telah dilayani. Hasil ini bersifat simulasi dan tidak masuk CRM.</p></div>' +
        '</div>' +
        '<div class="lb-cash-best-card">' +
        svgIcon('award') +
        '<div><small>' +
        (state.isNewBest ? 'Rekor Baru!' : 'Rekor Pribadi') +
        '</small><strong>' +
        (state.bestScoreInfo ? escapeHtml(state.bestScoreInfo.score) : totalScore) +
        ' pts</strong></div>' +
        '</div></div>' +
        '<div class="lb-cash-kpi-grid">' +
        '<div class="lb-cash-kpi is-lemon"><small>Total Skor</small><strong>' +
        totalScore +
        '</strong></div>' +
        '<div class="lb-cash-kpi"><small>Rata-rata Ketepatan</small><strong>' +
        avgAcc +
        '%</strong></div>' +
        '<div class="lb-cash-kpi"><small>Rata-rata Waktu</small><strong>' +
        avgTime +
        ' dtk</strong></div>' +
        '<div class="lb-cash-kpi"><small>Rata-rata Kepuasan</small><strong>' +
        avgSat +
        '%</strong></div>' +
        '<div class="lb-cash-kpi is-ice"><small>Omzet Simulasi</small><strong>' +
        escapeHtml(formatRupiah(totalRev)) +
        '</strong><span>Simulasi · tidak masuk CRM</span></div>' +
        '</div>' +
        '<h4 class="lb-cash-recap-title">Rekap Per Pelanggan</h4>' +
        '<div class="lb-cash-recap-grid">' +
        recapHtml +
        '</div>' +
        '<div class="lb-cash-summary-actions">' +
        '<button type="button" class="lb-cash-btn-secondary" data-action="lobby">' +
        svgIcon('store') +
        'Kembali ke Lobby</button>' +
        '<button type="button" class="lb-cash-btn-primary" data-action="start" data-testid="cashier-replay-btn">' +
        svgIcon('reset') +
        'Main Lagi</button>' +
        '</div></div>'
      );
    }

    function render() {
      if (!mounted) return;
      const oldPosScroll = root.querySelector('[data-lb-pos-scroll]');
      const prevScrollTop = oldPosScroll ? oldPosScroll.scrollTop : 0;

      let bodyHtml = '';
      if (state.phase === 'lobby') bodyHtml = renderLobby();
      else if (state.phase === 'summary') bodyHtml = renderSummary();
      else bodyHtml = renderActiveGame();

      root.innerHTML = renderHeaderAndBadges() + bodyHtml;

      const newPosScroll = root.querySelector('[data-lb-pos-scroll]');
      if (newPosScroll && prevScrollTop > 0) {
        newPosScroll.scrollTop = prevScrollTop;
      }

      syncTick();
    }

    function refreshPosColumn() {
      const oldPosScroll = root.querySelector('[data-lb-pos-scroll]');
      const prevScrollTop = oldPosScroll ? oldPosScroll.scrollTop : 0;
      const posEl = root.querySelector('.lb-cash-pos');
      if (!posEl || !posEl.parentElement) {
        render();
        return;
      }
      posEl.parentElement.innerHTML = renderPosPanelHtml();
      const newPosScroll = root.querySelector('[data-lb-pos-scroll]');
      if (newPosScroll && prevScrollTop > 0) {
        newPosScroll.scrollTop = prevScrollTop;
      }
    }

    function handleStart() {
      clearKitchenTimers();
      sfx.play('start');
      state.history = [];
      state.isNewBest = false;
      state.customerIdx = 0;
      resetRoundDraft();
      state.phase = 'greeting';
      render();
    }

    function handleLobby() {
      clearKitchenTimers();
      resetRoundDraft();
      state.history = [];
      state.isNewBest = false;
      state.customerIdx = 0;
      state.phase = 'lobby';
      render();
    }

    function handleConfirm() {
      const cartSummary = getCartSummary();
      if (getMissingRequirements(cartSummary.count).length > 0) return;

      clearKitchenTimers();
      const customer = getCustomer();
      const expected = getExpectedOrder(customer);
      const frozenElapsed = state.elapsedSec;
      state.roundElapsedSec = frozenElapsed;

      const submittedItems = [];
      for (let i = 0; i < cartSummary.items.length; i++) {
        submittedItems.push({
          productId: cartSummary.items[i].productId,
          qty: cartSummary.items[i].qty,
        });
      }

      const submitted = {
        items: submittedItems,
        serviceType: state.serviceType,
        paymentMethod: state.paymentMethod,
        notes: state.selectedNotes.slice(),
      };

      const rec = getChosenRec(customer);
      const bonusPts = needsRecommendation(customer) && rec ? rec.bonusPts || 0 : 0;
      const evaluation = evaluateOrder(
        expected,
        submitted,
        frozenElapsed,
        customer.targetSec,
        bonusPts
      );

      let expectedTotal = 0;
      const expItems = expected.items || [];
      for (let i = 0; i < expItems.length; i++) {
        const prod = getProductById(expItems[i].productId);
        expectedTotal += (prod ? prod.price : 0) * expItems[i].qty;
      }

      const record = {
        customerId: customer.id,
        customerName: customer.name,
        archetype: customer.archetype,
        elapsedSec: frozenElapsed,
        targetSec: customer.targetSec,
        expectedTotal: expectedTotal,
        submittedTotal: cartSummary.total,
        status: evaluation.status,
        isPerfect: evaluation.isPerfect,
        accuracyPct: evaluation.accuracyPct,
        satisfactionStars: evaluation.satisfactionStars,
        satisfactionPct: evaluation.satisfactionPct,
        score: evaluation.score,
        speedBonus: evaluation.speedBonus,
        recBonus: evaluation.recBonus,
        feedbackList: evaluation.feedbackList,
        chosenRecLabel: rec ? rec.label : null,
      };

      state.currentEval = record;
      state.kitchenStage = 0;
      state.phase = 'kitchen';
      sfx.play('toggle');
      render();

      const step1Ms = prefersReduced ? 120 : 620;
      const step2Ms = prefersReduced ? 220 : 1260;
      const finishMs = prefersReduced ? 320 : 1850;

      kitchenTimers = [
        window.setTimeout(function () {
          if (!mounted) return;
          state.kitchenStage = 1;
          updateKitchenOverlay();
        }, step1Ms),
        window.setTimeout(function () {
          if (!mounted) return;
          state.kitchenStage = 2;
          updateKitchenOverlay();
          sfx.play('bell');
        }, step2Ms),
        window.setTimeout(function () {
          if (!mounted) return;
          state.history.push(record);
          state.phase = 'result';
          if (evaluation.status === 'perfect') sfx.play('perfect');
          else if (evaluation.status === 'partial') sfx.play('partial');
          else sfx.play('wrong');
          render();
        }, finishMs),
      ];
    }

    function handleNext() {
      clearKitchenTimers();
      if (state.customerIdx + 1 < CUSTOMER_SCENARIOS.length) {
        state.customerIdx += 1;
        resetRoundDraft();
        state.phase = 'greeting';
        sfx.play('door');
        render();
        return;
      }

      const finalScore = getTotalScore();
      let sumAcc = 0;
      for (let i = 0; i < state.history.length; i++) {
        sumAcc += state.history[i].accuracyPct;
      }
      const avgAcc = state.history.length > 0 ? Math.round(sumAcc / state.history.length) : 0;
      const gradeInfo = getShiftGrade(avgAcc);
      const newEntry = {
        score: finalScore,
        grade: gradeInfo.grade,
        avgAccuracy: avgAcc,
        savedAt: new Date().toISOString(),
      };
      const beaten = saveBestScore(newEntry);
      if (beaten) {
        state.bestScoreInfo = newEntry;
        state.isNewBest = true;
      } else {
        state.bestScoreInfo = loadBestScore();
        state.isNewBest = false;
      }
      sfx.play('perfect');
      state.phase = 'summary';
      render();
    }

    function onRootClick(ev) {
      if (!mounted) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (!btn || !root.contains(btn) || btn.disabled) return;

      const action = btn.getAttribute('data-action');
      if (action === 'start') {
        handleStart();
      } else if (action === 'lobby') {
        handleLobby();
      } else if (action === 'sound') {
        sfx.toggle();
        btn.innerHTML =
          svgIcon(sfx.isOn() ? 'vol-on' : 'vol-off') + (sfx.isOn() ? 'Suara On' : 'Mute');
        btn.setAttribute('aria-label', sfx.isOn() ? 'Matikan suara' : 'Nyalakan suara');
      } else if (action === 'rec') {
        sfx.play('toggle');
        state.selectedRecId = btn.getAttribute('data-rec-id');
        render();
      } else if (action === 'open-pos') {
        const customer = getCustomer();
        if (needsRecommendation(customer) && !getChosenRec(customer)) return;
        sfx.play('toggle');
        state.phase = 'ordering';
        render();
      } else if (action === 'cat') {
        state.activeCategory = btn.getAttribute('data-cat') || 'Semua';
        refreshPosColumn();
      } else if (action === 'add') {
        const pid = btn.getAttribute('data-pid');
        if (!pid) return;
        sfx.play('add');
        state.cart[pid] = (state.cart[pid] || 0) + 1;
        refreshPosColumn();
      } else if (action === 'dec') {
        const pid = btn.getAttribute('data-pid');
        if (!pid) return;
        sfx.play('dec');
        const nextQty = (state.cart[pid] || 0) - 1;
        if (nextQty <= 0) delete state.cart[pid];
        else state.cart[pid] = nextQty;
        refreshPosColumn();
      } else if (action === 'clear-cart') {
        state.cart = Object.create(null);
        refreshPosColumn();
      } else if (action === 'service') {
        sfx.play('toggle');
        state.serviceType = btn.getAttribute('data-service');
        refreshPosColumn();
      } else if (action === 'note') {
        const note = btn.getAttribute('data-note');
        if (!note) return;
        sfx.play('toggle');
        const idx = state.selectedNotes.indexOf(note);
        if (idx === -1) state.selectedNotes.push(note);
        else state.selectedNotes.splice(idx, 1);
        refreshPosColumn();
      } else if (action === 'pay') {
        sfx.play('toggle');
        state.paymentMethod = btn.getAttribute('data-pay');
        refreshPosColumn();
      } else if (action === 'confirm') {
        handleConfirm();
      } else if (action === 'next') {
        handleNext();
      }
    }

    root.addEventListener('click', onRootClick);
    render();

    return {
      unmount: function () {
        if (!mounted) return;
        mounted = false;
        stopTick();
        clearKitchenTimers();
        root.removeEventListener('click', onRootClick);
        sfx.dispose();
        containerEl.innerHTML = '';
      },
    };
  };
})();
