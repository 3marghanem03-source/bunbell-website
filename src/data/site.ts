export type Shift = {
  /** 0 = Sunday ... 6 = Saturday */
  day: number;
  label: string;
  /** 24-hour "HH:MM". A closing time earlier than the opening time falls on the next day. */
  open: string;
  close: string;
};

export const site = {
  name: 'BUNBELL',
  tagline: 'Ring the Flavor',
  /** Public address of the site, without a trailing slash. Needed for social previews; empty until the domain is known. */
  url: 'https://3marghanem03-source.github.io/bunbell-website',
  title: 'BUNBELL | برغر خلف الجامعة الأردنية، عمّان',
  description:
    'برغر لحمة ودجاج، راب، وبوكسات مشاركة من BUNBELL، خلف الجامعة الأردنية في عمّان. شوف المنيو واطلب على واتساب.',
  timezone: 'Asia/Amman',
  /** International format, digits only. */
  whatsapp: '962780730405',
  phones: ['0780730405', '0790805557'],
  address: 'شارع البوابة الشمالية، بعد إشارة حضرموت، مقابل مركز الجامعة الاستثماري',
  mapUrl: 'https://maps.app.goo.gl/k8jWz6Rkbq26Kz6V7',
  instagram: { url: 'https://www.instagram.com/bunbell.res', handle: '@bunbell.res', followers: '+9,300' },
  /** Listed in the order shown on the page. */
  hours: [
    { day: 6, label: 'السبت', open: '10:00', close: '02:00' },
    { day: 0, label: 'الأحد', open: '10:00', close: '02:00' },
    { day: 1, label: 'الاثنين', open: '10:00', close: '02:00' },
    { day: 2, label: 'الثلاثاء', open: '10:00', close: '02:00' },
    { day: 3, label: 'الأربعاء', open: '10:00', close: '02:00' },
    { day: 4, label: 'الخميس', open: '10:00', close: '04:00' },
    { day: 5, label: 'الجمعة', open: '14:00', close: '04:00' },
  ] as Shift[],
};

export const navLinks = [
  { href: '#menu', label: 'المنيو' },
  { href: '#layers', label: 'طبقات النكهة' },
  { href: '#sharing', label: 'بوكس المشاركة' },
  { href: '#location', label: 'موقعنا' },
];
