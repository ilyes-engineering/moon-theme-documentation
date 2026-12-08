import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './changelog.module.css';

const updates = [
  {
    date: '٨ ديسمبر ٢٠٢٦',
    dateTime: '2026-12-08',
    changes: [
      {
        type: 'تحسين',
        title: 'إضافة مكوّن المنتج الرئيسي',
        description:
          'مكوّن جديد في الصفحة الرئيسية يعرض منتجًا مختارًا مع معرض صوره وسعره ووصفه وزر الإضافة إلى السلة.',
        link: '/docs/tutorial-basics/main-product',
        linkLabel: 'اقرأ دليل المنتج الرئيسي',
      },
      {
        type: 'تحسين',
        title: 'خيارات المنتج في البطاقة',
        description:
          'عرض ألوان المنتج ومقاساته في بطاقته ليختار العميل قبل الإضافة إلى السلة، مع تحديث السعر بحسب الاختيار.',
        link: '/docs/tutorial-extras/product-card-options',
        linkLabel: 'اقرأ دليل خيارات المنتج',
      },
      {
        type: 'تحسين',
        title: 'المعاينة السريعة لصور المنتج',
        description:
          'أيقونة عين في بطاقة المنتج تفتح نافذة تعرض صور المنتج وسعره من دون مغادرة الصفحة.',
        link: '/docs/tutorial-extras/product-quick-view',
        linkLabel: 'اقرأ دليل المعاينة السريعة',
      },
      {
        type: 'تحسين',
        title: 'زر واتساب والبريد الإلكتروني',
        description:
          'شرح تفعيل الزرين العائمين في كل صفحات المتجر وإعداد روابطهما، مع فيديو توضيحي.',
        link: '/docs/tutorial-extras/whatsapp-email',
        linkLabel: 'اقرأ دليل زر واتساب والبريد',
      },
    ],
  },
  {
    date: '٢٢ نوفمبر ٢٠٢٦',
    dateTime: '2026-11-22',
    changes: [
      {
        type: 'تحسين',
        title: 'إضافة دليل النافذة الترويجية',
        description:
          'دليل عربي لإعداد النافذة الترويجية، وإضافة الصورة والروابط والوسوم وتاريخ انتهاء العرض، مع فيديوهات الشرح والمعاينة.',
        link: '/docs/tutorial-extras/popup-promo',
        linkLabel: 'اقرأ دليل النافذة الترويجية',
      },
      {
        type: 'تحسين',
        title: 'إضافة دليل أيقونات التواصل',
        description:
          'شرح تفعيل أيقونتي واتساب والبريد الإلكتروني وإعداد بيانات التواصل، مع صورة الإعدادات وفيديو توضيحي.',
        link: '/docs/tutorial-extras/contact-icons',
        linkLabel: 'اقرأ دليل أيقونات التواصل',
      },
    ],
  },
  {
    date: '١٨ أكتوبر ٢٠٢٦',
    dateTime: '2026-10-18',
    changes: [
      {
        type: 'تحسين',
        title: 'إضافة دليل مكوّن البنرات المميزة',
        description:
          'شرح إعداد صور البنرات ونصوصها ومواضعها، وتخصيص الصور الإضافية وخيارات عرض الشرائح وتأثيرات الانتقال.',
        link: '/docs/tutorial-basics/special-banner',
        linkLabel: 'اقرأ دليل البنرات المميزة',
      },
    ],
  },
  {
    date: '٦ أكتوبر ٢٠٢٦',
    dateTime: '2026-10-06',
    changes: [
      {
        type: 'تحسين',
        title: 'إضافة مكوّن شبكة الروابط',
        description:
          'دمج مكوّن شبكة الروابط الجديد، مع إمكانية تخصيص العنوان والعنوان الفرعي والمحاذاة وصورة الفاصل وإضافة ستة روابط بصورها وعناوينها.',
        link: '/docs/tutorial-basics/grid_links',
        linkLabel: 'اقرأ دليل شبكة الروابط',
      },
    ],
  },
  {
    date: '٥ أكتوبر ٢٠٢٦',
    dateTime: '2026-10-05',
    changes: [
      {
        type: 'تحسين',
        title: 'تحديث طريقة عرض آراء العملاء',
        description:
          'تغيير تصميم قسم آراء العملاء لعرض التقييمات في بطاقات تتحرك أفقياً.',
        link: '/docs/tutorial-basics/testimonials',
        linkLabel: 'اقرأ دليل آراء العملاء',
      },
      {
        type: 'إصلاح',
        title: 'تحسين ألوان أيقونات شريط التنقل السفلي',
        description:
          'إصلاح ألوان الأيقونات في شريط التنقل السفلي على الجوال لتظهر بوضوح أكبر.',
        link: '/docs/intro',
        linkLabel: 'تصفّح دليل القالب',
      },
    ],
  },
];

export default function Changelog() {
  return (
    <Layout
      title="سجل التغييرات"
      description="آخر التحديثات والتحسينات في قالب Moon">
      <main className={styles.page}>
        <div className="container">
          <header className={styles.header}>
            <span className={styles.eyebrow}>قالب Moon</span>
            <Heading as="h1">سجل التغييرات</Heading>
            <p>تابع آخر التحسينات والإصلاحات التي أُضيفت إلى القالب.</p>
          </header>

          <section className={styles.timeline} aria-label="التحديثات الأخيرة">
            {updates.map((update) => (
              <section className={styles.release} key={update.dateTime}>
                <div className={styles.dateMarker}>
                  <span className={styles.dot} aria-hidden="true" />
                  <time dateTime={update.dateTime}>{update.date}</time>
                </div>
                <div className={styles.changes}>
                  {update.changes.map((change) => (
                    <article className={styles.change} key={change.title}>
                      <div className={styles.changeHeader}>
                        <Heading as="h2">{change.title}</Heading>
                        <span
                          className={`${styles.badge} ${
                            change.type === 'إصلاح'
                              ? styles.fix
                              : styles.improvement
                          }`}>
                          {change.type}
                        </span>
                      </div>
                      <p>{change.description}</p>
                      <Link className={styles.tutorialLink} to={change.link}>
                        {change.linkLabel}
                        <span aria-hidden="true"> ←</span>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </section>
        </div>
      </main>
    </Layout>
  );
}
