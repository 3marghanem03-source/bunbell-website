export type Offer = {
  itemId: string;
  price: number;
  contents: string;
};

export const weekendOffer = {
  title: 'عرض نهاية الأسبوع',
  condition: 'الجمعة والسبت، داخل المطعم فقط، لنهاية السنة',
  /** 0 = Sunday ... 6 = Saturday, evaluated in Asia/Amman */
  validDays: [5, 6],
  /** Last calendar day of the offer, inclusive. Everything about the offer disappears after it. */
  endDate: '2026-12-31',
  offers: [
    { itemId: 'sharing-box-4', price: 12, contents: '4 ساندويش من اختيارك، 2 بطاطا، ماتركس كولا 1 لتر' },
    { itemId: 'sharing-box-6', price: 18, contents: '6 ساندويش من اختيارك، 4 بطاطا، ماتركس كولا 1 لتر' },
  ] as Offer[],
};
