import { Language } from '../types';

export interface TranslationDict {
  brandName: string;
  subBrand: string;
  pageTitle: string;
  pageSubtitle: string;
  tabIncome: string;
  tabExpense: string;
  labelCustomer: string;
  placeholderCustomer: string;
  labelSearch: string;
  placeholderSearch: string;
  catAll: string;
  catFresh: string;
  catGrilled: string;
  catPromo: string;
  expenseBoxTitle: string;
  expenseQuickLabel: string;
  expensePresets: string[];
  toastSaved: string;
  totalLabel: string;
  btnSave: string;
  btnSendToQuote: string;
  btnClear: string;
  perKg: string;
  perUnit: string;
  noProductsFound: string;
  selectedItemsCount: string;
  navSummary: string;
  navRecord: string;
  navQuote: string;
  navAuth: string;
  // Summary Screen
  summaryTitle: string;
  summarySubtitle: string;
  netBalance: string;
  totalIncome: string;
  totalExpense: string;
  totalVolume: string;
  filterAll: string;
  filterIncome: string;
  filterExpense: string;
  searchLedgerPlaceholder: string;
  exportCsv: string;
  emptyLedgerTitle: string;
  emptyLedgerDesc: string;
  goToRecord: string;
  deleteConfirm: string;
  deleteAction: string;
  cancelAction: string;
  incomeRatio: string;
  expenseRatio: string;
  kgUnit: string;
  entriesUnit: string;
  // Quotation Screen
  quoteTitle: string;
  quoteSubtitle: string;
  quoteImportCart: string;
  quoteCustomerName: string;
  quoteCustomerPhone: string;
  quoteDeliveryAddress: string;
  quoteValidity: string;
  quoteDeliveryFee: string;
  quoteDiscount: string;
  quoteNotes: string;
  quoteAddProduct: string;
  quotePreviewHeading: string;
  quoteNumberLabel: string;
  quoteDateLabel: string;
  quotePrintPdf: string;
  quoteCopyLine: string;
  quoteSaveHistory: string;
  quoteConvertSale: string;
  quoteCopiedToast: string;
  quoteSavedToast: string;
  quoteConvertedToast: string;
  quoteHistoryTitle: string;
  quoteNoItems: string;
  quoteSubtotal: string;
  quoteGrandTotal: string;
  quoteColItem: string;
  quoteColQty: string;
  quoteColPriceKg: string;
  quoteColTotal: string;
  // Account Screen
  accountTitle: string;
  accountSubtitle: string;
  profileSection: string;
  companyNameLabel: string;
  branchNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  taxIdLabel: string;
  bankAccountLabel: string;
  addressLabel: string;
  saveProfile: string;
  profileSavedToast: string;
  syncStatusSection: string;
  localTransactionsCount: string;
  localQuotationsCount: string;
  lastBackupLabel: string;
  neverBackedUp: string;
  exportJson: string;
  importJson: string;
  resetDemoData: string;
  resetConfirmText: string;
  defaultLanguageLabel: string;
  backupRestoredToast: string;
  invalidBackupToast: string;
}

export const I18N: Record<Language, TranslationDict> = {
  th: {
    brandName: 'ไก่นำโชค จำกัด',
    subBrand: 'Co sale-PD',
    pageTitle: 'บันทึกรายรับ-รายจ่าย & เลือกสินค้า',
    pageSubtitle: 'เลือกสินค้าเนื้อไก่จากประกาศราคาล่าสุด (บาท/กก.)',
    tabIncome: 'รายรับ (ขายสินค้า)',
    tabExpense: 'รายจ่าย (ต้นทุน)',
    labelCustomer: 'ชื่อลูกค้า / รายละเอียด',
    placeholderCustomer: 'เช่น ร้านข้าวมันไก่เจ๊พร',
    labelSearch: 'ค้นหาสินค้าเนื้อไก่',
    placeholderSearch: 'ปีกกลาง, สะโพก, ไก่ย่าง...',
    catAll: 'ทั้งหมด',
    catFresh: 'ชิ้นส่วนไก่สด',
    catGrilled: 'ไก่ย่างเขาสวนกวาง',
    catPromo: 'สินค้าโปรโมชัน',
    expenseBoxTitle: 'ระบุยอดรายจ่ายทั่วไป (บาท)',
    expenseQuickLabel: 'หมวดรายจ่ายด่วน',
    expensePresets: ['ค่าน้ำแข็ง & ห้องเย็น', 'ค่าขนส่ง / น้ำมัน', 'ค่าแรงแพ็กสินค้า', 'ซื้อวัตถุดิบไก่สด'],
    toastSaved: 'บันทึกลงเครื่องและซิงค์ Co sale-PD แล้ว',
    totalLabel: 'ยอดรวมรายการที่เลือก',
    btnSave: 'บันทึกลงบัญชี',
    btnSendToQuote: 'ส่งไปใบเสนอราคา',
    btnClear: 'ล้างรายการ',
    perKg: 'กก.',
    perUnit: 'หน่วย',
    noProductsFound: 'ไม่พบสินค้าที่ตรงกับคำค้นหา',
    selectedItemsCount: 'รายการที่เลือก',
    navSummary: 'สรุปยอด',
    navRecord: 'บันทึก/สินค้า',
    navQuote: 'ใบเสนอราคา',
    navAuth: 'บัญชี Gmail',
    summaryTitle: 'สรุปยอดบัญชีรายรับ-รายจ่าย',
    summarySubtitle: 'ภาพรวมกระแสเงินสดและประวัติการขายเนื้อไก่ราคาส่ง',
    netBalance: 'ยอดคงเหลือสุทธิ',
    totalIncome: 'รายรับรวม (ขายสินค้า)',
    totalExpense: 'รายจ่ายรวม (ต้นทุน)',
    totalVolume: 'ปริมาณขายรวม',
    filterAll: 'ทั้งหมด',
    filterIncome: 'รายรับ',
    filterExpense: 'รายจ่าย',
    searchLedgerPlaceholder: 'ค้นหาชื่อลูกค้า หรือรายการสินค้า...',
    exportCsv: 'ดาวน์โหลด CSV',
    emptyLedgerTitle: 'ยังไม่มีรายการบัญชีที่ตรงกัน',
    emptyLedgerDesc: 'บันทึกรายการขายหรือต้นทุนใหม่เพื่อเริ่มต้นติดตามยอดขาย',
    goToRecord: 'ไปหน้าบันทึกรายการ',
    deleteConfirm: 'ลบรายการนี้ใช่หรือไม่?',
    deleteAction: 'ยืนยันลบ',
    cancelAction: 'ยกเลิก',
    incomeRatio: 'สัดส่วนรายรับ',
    expenseRatio: 'สัดส่วนรายจ่าย',
    kgUnit: 'กก.',
    entriesUnit: 'รายการ',
    quoteTitle: 'สร้างใบเสนอราคาลูกค้าส่ง',
    quoteSubtitle: 'จัดทำใบเสนอราคาพร้อมพิมพ์ PDF หรือคัดลอกส่งทาง LINE',
    quoteImportCart: 'ดึงสินค้าจากตะกร้าบันทึก',
    quoteCustomerName: 'ชื่อร้านค้า / ลูกค้า',
    quoteCustomerPhone: 'เบอร์โทร / LINE ID',
    quoteDeliveryAddress: 'สถานที่จัดส่ง',
    quoteValidity: 'ยืนราคา (วัน)',
    quoteDeliveryFee: 'ค่าจัดส่ง (บาท)',
    quoteDiscount: 'ส่วนลด (บาท)',
    quoteNotes: 'หมายเหตุ / เงื่อนไขชำระเงิน',
    quoteAddProduct: 'เพิ่มสินค้าในใบเสนอราคา',
    quotePreviewHeading: 'ใบเสนอราคา (Quotation)',
    quoteNumberLabel: 'เลขที่เอกสาร',
    quoteDateLabel: 'วันที่ออกเอกสาร',
    quotePrintPdf: 'พิมพ์ / บันทึก PDF',
    quoteCopyLine: 'คัดลอกส่ง LINE',
    quoteSaveHistory: 'บันทึกประวัติ',
    quoteConvertSale: 'บันทึกเป็นรายรับ',
    quoteCopiedToast: 'คัดลอกข้อความใบเสนอราคาแล้ว พร้อมวางส่งใน LINE',
    quoteSavedToast: 'บันทึกใบเสนอราคาลงประวัติแล้ว',
    quoteConvertedToast: 'บันทึกรายการจากใบเสนอราคาลงบัญชีรายรับแล้ว',
    quoteHistoryTitle: 'ประวัติใบเสนอราคาที่บันทึกไว้',
    quoteNoItems: 'ยังไม่มีสินค้าในใบเสนอราคา กดเพิ่มสินค้าด้านซ้ายเพื่อเริ่มต้น',
    quoteSubtotal: 'รวมค่าสินค้า',
    quoteGrandTotal: 'ยอดสุทธิทั้งสิ้น',
    quoteColItem: 'รายการสินค้า',
    quoteColQty: 'จำนวน',
    quoteColPriceKg: 'ราคา/กก.',
    quoteColTotal: 'รวมเป็นเงิน',
    accountTitle: 'บัญชีธุรกิจและการสำรองข้อมูล',
    accountSubtitle: 'ตั้งค่าหัวใบเสนอราคา ข้อมูลติดต่อ Co sale-PD และสำรองข้อมูลบัญชี',
    profileSection: 'ข้อมูลบริษัทบนหัวใบเสนอราคา',
    companyNameLabel: 'ชื่อบริษัท / ร้านค้า',
    branchNameLabel: 'รหัสสาขา / ระบบซิงค์',
    emailLabel: 'อีเมลบัญชีหลัก (Gmail)',
    phoneLabel: 'เบอร์โทรศัพท์ติดต่อ',
    taxIdLabel: 'เลขประจำตัวผู้เสียภาษี',
    bankAccountLabel: 'บัญชีรับโอนเงิน',
    addressLabel: 'ที่อยู่สถานประกอบการ',
    saveProfile: 'บันทึกข้อมูลบริษัท',
    profileSavedToast: 'อัปเดตข้อมูลบริษัทเรียบร้อยแล้ว',
    syncStatusSection: 'สถานะการจัดเก็บและสำรองข้อมูล',
    localTransactionsCount: 'รายการบัญชีในเครื่อง',
    localQuotationsCount: 'ใบเสนอราคาที่บันทึกไว้',
    lastBackupLabel: 'สำรองข้อมูลล่าสุด',
    neverBackedUp: 'ยังไม่เคยส่งออกไฟล์สำรอง',
    exportJson: 'ส่งออกสำรองข้อมูล (JSON)',
    importJson: 'นำเข้าไฟล์สำรอง (JSON)',
    resetDemoData: 'รีเซ็ตข้อมูลตัวอย่าง',
    resetConfirmText: 'กดอีกครั้งเพื่อยืนยันรีเซ็ต',
    defaultLanguageLabel: 'ภาษาหลักของระบบ',
    backupRestoredToast: 'นำเข้าข้อมูลสำรองสำเร็จแล้ว',
    invalidBackupToast: 'ไฟล์สำรองข้อมูลไม่ถูกต้อง',
  },
  en: {
    brandName: 'Kai Nam Chok Co., Ltd.',
    subBrand: 'Co sale-PD',
    pageTitle: 'Record Ledger & Select Products',
    pageSubtitle: 'Select wholesale chicken items from price sheet (THB/kg)',
    tabIncome: 'Income (Sales)',
    tabExpense: 'Expense (Cost)',
    labelCustomer: 'Customer / Description',
    placeholderCustomer: 'e.g. Je Porn Chicken Rice Shop',
    labelSearch: 'Search chicken products',
    placeholderSearch: 'Mid wing, thigh, grilled chicken...',
    catAll: 'All',
    catFresh: 'Fresh Cuts',
    catGrilled: 'Grilled Chicken',
    catPromo: 'Promotions',
    expenseBoxTitle: 'Enter General Expense Amount (THB)',
    expenseQuickLabel: 'Quick expense category',
    expensePresets: ['Ice & Cold Storage', 'Delivery / Fuel', 'Packing Labor', 'Raw Poultry Stock'],
    toastSaved: 'Saved locally & synced to Co sale-PD',
    totalLabel: 'Selected Total',
    btnSave: 'Save to Ledger',
    btnSendToQuote: 'Send to Quotation',
    btnClear: 'Clear',
    perKg: 'kg',
    perUnit: 'unit',
    noProductsFound: 'No matching chicken products found',
    selectedItemsCount: 'Selected items',
    navSummary: 'Summary',
    navRecord: 'Record',
    navQuote: 'Quotation',
    navAuth: 'Gmail Sync',
    summaryTitle: 'Financial Ledger Summary',
    summarySubtitle: 'Cashflow overview and wholesale poultry transaction history',
    netBalance: 'Net Balance',
    totalIncome: 'Total Income (Sales)',
    totalExpense: 'Total Expense (Cost)',
    totalVolume: 'Total Volume Sold',
    filterAll: 'All',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    searchLedgerPlaceholder: 'Search customer or product name...',
    exportCsv: 'Download CSV',
    emptyLedgerTitle: 'No matching transactions yet',
    emptyLedgerDesc: 'Record a new wholesale sale or operating expense to start tracking.',
    goToRecord: 'Go to Record Screen',
    deleteConfirm: 'Delete this transaction?',
    deleteAction: 'Delete',
    cancelAction: 'Cancel',
    incomeRatio: 'Income share',
    expenseRatio: 'Expense share',
    kgUnit: 'kg',
    entriesUnit: 'entries',
    quoteTitle: 'Wholesale Quotation Builder',
    quoteSubtitle: 'Generate printable PDF quotes or copy formatted summaries for LINE',
    quoteImportCart: 'Import from Record Cart',
    quoteCustomerName: 'Customer / Business Name',
    quoteCustomerPhone: 'Phone / LINE ID',
    quoteDeliveryAddress: 'Delivery Address',
    quoteValidity: 'Valid For (Days)',
    quoteDeliveryFee: 'Delivery Fee (THB)',
    quoteDiscount: 'Discount (THB)',
    quoteNotes: 'Terms & Payment Notes',
    quoteAddProduct: 'Add Product to Quotation',
    quotePreviewHeading: 'Official Quotation',
    quoteNumberLabel: 'Quote No.',
    quoteDateLabel: 'Issue Date',
    quotePrintPdf: 'Print / Save PDF',
    quoteCopyLine: 'Copy for LINE',
    quoteSaveHistory: 'Save Draft',
    quoteConvertSale: 'Record as Sale',
    quoteCopiedToast: 'Quotation text copied to clipboard for LINE',
    quoteSavedToast: 'Quotation saved to history',
    quoteConvertedToast: 'Converted quotation into an income ledger entry',
    quoteHistoryTitle: 'Saved Quotations',
    quoteNoItems: 'No items added yet. Select products on the left to build a quote.',
    quoteSubtotal: 'Items Subtotal',
    quoteGrandTotal: 'Grand Total',
    quoteColItem: 'Product',
    quoteColQty: 'Qty',
    quoteColPriceKg: 'Rate/kg',
    quoteColTotal: 'Amount',
    accountTitle: 'Business Profile & Data Backup',
    accountSubtitle: 'Manage quotation header details, Co sale-PD contact email, and JSON backups',
    profileSection: 'Quotation Header Details',
    companyNameLabel: 'Company Name',
    branchNameLabel: 'Branch / Workspace ID',
    emailLabel: 'Primary Email (Gmail)',
    phoneLabel: 'Contact Phone',
    taxIdLabel: 'Tax ID',
    bankAccountLabel: 'Bank Transfer Account',
    addressLabel: 'Business Address',
    saveProfile: 'Save Business Profile',
    profileSavedToast: 'Business profile updated',
    syncStatusSection: 'Local Storage & Backup Status',
    localTransactionsCount: 'Stored Ledger Entries',
    localQuotationsCount: 'Saved Quotations',
    lastBackupLabel: 'Last JSON Backup',
    neverBackedUp: 'No backup exported yet',
    exportJson: 'Export Backup (JSON)',
    importJson: 'Import Backup (JSON)',
    resetDemoData: 'Reset Sample Data',
    resetConfirmText: 'Click again to confirm reset',
    defaultLanguageLabel: 'Interface Language',
    backupRestoredToast: 'Backup restored successfully',
    invalidBackupToast: 'Invalid backup file format',
  },
  mm: {
    brandName: 'ကိုင်နမ်ချုပ် ကုမ္ပဏီ',
    subBrand: 'Co sale-PD',
    pageTitle: 'စာရင်းသွင်းရန်နှင့် ကြက်သားရွေးချယ်ရန်',
    pageSubtitle: 'နောက်ဆုံးဈေးနှုန်းစာရင်းမှ ကြက်သားရွေးချယ်ပါ (ဘတ်/ကီလို)',
    tabIncome: 'ဝင်ငွေ (အရောင်း)',
    tabExpense: 'ထွက်ငွေ (ကုန်ကျစရိတ်)',
    labelCustomer: 'ဖောက်သည်အမည် / အကြောင်းအရာ',
    placeholderCustomer: 'ဥပမာ - ဂျေဖွန် ကြက်ဆီထမင်းဆိုင်',
    labelSearch: 'ကြက်သားအမျိုးအစား ရှာဖွေရန်',
    placeholderSearch: 'တောင်ပံ၊ ပေါင်သား၊ ကြက်ကင်...',
    catAll: 'အားလုံး',
    catFresh: 'ကြက်သားစိမ်း',
    catGrilled: 'ကြက်ကင်',
    catPromo: 'ပရိုမိုးရှင်း',
    expenseBoxTitle: 'အထွေထွေကုန်ကျစရိတ် ထည့်သွင်းပါ (ဘတ်)',
    expenseQuickLabel: 'အမြန်ကုန်ကျစရိတ် အမျိုးအစား',
    expensePresets: ['ရေခဲနှင့် အအေးခန်းခ', 'ပို့ဆောင်ခ / ဆီဖိုး', 'ထုပ်ပိုးခ', 'ကြက်သားကုန်ကြမ်း'],
    toastSaved: 'စက်ထဲတွင် သိမ်းပြီး Co sale-PD နှင့် ချိတ်ဆက်ပြီးပါပြီ',
    totalLabel: 'ရွေးချယ်ထားသော စုစုပေါင်း',
    btnSave: 'စာရင်းသွင်းမည်',
    btnSendToQuote: 'ဈေးနှုန်းလွှာသို့ပို့မည်',
    btnClear: 'ဖျက်မည်',
    perKg: 'ကီလို',
    perUnit: 'အိတ်/ခု',
    noProductsFound: 'ကိုက်ညီသော ကြက်သားမတွေ့ပါ',
    selectedItemsCount: 'ရွေးချယ်ထားသော အမျိုးအစား',
    navSummary: 'အကျဉ်းချုပ်',
    navRecord: 'စာရင်းသွင်း',
    navQuote: 'ဈေးနှုန်းလွှာ',
    navAuth: 'Gmail အကောင့်',
    summaryTitle: 'ဝင်ငွေ-ထွက်ငွေ စာရင်းအကျဉ်းချုပ်',
    summarySubtitle: 'လက်ကားကြက်သား ရောင်းဝယ်မှုနှင့် ငွေစာရင်းမှတ်တမ်း',
    netBalance: 'အသားတင် လက်ကျန်ငွေ',
    totalIncome: 'စုစုပေါင်း ဝင်ငွေ',
    totalExpense: 'စုစုပေါင်း ထွက်ငွေ',
    totalVolume: 'စုစုပေါင်း ရောင်းအား',
    filterAll: 'အားလုံး',
    filterIncome: 'ဝင်ငွေ',
    filterExpense: 'ထွက်ငွေ',
    searchLedgerPlaceholder: 'ဖောက်သည်အမည် သို့မဟုတ် ပစ္စည်းရှာရန်...',
    exportCsv: 'CSV ဒေါင်းလုဒ်လုပ်မည်',
    emptyLedgerTitle: 'စာရင်းမှတ်တမ်း မရှိသေးပါ',
    emptyLedgerDesc: 'စာရင်းအသစ်သွင်းပြီး ရောင်းအားကို စတင်စစ်ဆေးပါ',
    goToRecord: 'စာရင်းသွင်းရန် သွားမည်',
    deleteConfirm: 'ဤစာရင်းကို ဖျက်မည်လား?',
    deleteAction: 'ဖျက်မည်',
    cancelAction: 'မဖျက်တော့ပါ',
    incomeRatio: 'ဝင်ငွေအချိုး',
    expenseRatio: 'ထွက်ငွေအချိုး',
    kgUnit: 'ကီလို',
    entriesUnit: 'ခု',
    quoteTitle: 'လက်ကား ဈေးနှုန်းလွှာ ဖန်တီးရန်',
    quoteSubtitle: 'PDF ထုတ်ရန် သို့မဟုတ် LINE မှပို့ရန် စာသားကူးယူနိုင်သည်',
    quoteImportCart: 'ရွေးထားသောစာရင်းမှ ယူမည်',
    quoteCustomerName: 'ဖောက်သည် / ဆိုင်အမည်',
    quoteCustomerPhone: 'ဖုန်း / LINE ID',
    quoteDeliveryAddress: 'ပို့ဆောင်မည့်လိပ်စာ',
    quoteValidity: 'သက်တမ်း (ရက်)',
    quoteDeliveryFee: 'ပို့ဆောင်ခ (ဘတ်)',
    quoteDiscount: 'လျှော့ဈေး (ဘတ်)',
    quoteNotes: 'မှတ်ချက် / ငွေပေးချေမှု',
    quoteAddProduct: 'ပစ္စည်းထပ်ထည့်ရန်',
    quotePreviewHeading: 'တရားဝင် ဈေးနှုန်းလွှာ',
    quoteNumberLabel: 'စာရွက်အမှတ်',
    quoteDateLabel: 'ရက်စွဲ',
    quotePrintPdf: 'PDF ထုတ်မည်',
    quoteCopyLine: 'LINE အတွက် ကူးယူမည်',
    quoteSaveHistory: 'သိမ်းဆည်းမည်',
    quoteConvertSale: 'ဝင်ငွေစာရင်းသွင်းမည်',
    quoteCopiedToast: 'ဈေးနှုန်းလွှာစာသားကို ကူးယူပြီးပါပြီ',
    quoteSavedToast: 'ဈေးနှုန်းလွှာကို မှတ်တမ်းတွင် သိမ်းပြီးပါပြီ',
    quoteConvertedToast: 'ဈေးနှုန်းလွှာကို ဝင်ငွေစာရင်းသို့ ထည့်သွင်းပြီးပါပြီ',
    quoteHistoryTitle: 'သိမ်းဆည်းထားသော ဈေးနှုန်းလွှာများ',
    quoteNoItems: 'ပစ္စည်းမထည့်ရသေးပါ။ ဘယ်ဘက်မှ ရွေးချယ်ပါ။',
    quoteSubtotal: 'ပစ္စည်းတန်ဖိုး',
    quoteGrandTotal: 'စုစုပေါင်း ကျသင့်ငွေ',
    quoteColItem: 'ပစ္စည်းအမည်',
    quoteColQty: 'အရေအတွက်',
    quoteColPriceKg: 'နှုန်း/ကီလို',
    quoteColTotal: 'သင့်ငွေ',
    accountTitle: 'ကုမ္ပဏီအချက်အလက်နှင့် ဒေတာသိမ်းဆည်းမှု',
    accountSubtitle: 'ဈေးနှုန်းလွှာခေါင်းစီးနှင့် Co sale-PD ဒေတာအရန်သိမ်းဆည်းရန်',
    profileSection: 'ဈေးနှုန်းလွှာပေါ်ရှိ ကုမ္ပဏီအချက်အလက်',
    companyNameLabel: 'ကုမ္ပဏီအမည်',
    branchNameLabel: 'ဆိုင်ခွဲ / Workspace ID',
    emailLabel: 'အဓိကအီးမေးလ် (Gmail)',
    phoneLabel: 'ဆက်သွယ်ရန်ဖုန်း',
    taxIdLabel: 'အခွန်နံပါတ်',
    bankAccountLabel: 'ဘဏ်အကောင့်',
    addressLabel: 'လိပ်စာ',
    saveProfile: 'အချက်အလက်သိမ်းမည်',
    profileSavedToast: 'ကုမ္ပဏီအချက်အလက်ကို သိမ်းဆည်းပြီးပါပြီ',
    syncStatusSection: 'စက်တွင်းဒေတာနှင့် Backup အခြေအနေ',
    localTransactionsCount: 'သိမ်းဆည်းထားသော စာရင်းများ',
    localQuotationsCount: 'သိမ်းဆည်းထားသော ဈေးနှုန်းလွှာများ',
    lastBackupLabel: 'နောက်ဆုံး Backup လုပ်ခဲ့သည့်အချိန်',
    neverBackedUp: 'Backup မလုပ်ရသေးပါ',
    exportJson: 'Backup ထုတ်မည် (JSON)',
    importJson: 'Backup ပြန်သွင်းမည် (JSON)',
    resetDemoData: 'နမူနာဒေတာ ပြန်ထည့်မည်',
    resetConfirmText: 'အတည်ပြုရန် ထပ်နှိပ်ပါ',
    defaultLanguageLabel: 'ဘာသာစကား',
    backupRestoredToast: 'Backup ဒေတာကို ပြန်လည်ထည့်သွင်းပြီးပါပြီ',
    invalidBackupToast: 'Backup ဖိုင်ပုံစံ မှားယွင်းနေပါသည်',
  },
};
