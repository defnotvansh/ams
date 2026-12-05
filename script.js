const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwgDRWnaZVkC2vPeDlCOCNJjvahfUdmxb7WjHS6Y3f_oIOUN9a8sui39UFb50Jl3LmJ/exec';
const SHOP_PHONE = '+91 82879 15724';
const SHOP_MAP_QUERY = 'Ambey Machinery Store,Rithala ,New Delhi';

const UPI_ACCOUNTS = [
  { label: 'UPI QR 1', upiId: 'vnnshzx@upi', files: ['upi-qr-1.png', 'upi-qr-1.jpg'] },
  { label: 'UPI QR 2', upiId: '8287915724@ptyes', files: ['upi-qr-2.png', 'upi-qr-2.jpg'] }
];

const STORAGE_DRAFT_KEY = 'ams_draft_order_v1';
const STORAGE_LAST_KEY = 'ams_last_order_v1';
const STORAGE_VIEW_KEY = 'ams_active_view_v1';
const STORAGE_LANG_KEY = 'ams_lang_v1';

const TEXT = {
  en: {
    top_gst: 'GST Billing Available',
    shop_name: 'Ambey Machinery Store',
    shop_sub: 'Hardware, Bearings, Lift Parts & Tools',
    nav_stock: 'What We Sale',
    nav_visit: 'Shop Location',
    nav_order_here: 'Order Here',
    nav_checkout: 'Review Order',
    shop_stamp: 'DIRECT COUNTER • SPARES & HARDWARE',
    hero_title: 'Send your machinery or hardware order by photo, voice note, or text.',
    hero_desc: 'Snap a photo of the part, record a quick voice note, or type what you need. Review message before adding, and confirm your order.',
    btn_photo: 'Upload Part Photo',
    btn_voice: 'Record Voice Note',
    btn_upi_qr: 'Show UPI QR',
    btn_call: 'Call Shop',
    btn_map: 'Shop Location Pin',
    fact1_t: 'Photo / Voice',
    fact1_s: 'Easy part matching',
    fact2_t: 'Pickup / Delivery',
    fact2_s: 'Choose on next step',
    fact3_t: 'Pay at Counter',
    fact3_s: 'Call back confirmation',
    desk_title: 'AMS Order Counter',
    desk_sub: 'Check every text, voice note, or photo before adding',
    rec_listening: 'Recording voice note...',
    rec_stop: 'Stop & Check',
    verify_heading: 'Check before adding',
    verify_cancel: 'Cancel',
    input_ph: 'Type what you need...',
    btn_send: 'Send',
    proceed_btn: 'Proceed to Review Order →',
    how_h: 'How ordering works',
    how_p: 'Built for mechanics, lift technicians, contractors, and shop owners.',
    step1_n: 'Step 1',
    step1_t: 'Send photo, voice, or text',
    step1_p: 'Upload a picture of your old part, record a voice note, or type your list. You will check each entry before adding it.',
    step2_n: 'Step 2',
    step2_t: 'Review & choose pickup or delivery',
    step2_p: 'Review all your items, remove anything extra, and select Shop Pickup or Delivery.',
    step3_n: 'Step 3',
    step3_t: 'Pay at Counter & get a call back',
    step3_p: 'Enter your name and phone number, click Pay at Counter, and our team will call you shortly.',
    stock_h: 'Material we keep in stock',
    stock_p: 'Send us the part photo, number, or size in the order counter above.',
    d1_t: 'Bearings, V-Belts & Pulleys',
    d1_p: 'Ball bearings, pillow blocks, V-belts, cast iron pulleys, chains, oil seals.',
    d2_t: 'Nuts, Bolts & Fasteners',
    d2_p: 'HT & SS hex bolts, allen screws, anchor fasteners, threaded rods, washers.',
    d3_t: 'Lift & Elevator Parts',
    d3_p: 'Wire ropes, guide shoes, limit switches, lift rollers, push buttons, door locks, pulleys.',
    d4_t: 'Power Tools & Blades',
    d4_p: 'Angle grinders, drill machines, cutting wheels, drill bits, welding rods.',
    d5_t: 'Motors, Pumps & Electricals',
    d5_p: 'Electric motors, starters, capacitors, cables, MCBs, contactors.',
    d6_t: 'Oils, Sealants & Hardware',
    d6_p: 'Machine oil, grease, silicone sealants, epoxy putty, hinges, locks, hand tools.',
    loc_title: 'Ambey Machinery Store - Location Pin',
    loc_hint: 'Preview our shop area below or open Google Maps for full directions, reviews, and timings.',
    loc_hint_conf: 'Open our Google Maps listing below for directions and timings.',
    map_open: 'Open Google Map',
    footer_copy: '© 2026 Ambey Machinery Store.',
    footer_pin: 'Shop Location Pin',
    rev_tag: 'Step 1: Review your order',
    rev_title: 'Check your order items before confirming',
    rev_desc: 'Please confirm every text item, photo, and voice note below. Remove anything you don\'t need.',
    rev_checkbox: 'I have checked all my order items above and they are correct.',
    mode_tag: 'Step 2: Choose Pickup or Delivery',
    mode_title: 'How would you like to receive your order?',
    opt_pickup_t: 'Pickup from the Shop',
    opt_pickup_p: 'Collect directly from Ambey Machinery Store counter.',
    opt_del_t: 'Delivery to Site / Home',
    opt_del_p: 'Local delivery to your address. Enter your address below.',
    del_addr_lbl: 'Delivery Address & Landmark *',
    back_to_add: '← Add More Items',
    btn_to_payment: 'Continue →',
    gw_details_h: 'Enter your contact details',
    lbl_name: 'Full Name *',
    lbl_phone: 'Mobile Number (for confirmation call) *',
    lbl_note: 'Optional Note (GST No. / Pickup Time)',
    pay_counter_t: 'Pay at Counter',
    pay_counter_p: 'No online payment needed right now. Our counter team will call you shortly to confirm stock and rate.',
    back_to_rev: '← Back to Review',
    btn_pay_counter: 'Pay at Counter & Confirm Order',
    conf_title: 'Order Confirmed!',
    conf_callback: 'You will receive a call back shortly from our shop counter.',
    btn_new_order: 'Place Another Order',
    upi_modal_title: 'Pay Directly via UPI',
    upi_modal_close: 'Close',
    upi_swipe_hint: 'Swipe or use arrows to switch between UPI 1 & UPI 2',
    upi_manual_lbl: 'UPI ID (type manually or copy)',
    upi_copy_btn: 'Copy',
    upi_open_app: 'Pay with UPI App'
  },
  hi: {
    top_gst: 'पक्का GST बिल उपलब्ध',
    shop_name: 'अम्बे मशीनरी स्टोर',
    shop_sub: 'हार्डवेयर, बेयरिंग, लिफ्ट पार्ट्स व औज़ार',
    nav_stock: 'दुकान का सामान',
    nav_visit: 'दुकान का पता',
    nav_order_here: 'यहाँ ऑर्डर करें',
    nav_checkout: 'ऑर्डर जांचें',
    shop_stamp: 'सीधा काउंटर • स्पेयर पार्ट्स व हार्डवेयर',
    hero_title: 'मशीनरी व हार्डवेयर का ऑर्डर फोटो, आवाज़ या लिखकर भेजें।',
    hero_desc: 'टूटे पुर्ज़े की फोटो डालें, आवाज़ रिकॉर्ड करें या लिखकर बताएँ। जोड़ने से पहले खुद जांचें, फिर ऑर्डर पक्का करें।',
    btn_photo: 'सामान की फोटो भेजें',
    btn_voice: 'आवाज़ रिकॉर्ड करें',
    btn_upi_qr: 'UPI QR देखें',
    btn_call: 'दुकान पर कॉल करें',
    btn_map: 'दुकान का मैप पिन',
    fact1_t: 'फोटो / आवाज़',
    fact1_s: 'पुर्ज़ा पहचानना आसान',
    fact2_t: 'पिकअप / डिलीवरी',
    fact2_s: 'अगले स्टेप में चुनें',
    fact3_t: 'काउंटर पर भुगतान',
    fact3_s: 'कॉल बैक से पुष्टि',
    desk_title: 'AMS ऑर्डर काउंटर',
    desk_sub: 'जोड़ने से पहले अपना टेक्स्ट, आवाज़ या फोटो जांच लें',
    rec_listening: 'आवाज़ रिकॉर्ड हो रही है...',
    rec_stop: 'रोकें और जांचें',
    verify_heading: 'भेजने से पहले जांच लें',
    verify_cancel: 'रद्द करें',
    input_ph: 'जो सामान चाहिए लिखें...',
    btn_send: 'भेजें',
    proceed_btn: 'ऑर्डर दोबारा जांचें →',
    how_h: '3 आसान कदमों में ऑर्डर करें',
    how_p: 'मिस्त्री, लिफ्ट मैकेनिक, ठेकेदार और दुकानदारों के लिए।',
    step1_n: 'कदम 1',
    step1_t: 'फोटो, आवाज़ या लिखकर भेजें',
    step1_p: 'पुराने पुर्ज़े की फोटो चुनें, आवाज़ रिकॉर्ड करें या लिखें। जोड़ने से पहले आप हर बात जांच सकते हैं।',
    step2_n: 'कदम 2',
    step2_t: 'सामान जांचें और पिकअप/डिलीवरी चुनें',
    step2_p: 'अपना पूरा ऑर्डर दोबारा देखें और दुकान से पिकअप या डिलीवरी चुनें।',
    step3_n: 'कदम 3',
    step3_t: 'काउंटर पर भुगतान और कॉल बैक',
    step3_p: 'अपना नाम और नंबर लिखें, काउंटर पर भुगतान चुनें और आपको जल्दी ही कॉल आएगा।',
    stock_h: 'दुकान में उपलब्ध सामान',
    stock_p: 'ऊपर ऑर्डर बॉक्स में पुर्ज़े की फोटो, नंबर या साइज भेजें।',
    d1_t: 'बेयरिंग, वी-बेल्ट और पुली',
    d1_p: 'बॉल बेयरिंग, पिलो ब्लॉक, वी-बेल्ट, कास्ट आयरन पुली, चेन, ऑयल सील।',
    d2_t: 'नट, बोल्ट और फास्टनर',
    d2_p: 'HT व SS हेक्स बोल्ट, एलन स्क्रू, एंकर फास्टनर, थ्रेडेड रॉड, वॉशर।',
    d3_t: 'लिफ्ट और एलिवेटर के पुर्ज़े',
    d3_p: 'वायर रोप, गाइड शू, लिमिट स्विच, लिफ्ट रोलर, पुश बटन, डोर लॉक, पुली।',
    d4_t: 'पावर टूल्स और ब्लेड',
    d4_p: 'एंगल ग्राइंडर, ड्रिल मशीन, कटिंग व्हील, ड्रिल बिट, वेल्डिंग रॉड।',
    d5_t: 'मोटर, पंप और बिजली सामान',
    d5_p: 'इलेक्ट्रिक मोटर, स्टार्टर, कैपेसिटर, केबल, MCB, कॉन्टैक्टर।',
    d6_t: 'तेल, ग्रीस, सीलेंट और हार्डवेयर',
    d6_p: 'मशीन ऑयल, ग्रीस, सिलिकॉन ट्यूब, एम-सील/एपोक्सी, कब्ज़े, ताले, औज़ार।',
    loc_title: 'अम्बे मशीनरी स्टोर - लोकेशन पिन',
    loc_hint: 'नीचे मैप देखें या रास्ते, फोटो और समय के लिए गूगल मैप खोलें।',
    loc_hint_conf: 'रास्ते और समय के लिए नीचे गूगल मैप खोलें।',
    map_open: 'गूगल मैप खोलें',
    footer_copy: '© 2026 अम्बे मशीनरी स्टोर।',
    footer_pin: 'दुकान का मैप पिन',
    rev_tag: 'कदम 1: अपना ऑर्डर दोबारा जांचें',
    rev_title: 'ऑर्डर पक्का करने से पहले सामान जांच लें',
    rev_desc: 'नीचे लिखे सामान, फोटो और आवाज़ संदेश ध्यान से देख लें। जो नहीं चाहिए उसे हटा दें।',
    rev_checkbox: 'मैंने ऊपर लिखे सभी सामान जांच लिए हैं और सब सही है।',
    mode_tag: 'कदम 2: पिकअप या डिलीवरी चुनें',
    mode_title: 'आप सामान कैसे लेना चाहते हैं?',
    opt_pickup_t: 'दुकान से पिकअप',
    opt_pickup_p: 'सीधे अम्बे मशीनरी स्टोर काउंटर से लें।',
    opt_del_t: 'साइट / घर पर डिलीवरी',
    opt_del_p: 'अपने पते पर डिलीवरी मँगवाएँ। नीचे पता लिखें।',
    del_addr_lbl: 'डिलीवरी का पूरा पता और लैंडमार्क *',
    back_to_add: '← और सामान जोड़ें',
    btn_to_payment: 'आगे बढ़ें →',
    gw_details_h: 'अपना नाम और मोबाइल नंबर लिखें',
    lbl_name: 'पूरा नाम *',
    lbl_phone: 'मोबाइल नंबर (कॉल के लिए) *',
    lbl_note: 'अन्य जानकारी (जैसे GST नं. या आने का समय)',
    pay_counter_t: 'काउंटर पर भुगतान (Pay at Counter)',
    pay_counter_p: 'अभी ऑनलाइन पेमेंट की ज़रूरत नहीं है। स्टॉक और रेट बताने के लिए आपको काउंटर से कॉल आएगा।',
    back_to_rev: '← वापस सामान जांचें',
    btn_pay_counter: 'काउंटर पर भुगतान करें और ऑर्डर पक्का करें',
    conf_title: 'ऑर्डर पक्का हो गया!',
    conf_callback: 'हमारे दुकान काउंटर से आपको जल्दी ही कॉल आएगा।',
    btn_new_order: 'नया ऑर्डर करें',
    upi_modal_title: 'सीधा UPI से भुगतान करें',
    upi_modal_close: 'बंद करें',
    upi_swipe_hint: 'UPI 1 और UPI 2 बदलने के लिए स्क्रॉल या तीर दबाएँ',
    upi_manual_lbl: 'UPI ID (खुद लिखें या कॉपी करें)',
    upi_copy_btn: 'कॉपी करें',
    upi_open_app: 'UPI ऐप से भुगतान करें'
  }
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || 'en';
let activeUpiIndex = 0;
let order = loadDraftOrder();
let lastOrder = loadLastOrder();
let pendingItem = null;

let isRecording = false;
let mediaRecorder = null;
let audioChunks = [];
let recTimerId = null;
let recSeconds = 0;

function loadDraftOrder() {
  try {
    const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        texts: Array.isArray(parsed.texts) ? parsed.texts : [],
        photos: Array.isArray(parsed.photos) ? parsed.photos : [],
        voiceNotes: Array.isArray(parsed.voiceNotes) ? parsed.voiceNotes : [],
        fulfillment: parsed.fulfillment || 'Pickup from Shop',
        address: parsed.address || ''
      };
    }
  } catch (e) {}
  return { texts: [], photos: [], voiceNotes: [], fulfillment: 'Pickup from Shop', address: '' };
}

function saveDraftOrder() {
  try {
    const storable = {
      texts: order.texts,
      photos: order.photos,
      voiceNotes: order.voiceNotes.map(v => ({
        base64: v.base64,
        mimeType: v.mimeType,
        duration: v.duration,
        note: v.note
      })),
      fulfillment: order.fulfillment,
      address: order.address
    };
    localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(storable));
  } catch (e) {
    alert(currentLang === 'hi'
      ? 'फोटो/आवाज़ की साइज बहुत बड़ी है, कृपया कम फाइलें जोड़ें।'
      : 'Attachment storage is full. Please remove an older file.');
  }
}

function loadLastOrder() {
  try {
    const raw = localStorage.getItem(STORAGE_LAST_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveLastOrder() {
  try {
    if (lastOrder) {
      localStorage.setItem(STORAGE_LAST_KEY, JSON.stringify(lastOrder));
    } else {
      localStorage.removeItem(STORAGE_LAST_KEY);
    }
  } catch (e) {}
}

window.addEventListener('DOMContentLoaded', () => {
  initContacts();
  initUpiAccounts();
  applyLanguage(currentLang, true);
  renderChatHistory();
  restoreSavedView();

  const picker = document.getElementById('photo-picker');
  picker.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const compressed = await shrinkImage(ev.target.result, 1000, 0.75);
      pendingItem = { type: 'photo', imgSrc: compressed, mimeType: 'image/jpeg', note: '' };
      showCheckPanel();
    };
    reader.readAsDataURL(file);
    picker.value = '';
  });

  const addrInput = document.getElementById('delivery-address-input');
  if (addrInput) {
    addrInput.addEventListener('input', () => {
      order.address = addrInput.value;
      saveDraftOrder();
    });
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeUpiModal();
});

function restoreSavedView() {
  let savedView = localStorage.getItem(STORAGE_VIEW_KEY) || 'view-order';

  if (savedView === 'view-confirmed' && !lastOrder) {
    savedView = 'view-order';
  }
  if ((savedView === 'view-review' || savedView === 'view-payment') && getTotalCount() === 0) {
    savedView = 'view-order';
  }

  if (savedView === 'view-review') {
    const radio = document.querySelector(`input[name="fulfillmentMode"][value="${order.fulfillment}"]`);
    if (radio) radio.checked = true;
    document.getElementById('delivery-address-input').value = order.address === 'Shop Pickup' ? '' : (order.address || '');
    renderReviewList();
    toggleDeliveryFields();
  } else if (savedView === 'view-payment') {
    renderModeBanner();
  } else if (savedView === 'view-confirmed') {
    renderSummary();
  }

  showView(savedView, false);
}

function initContacts() {
  const telClean = SHOP_PHONE.replace(/\s+/g, '');
  document.getElementById('hero-call-link').href = `tel:${telClean}`;
  document.getElementById('shop-map-preview').src =
    `https://maps.google.com/maps?q=${encodeURIComponent(SHOP_MAP_QUERY)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  document.getElementById('map-label-text').textContent = SHOP_MAP_QUERY;
}

function makeQrUrl(upiId) {
  const upiUri = `upi://pay?pa=${upiId}&pn=Ambey%20Machinery%20Store&cu=INR`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&data=${encodeURIComponent(upiUri)}`;
}

function loadUpiImage(imgEl, idx) {
  const account = UPI_ACCOUNTS[idx];
  let attempt = 0;
  const sources = [...account.files, makeQrUrl(account.upiId)];
  imgEl.onerror = () => {
    attempt++;
    if (attempt < sources.length) {
      imgEl.src = sources[attempt];
    }
  };
  imgEl.src = sources[0];
}

// UPI popup: QR images with fallback
function initUpiAccounts() {
  document.getElementById('upi-name-0').textContent = UPI_ACCOUNTS[0].label;
  document.getElementById('upi-name-1').textContent = UPI_ACCOUNTS[1].label;
  loadUpiImage(document.getElementById('upi-img-0'), 0);
  loadUpiImage(document.getElementById('upi-img-1'), 1);
  markUpiTab(0);
}

function openUpiModal() {
  const modal = document.getElementById('upi-modal');
  modal.classList.add('open');
  setTimeout(() => selectUpiSlide(activeUpiIndex), 20);
}

function closeUpiModal() {
  const modal = document.getElementById('upi-modal');
  modal.classList.remove('open');
}

function selectUpiSlide(idx) {
  activeUpiIndex = Math.max(0, Math.min(1, idx));
  const carousel = document.getElementById('upi-carousel');
  if (carousel.clientWidth) {
    carousel.scrollTo({ left: activeUpiIndex * carousel.clientWidth, behavior: 'smooth' });
  }
  markUpiTab(activeUpiIndex);
}

function moveUpiSlide(delta) {
  selectUpiSlide(activeUpiIndex + delta);
}

function handleUpiScroll() {
  const carousel = document.getElementById('upi-carousel');
  if (!carousel.clientWidth) return;
  const idx = Math.round(carousel.scrollLeft / carousel.clientWidth);
  if (idx !== activeUpiIndex) {
    activeUpiIndex = idx;
    markUpiTab(idx);
  }
}

function markUpiTab(idx) {
  document.getElementById('upi-tab-0').classList.toggle('sm-btn-primary', idx === 0);
  document.getElementById('upi-tab-1').classList.toggle('sm-btn-primary', idx === 1);
  document.getElementById('manual-upi-input').value = UPI_ACCOUNTS[idx].upiId;
}

function onUpiTyped() {
  const typed = document.getElementById('manual-upi-input').value.trim();
  const imgEl = document.getElementById(`upi-img-${activeUpiIndex}`);
  if (typed.includes('@') && imgEl.src.indexOf('api.qrserver.com') !== -1) {
    imgEl.src = makeQrUrl(typed);
  }
}

function copyUpiId() {
  const input = document.getElementById('manual-upi-input');
  const val = input.value.trim();
  if (!val) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val);
  } else {
    input.select();
    document.execCommand('copy');
  }
  alert((currentLang === 'hi' ? 'UPI ID कॉपी हो गया: ' : 'UPI ID copied: ') + val);
}

function payWithUpiId() {
  const upiId = document.getElementById('manual-upi-input').value.trim();
  if (!upiId || !upiId.includes('@')) {
    alert(currentLang === 'hi' ? 'कृपया सही UPI ID लिखें।' : 'Please enter a valid UPI ID.');
    return;
  }
  window.location.href = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent('Ambey Machinery Store')}&cu=INR`;
}

// switch between the order / review / contact / confirmed screens
function showView(viewId, shouldScroll = true) {
  document.querySelectorAll('.step-view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(viewId);
  if (target) target.classList.add('active');
  try {
    localStorage.setItem(STORAGE_VIEW_KEY, viewId);
  } catch (e) {}
  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function setLanguage(lang) {
  if (currentLang === lang) return;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  applyLanguage(lang, false);
}

function applyLanguage(lang, isInitial) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-hi').classList.toggle('active', lang === 'hi');

  const dict = TEXT[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.getElementById('top-phone-text').textContent = (lang === 'hi' ? 'काउंटर: ' : 'Counter: ') + SHOP_PHONE;
  document.getElementById('msg-input').placeholder = dict.input_ph;
  updateSlipBadge();
  if (pendingItem) showCheckPanel();

  if (!isInitial) {
    renderChatHistory();
    renderReviewList();
    renderModeBanner();
    renderSummary();
  }
}

function getTotalCount() {
  return order.texts.length + order.photos.length + order.voiceNotes.length;
}

function updateSlipBadge() {
  const count = getTotalCount();
  document.getElementById('item-count-btn').textContent = currentLang === 'hi'
    ? `${count} सामान/फाइल`
    : `${count} ${count === 1 ? 'Item' : 'Items'}`;
}

function renderChatHistory() {
  const chatLog = document.getElementById('msg-log');
  chatLog.innerHTML = '';
  const hi = currentLang === 'hi';

  addShopBubble(
    hi
      ? `नमस्ते! <strong>अम्बे मशीनरी स्टोर</strong> में आपका स्वागत है। जो सामान चाहिए वह लिखें, फोटो चुनें या आवाज़ रिकॉर्ड करें।`
      : `Welcome to <strong>Ambey Machinery Store</strong>. Type what you need, upload a part photo, or record a voice note.`
  );

  order.texts.forEach(txt => addCustBubble(esc(txt)));
  order.photos.forEach(p => addCustBubble(photoBubbleHtml(p.base64, p.note)));
  order.voiceNotes.forEach(v => addCustBubble(voiceBubbleHtml(v.audioUrl || v.base64, v.duration, v.note)));
}

// chat bubble content for photos and voice notes
function photoBubbleHtml(src, note) {
  const hi = currentLang === 'hi';
  const cap = note ? esc(note) : (hi ? 'फोटो जोड़ी गई' : 'Photo attached');
  return `<img src="${src}" class="bubble-img" alt="Part photo" /><span>${cap}</span>`;
}

function voiceBubbleHtml(audioUrl, duration, note) {
  const hi = currentLang === 'hi';
  const player = audioUrl
    ? `<audio controls src="${audioUrl}" class="bubble-audio"></audio>`
    : `<div><strong>${hi ? 'आवाज़ संदेश' : 'Voice Note'} (${duration}s)</strong></div>`;
  const label = note ? `<div class="bubble-note">${esc(note)}</div>` : '';
  return player + label;
}

function addCustBubble(html) {
  const chatLog = document.getElementById('msg-log');
  const div = document.createElement('div');
  div.className = 'bubble bubble-cust';
  div.innerHTML = html;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function addShopBubble(html) {
  const chatLog = document.getElementById('msg-log');
  const div = document.createElement('div');
  div.className = 'bubble bubble-shop';
  div.innerHTML = html;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function focusOrderBox() {
  showView('view-order');
  setTimeout(() => {
    document.getElementById('order-box').scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.getElementById('msg-input').focus();
  }, 150);
}

function pickPhoto() {
  focusOrderBox();
  document.getElementById('photo-picker').click();
}

function draftText() {
  const input = document.getElementById('msg-input');
  const val = input.value.trim();
  if (!val) return;
  input.value = '';
  pendingItem = { type: 'text', text: val };
  showCheckPanel();
}

// start / stop voice note recording
async function toggleRecording() {
  focusOrderBox();
  const micBtn = document.getElementById('mic-btn');
  const recStrip = document.getElementById('rec-bar');
  const recClock = document.getElementById('rec-clock');

  if (!isRecording) {
    isRecording = true;
    recSeconds = 0;
    recClock.textContent = '0:00';
    micBtn.classList.add('rec-on');
    recStrip.classList.add('active');

    recTimerId = setInterval(() => {
      recSeconds++;
      const m = Math.floor(recSeconds / 60);
      const s = String(recSeconds % 60).padStart(2, '0');
      recClock.textContent = `${m}:${s}`;
    }, 1000);

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (ev) => audioChunks.push(ev.data);
        mediaRecorder.onstop = async () => {
          stream.getTracks().forEach(t => t.stop());
          const mimeType = mediaRecorder.mimeType || 'audio/webm';
          const blob = new Blob(audioChunks, { type: mimeType });
          const audioUrl = URL.createObjectURL(blob);
          const audioBase64 = await blobToBase64(blob);
          pendingItem = { type: 'voice', audioUrl, audioBase64, mimeType, duration: recSeconds, note: '' };
          showCheckPanel();
        };
        mediaRecorder.start();
      }
    } catch (err) {
      mediaRecorder = null;
    }
  } else {
    isRecording = false;
    clearInterval(recTimerId);
    micBtn.classList.remove('rec-on');
    recStrip.classList.remove('active');

    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    } else {
      pendingItem = { type: 'voice', audioUrl: null, audioBase64: null, mimeType: 'audio/webm', duration: Math.max(recSeconds, 2), note: '' };
      showCheckPanel();
    }
  }
}

function showCheckPanel() {
  if (!pendingItem) return;
  const verifyPanel = document.getElementById('check-panel');
  const verifyBody = document.getElementById('check-body');
  const verifyEditBtn = document.getElementById('check-edit-btn');
  const verifyConfirmBtn = document.getElementById('check-confirm-btn');
  const hi = currentLang === 'hi';

  verifyPanel.classList.add('active');
  document.getElementById('check-heading').textContent = hi ? 'भेजने से पहले जांच लें' : 'Check before adding';
  document.querySelector('#check-panel .check-title button').textContent = hi ? 'रद्द करें' : 'Cancel';

  if (pendingItem.type === 'text') {
    verifyBody.innerHTML = `
      <label class="check-label">
        ${hi ? 'अपना लिखा हुआ जांच लें या बदलें:' : 'Check or edit your item description:'}
      </label>
      <input type="text" id="check-text" class="field" value="${esc(pendingItem.text)}" />
    `;
    verifyEditBtn.style.display = 'none';
    verifyConfirmBtn.textContent = hi ? 'सही है, ऑर्डर में जोड़ें' : 'Add to Order';
  }

  if (pendingItem.type === 'photo') {
    verifyBody.innerHTML = `
      <div class="check-preview">
        <img src="${pendingItem.imgSrc}" alt="Preview" class="thumb" />
        <div class="check-col">
          <div class="check-label">
            ${hi ? 'फोटो साफ़ है? साथ में मात्रा या साइज लिखें:' : 'Check the photo is clear and note the size/qty needed:'}
          </div>
          <input type="text" id="check-photo-note" class="field"
            placeholder="${hi ? 'जैसे: इसी साइज के 2 पीस' : 'e.g., Need 2 pieces of this size'}"
            value="${esc(pendingItem.note)}" />
        </div>
      </div>
    `;
    verifyEditBtn.style.display = 'inline-block';
    verifyEditBtn.textContent = hi ? 'फोटो बदलें' : 'Change Photo';
    verifyConfirmBtn.textContent = hi ? 'फोटो जोड़ें' : 'Add Photo';
  }

  if (pendingItem.type === 'voice') {
    const audioControl = pendingItem.audioUrl
      ? `<audio controls src="${pendingItem.audioUrl}" class="check-audio"></audio>`
      : `<div class="check-voice-info">
           ${hi ? `आवाज़ क्लिप (${pendingItem.duration} सेकंड) तैयार है।` : `Voice note (${pendingItem.duration}s) recorded.`}
         </div>`;

    verifyBody.innerHTML = `
      <div class="check-label">
        ${hi ? 'जोड़ने से पहले अपनी रिकॉर्ड की हुई आवाज़ सुनकर जांच लें:' : 'Listen back to check your voice note before adding:'}
      </div>
      ${audioControl}
      <input type="text" id="check-voice-note" class="field"
        placeholder="${hi ? 'चाहें तो छोटा नोट लिखें' : 'Optional short label'}"
        value="${esc(pendingItem.note)}" />
    `;
    verifyEditBtn.style.display = 'inline-block';
    verifyEditBtn.textContent = hi ? 'दोबारा रिकॉर्ड करें' : 'Re-record';
    verifyConfirmBtn.textContent = hi ? 'आवाज़ जोड़ें' : 'Add Voice';
  }
}

function editPendingItem() {
  if (!pendingItem) return;
  const type = pendingItem.type;
  cancelCheck();
  if (type === 'photo') pickPhoto();
  if (type === 'voice') toggleRecording();
}

function cancelCheck() {
  pendingItem = null;
  document.getElementById('check-panel').classList.remove('active');
  document.getElementById('check-body').innerHTML = '';
}

function addPendingItem() {
  if (!pendingItem) return;
  const draft = { ...pendingItem };
  const hi = currentLang === 'hi';

  if (draft.type === 'text') {
    const edited = document.getElementById('check-text').value.trim();
    if (!edited) return;
    cancelCheck();
    order.texts.push(edited);
    saveDraftOrder();
    updateSlipBadge();
    addCustBubble(esc(edited));
    addShopBubble(hi ? 'ऑर्डर में जोड़ दिया गया है। और जोड़ें या आगे बढ़ें।' : 'Added to your order. Add more or proceed below.');
  } else if (draft.type === 'photo') {
    const note = document.getElementById('check-photo-note').value.trim();
    cancelCheck();
    order.photos.push({ base64: draft.imgSrc, mimeType: draft.mimeType, note });
    saveDraftOrder();
    updateSlipBadge();
    addCustBubble(photoBubbleHtml(draft.imgSrc, note));
    addShopBubble(hi ? 'फोटो जुड़ गई है। आगे बढ़ने के लिए नीचे बटन दबाएँ।' : 'Photo added. Click Proceed below when ready.');
  } else if (draft.type === 'voice') {
    const note = document.getElementById('check-voice-note').value.trim();
    cancelCheck();
    order.voiceNotes.push({
      audioUrl: draft.audioUrl,
      base64: draft.audioBase64,
      mimeType: draft.mimeType,
      duration: draft.duration,
      note
    });
    saveDraftOrder();
    updateSlipBadge();
    addCustBubble(voiceBubbleHtml(draft.audioUrl, draft.duration, note));
    addShopBubble(hi ? 'आवाज़ संदेश जुड़ गया है। आगे बढ़ने के लिए नीचे बटन दबाएँ।' : 'Voice note added. Click Proceed below when ready.');
  }
}

// move to the review screen
function goToReview() {
  if (getTotalCount() === 0) {
    alert(currentLang === 'hi'
      ? 'कृपया आगे बढ़ने से पहले कम से कम एक सामान, फोटो या आवाज़ जोड़ें।'
      : 'Please add at least one item, photo, or voice note first.');
    return;
  }
  document.getElementById('review-check').checked = false;
  const radio = document.querySelector(`input[name="fulfillmentMode"][value="${order.fulfillment || 'Pickup from Shop'}"]`);
  if (radio) radio.checked = true;
  document.getElementById('delivery-address-input').value = order.address === 'Shop Pickup' ? '' : (order.address || '');
  renderReviewList();
  toggleDeliveryFields();
  showView('view-review');
}

function renderReviewList() {
  const listEl = document.getElementById('review-list');
  const hi = currentLang === 'hi';

  if (getTotalCount() === 0) {
    listEl.innerHTML = `<div class="review-row"><span>${hi ? 'आपका ऑर्डर खाली है।' : 'Your order is empty.'}</span></div>`;
    return;
  }

  let html = '';
  order.texts.forEach((txt, idx) => {
    html += `
      <div class="review-row">
        <div class="review-left">
          <strong>${hi ? 'सामान:' : 'Text:'}</strong>
          <span>${esc(txt)}</span>
        </div>
        <button type="button" class="sm-btn" onclick="removeOrderEntry('texts', ${idx})">${hi ? 'हटाएँ' : 'Remove'}</button>
      </div>
    `;
  });

  order.photos.forEach((p, idx) => {
    html += `
      <div class="review-row">
        <div class="review-left">
          <img src="${p.base64}" class="thumb" alt="Part" />
          <div>
            <strong>${hi ? 'फोटो #' + (idx + 1) : 'Photo #' + (idx + 1)}</strong>
            <div class="review-note">${esc(p.note || (hi ? 'कोई नोट नहीं' : 'No note'))}</div>
          </div>
        </div>
        <button type="button" class="sm-btn" onclick="removeOrderEntry('photos', ${idx})">${hi ? 'हटाएँ' : 'Remove'}</button>
      </div>
    `;
  });

  order.voiceNotes.forEach((v, idx) => {
    const src = v.audioUrl || v.base64;
    const audioEl = src
      ? `<audio controls src="${src}" class="review-audio"></audio>`
      : `<div class="review-note">(${v.duration}s)</div>`;
    html += `
      <div class="review-row">
        <div class="review-left">
          <div>
            <strong>${hi ? 'आवाज़ #' + (idx + 1) : 'Voice Note #' + (idx + 1)}</strong>
            ${v.note ? `<span class="review-note"> - ${esc(v.note)}</span>` : ''}
            <div>${audioEl}</div>
          </div>
        </div>
        <button type="button" class="sm-btn" onclick="removeOrderEntry('voiceNotes', ${idx})">${hi ? 'हटाएँ' : 'Remove'}</button>
      </div>
    `;
  });

  listEl.innerHTML = html;
}

function removeOrderEntry(type, index) {
  order[type].splice(index, 1);
  saveDraftOrder();
  updateSlipBadge();
  renderChatHistory();
  renderReviewList();
}

function toggleDeliveryFields() {
  const selected = document.querySelector('input[name="fulfillmentMode"]:checked');
  const isDelivery = selected && selected.value === 'Delivery';
  order.fulfillment = isDelivery ? 'Delivery' : 'Pickup from Shop';
  saveDraftOrder();
  document.getElementById('delivery-address-wrap').classList.toggle('show', isDelivery);
  document.getElementById('opt-pickup-card').classList.toggle('selected', !isDelivery);
  document.getElementById('opt-delivery-card').classList.toggle('selected', isDelivery);
}

function goToContact() {
  const hi = currentLang === 'hi';
  if (getTotalCount() === 0) {
    alert(hi ? 'आपका ऑर्डर खाली है।' : 'Your order is empty.');
    return;
  }

  if (!document.getElementById('review-check').checked) {
    alert(hi
      ? 'कृपया आगे बढ़ने से पहले "सामान जांच लिया है" बॉक्स पर टिक करें।'
      : 'Please tick the box to confirm you reviewed your order items.');
    return;
  }

  const selected = document.querySelector('input[name="fulfillmentMode"]:checked');
  const mode = selected ? selected.value : 'Pickup from Shop';
  const addr = document.getElementById('delivery-address-input').value.trim();

  if (mode === 'Delivery' && !addr) {
    alert(hi ? 'कृपया डिलीवरी का पूरा पता लिखें।' : 'Please enter your delivery address.');
    return;
  }

  order.fulfillment = mode;
  order.address = mode === 'Delivery' ? addr : 'Shop Pickup';
  saveDraftOrder();
  renderModeBanner();
  showView('view-payment');
}

function renderModeBanner() {
  const banner = document.getElementById('gw-mode-banner');
  const hi = currentLang === 'hi';
  const modeText = order.fulfillment === 'Delivery'
    ? (hi ? `डिलीवरी पता: ${esc(order.address)}` : `Delivery to: ${esc(order.address)}`)
    : (hi ? 'दुकान से पिकअप - अम्बे मशीनरी स्टोर' : 'Pickup from Shop - Ambey Machinery Store');
  banner.innerHTML = `<strong>${modeText}</strong> &nbsp;|&nbsp; ${getTotalCount()} ${hi ? 'सामान/फाइल' : 'item(s)'}`;
}

// send the order to Google Sheets (if a URL is set) and show confirmation
async function submitOrder() {
  const hi = currentLang === 'hi';
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const note = document.getElementById('cust-note').value.trim();
  const btn = document.getElementById('final-submit-btn');

  if (!name || !phone) {
    alert(hi ? 'कृपया अपना नाम और मोबाइल नंबर भरें।' : 'Please enter your full name and mobile number.');
    return;
  }

  btn.disabled = true;
  btn.textContent = hi ? 'ऑर्डर भेजा जा रहा है...' : 'Confirming Order...';

  const orderId = 'AMS-' + Math.floor(1000 + Math.random() * 9000);
  const itemsList = order.texts.join(' | ');
  const summaryLines = [
    itemsList ? 'Items: ' + itemsList : '',
    note ? 'Customer Note: ' + note : ''
  ].filter(Boolean).join('\n') || 'Photo / Voice Note Order';

  const cleanVoiceNotes = order.voiceNotes.map(v => ({
    base64: v.base64,
    mimeType: v.mimeType,
    duration: v.duration,
    note: v.note
  }));

  const payload = {
    orderId,
    language: currentLang,
    customerName: name,
    customerPhone: phone,
    fulfillment: order.fulfillment,
    address: order.address,
    paymentMethod: 'Pay at Counter',
    itemsToPurchase: itemsList,
    orderSummaryText: summaryLines,
    photos: order.photos,
    voiceNotes: cleanVoiceNotes
  };

  const isConfigured = Boolean(SHEET_URL);

  try {
    if (isConfigured) {
      const res = await fetch(SHEET_URL, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (result.status !== 'success') throw new Error(result.message || 'Sheet error');
    }

    lastOrder = {
      orderId,
      name,
      phone,
      fulfillment: order.fulfillment,
      address: order.address,
      paymentMethod: 'Pay at Counter',
      itemCount: getTotalCount()
    };
    saveLastOrder();

    order = { texts: [], photos: [], voiceNotes: [], fulfillment: 'Pickup from Shop', address: '' };
    localStorage.removeItem(STORAGE_DRAFT_KEY);
    document.getElementById('cust-name').value = '';
    document.getElementById('cust-phone').value = '';
    document.getElementById('cust-note').value = '';
    document.getElementById('delivery-address-input').value = '';
    updateSlipBadge();
    renderChatHistory();
    renderSummary();

    btn.disabled = false;
    btn.textContent = TEXT[currentLang].btn_pay_counter;
    showView('view-confirmed');
  } catch (err) {
    btn.disabled = false;
    btn.textContent = TEXT[currentLang].btn_pay_counter;
    alert((hi ? 'ऑर्डर भेजने में दिक्कत आई: ' : 'Could not send order: ') + err.message);
  }
}

function renderSummary() {
  const sumEl = document.getElementById('confirmed-summary');
  if (!lastOrder) {
    sumEl.innerHTML = '';
    return;
  }
  const hi = currentLang === 'hi';
  const modeLabel = lastOrder.fulfillment === 'Delivery'
    ? `${hi ? 'डिलीवरी' : 'Delivery'} - ${esc(lastOrder.address)}`
    : (hi ? 'दुकान से पिकअप' : 'Pickup from Shop');

  sumEl.innerHTML = `
    <div><strong>${hi ? 'ऑर्डर नंबर:' : 'Order ID:'}</strong> ${esc(lastOrder.orderId)}</div>
    <div><strong>${hi ? 'नाम:' : 'Name:'}</strong> ${esc(lastOrder.name)}</div>
    <div><strong>${hi ? 'मोबाइल:' : 'Phone:'}</strong> ${esc(lastOrder.phone)}</div>
    <div><strong>${hi ? 'तरीका:' : 'Mode:'}</strong> ${modeLabel}</div>
    <div><strong>${hi ? 'भुगतान:' : 'Payment:'}</strong> ${hi ? 'काउंटर पर भुगतान (Pay at Counter)' : 'Pay at Counter'}</div>
    <div><strong>${hi ? 'कुल सामान/फाइलें:' : 'Items / Files:'}</strong> ${lastOrder.itemCount}</div>
  `;
}

function newOrder() {
  lastOrder = null;
  saveLastOrder();
  showView('view-order');
}

function shrinkImage(rawDataUrl, maxWidth = 1000, quality = 0.75) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}