import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, countries, faqs, features, services, steps, testimonials } from "@/lib/data";
import { Container, PrimaryButton, SectionHeading } from "@/components/ui";
import { MotionSection, reveal } from "@/components/Motion";
import FAQAccordion from "@/components/FAQAccordion";
import WhatsAppLink from "@/components/WhatsAppLink";

const officeMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7418.073016431557!2d39.207418!3d21.623501!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x9dd42fa6edeb8d75!2z2KfZhNmF2YbYtdipINin2YTYsNmH2KjZitipINmE2YTYpdiz2KrZgtiv2KfZhQ!5e0!3m2!1sar!2sus!4v1656880675871!5m2!1sar!2sus";
const officeMapOpenUrl = "https://share.google/k5oktwqY9Y4l20ZM0";

function OfficeMapCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] shadow-soft">
      <iframe
        title="موقع شركة المنصة الذهبية على الخريطة"
        src={officeMapEmbedUrl}
        className={compact ? "h-72 w-full border-0" : "h-[28rem] w-full border-0"}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <Link
        href={officeMapOpenUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 border-t border-white/10 bg-white/78 px-5 py-4 text-sm font-black text-ink-950 transition hover:bg-gold-200"
      >
        فتح الموقع في خرائط Google
        <ExternalLink className="h-4 w-4" />
      </Link>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <MotionSection {...reveal} className="section-pad surface-light">
      <Container>
        <SectionHeading
          eyebrow="لماذا المنصة"
          title="تفاصيل صغيرة تصنع تجربة استقدام أكثر طمأنينة"
          body="نقدم خدمة هادئة ومنظمة، تجمع بين المتابعة الرقمية، الخبرة العملية، والوضوح في كل مرحلة."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div key={item.title} className="luxury-border rounded-[2rem] bg-white/[0.045] p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
              <item.icon className="h-12 w-12 text-gold-200" />
              <h3 className="arabic-heading mt-7 max-w-sm text-xl font-black text-white md:text-2xl">{item.title}</h3>
              <p className="mt-5 text-lg leading-10 text-white/62">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </MotionSection>
  );
}

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const supportWhatsAppUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("مرحبًا، أريد التواصل مع الدعم والمتابعة")}`;

  return (
    <MotionSection {...reveal} className={compact ? "py-10 surface-light" : "section-pad bg-ink-950"}>
      <Container>
        {!compact ? (
          <SectionHeading
            eyebrow="خدماتنا"
            title="حلول استقدام مصممة لاحتياج الأسرة"
            body="بطاقات خدمة واضحة تساعدك على اختيار المسار المناسب بسرعة."
          />
        ) : null}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const isSupportService = service.title === "الدعم والمتابعة";
            const href = isSupportService ? supportWhatsAppUrl : service.href;
            const cardContent = (
              <>
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gold-200/12 text-gold-100 transition group-hover:bg-gold-200 group-hover:text-ink-950">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="arabic-heading mt-8 max-w-sm text-xl font-black text-white md:text-2xl">{service.title}</h3>
                <p className="mt-5 text-lg leading-10 text-white/62">{service.body}</p>
              </>
            );
            const cardClassName = "group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-200/35";

            return isSupportService ? (
              <WhatsAppLink key={service.title} href={href} className={cardClassName}>
                {cardContent}
              </WhatsAppLink>
            ) : (
              <Link key={service.title} href={href} className={cardClassName}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </Container>
    </MotionSection>
  );
}

export function StepsTimeline() {
  return (
    <MotionSection {...reveal} className="section-pad bg-gradient-to-b from-ink-900 to-ink-850">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeading
            align="start"
            eyebrow="رحلة الاستقدام"
            title="خطوات مختصرة ومتابعة واضحة"
            body="صممنا رحلة الطلب لتكون مفهومة، بلا ازدحام في التفاصيل، وبقرارات واضحة في الوقت المناسب."
          />
          <div className="grid gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-5 rounded-3xl border border-white/10 bg-ink-950/72 p-5">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-200 text-ink-950">
                  <step.icon className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-sm font-black text-gold-100">0{index + 1}</span>
                  <h3 className="arabic-heading mt-2 text-xl font-black text-white">{step.title}</h3>
                  <p className="mt-3 leading-9 text-white/62">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </MotionSection>
  );
}

export function CountriesSection({
  compact = false, adLanding = false
}: { compact?: boolean; adLanding?: boolean }) {
  const measured = adLanding && compact && process.env.VERCEL_ENV === "production";
  const buttonStyle = "mt-2 inline-flex min-h-11 w-full max-w-[17rem] items-center justify-center gap-2 rounded-full bg-gold-200 px-2 text-sm font-black text-ink-950 transition hover:-translate-y-0.5 hover:bg-gold-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:mt-5 md:min-h-12 md:text-base";
  const buildCountryWhatsAppUrl = (countryName: string) => {
    const message = adLanding
      ? `السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من ${countryName}.`
      : `مرحبًا، أريد طلب استقدام\nالجنسية: ${countryName}`;
    return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="available-countries" aria-label="الدول المتاحة" className={compact ? "surface-light pb-9 pt-4 md:py-10" : "section-pad surface-light"}>
      <Container>
        {!compact && (
          <SectionHeading eyebrow="دول الاستقدام" title="السير الذاتية المتاحة"
            body="اختر الدولة لطلب السير الذاتية عبر واتساب." />
        )}
        {measured && (
          <p id="ad-notice" className="mx-auto mb-3 max-w-3xl text-center text-xs leading-6 text-ink-900 md:text-sm">
            باختيار «اطلب السير الذاتية» توافق على استخدام رقم الطلب لقياس وصول رسالتك عبر Google Ads.
          </p>
        )}
        <div className={`mx-auto grid max-w-6xl gap-3 md:grid-cols-3 md:gap-5 ${compact ? "" : "mt-8"}`}>
          {countries.map(country => (
            <article key={country.code} className="grid grid-cols-[27%_1fr] items-center overflow-hidden rounded-2xl border border-ink-950/10 bg-white shadow-sm md:flex md:flex-col md:rounded-3xl md:shadow-soft">
              <div className="flex flex-col items-center gap-1.5 ps-2 md:w-full md:gap-0 md:ps-0">
                <img src={country.flag} alt={`علم ${country.name}`} width="640" height="400"
                  className="aspect-[1.85] w-full max-w-[6.5rem] rounded-md object-cover object-left shadow-sm md:max-w-none md:rounded-none" />
                <span className="text-[10px] font-extrabold uppercase text-ink-800 md:hidden" lang="en">{country.en}</span>
              </div>
              <div className="flex w-full flex-col items-center px-2 py-2 text-center md:flex-1 md:px-4 md:py-6">
                <h3 className="arabic-heading text-xl font-black text-ink-950 md:text-3xl">{country.name}</h3>
                <span className="mt-1 hidden text-xs font-black uppercase tracking-wide text-ink-800 md:block" lang="en">{country.en}</span>
                <p className="mt-0.5 text-xs font-bold leading-6 text-ink-900 md:mt-3 md:text-base">مدة الوصول {country.duration}</p>
                <p className="hidden text-sm leading-7 text-ink-800 md:block">التعاقد والدفع عن طريق مساند</p>
                {measured ? (
                  <form method="post" action="/api/country-order" target="_blank" rel="noopener" className="w-full">
                    <input type="hidden" name="country" value={country.code} />
                    <button type="submit" name="measure" value="yes" className={buttonStyle} data-country={country.code}
                      aria-describedby="ad-notice" aria-label={`اطلب السير الذاتية من ${country.name} عبر واتساب`}>
                      <MessageCircle size={18} aria-hidden="true" /> اطلب السير الذاتية
                    </button>
                    <WhatsAppLink href={buildCountryWhatsAppUrl(country.name)}
                      className="mx-auto flex min-h-9 w-fit items-center px-3 text-xs font-bold text-ink-800 underline underline-offset-4"
                      aria-label={`طلب من ${country.name} دون قياس الإعلان`}>
                      طلب دون قياس الإعلان
                    </WhatsAppLink>
                  </form>
                ) : (
                  <WhatsAppLink href={buildCountryWhatsAppUrl(country.name)} data-country={country.code}
                    aria-label={`اطلب السير الذاتية من ${country.name} عبر واتساب`} className={buttonStyle}>
                    <MessageCircle size={18} aria-hidden="true" /> اطلب السير الذاتية
                  </WhatsAppLink>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-sm font-semibold text-ink-800 md:hidden">التعاقد والدفع عن طريق مساند</p>
      </Container>
    </section>
  );
}

export function Testimonials() {
  return (
    <MotionSection {...reveal} className="section-pad bg-gradient-to-b from-ink-900 to-ink-850">
      <Container>
        <SectionHeading eyebrow="آراء العملاء" title="ثقة تبنى بالوضوح والمتابعة" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[2rem] border border-white/10 bg-ink-950/70 p-8">
              <p className="text-3xl font-black text-gold-200">"</p>
              <p className="mt-2 min-h-24 text-lg leading-9 text-white/72">{item.quote}</p>
              <p className="mt-7 text-lg font-black text-white">{item.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </MotionSection>
  );
}

export function FAQSection({ compact = false }: { compact?: boolean }) {
  return (
    <MotionSection {...reveal} className={compact ? "py-10 surface-light" : "section-pad surface-light"}>
      <Container>
        {!compact ? (
          <SectionHeading
            eyebrow="الأسئلة الشائعة"
            title="إجابات سريعة قبل بدء الطلب"
            body="جمعنا أهم الأسئلة التي تساعدك على فهم رحلة الاستقدام وخيارات الخدمة."
          />
        ) : null}
        <div className="mx-auto mt-12 max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </Container>
    </MotionSection>
  );
}

export function ContactCTA() {
  return (
    <MotionSection {...reveal} className="section-pad bg-gradient-to-b from-ink-900 to-ink-850">
      <Container>
        <div className="luxury-border overflow-hidden rounded-[2rem] bg-premium-line p-6 md:p-10">
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-stretch">
            <div className="order-2 xl:order-1">
              <OfficeMapCard compact />
            </div>
            <div className="order-1 xl:order-2">
              <span className="text-sm font-black text-gold-100">ابدأ الآن</span>
              <h2 className="arabic-heading mt-5 max-w-4xl text-3xl font-black text-white md:text-[2.35rem] lg:text-[2.8rem]">
                دع فريق المنصة يرتب طلبك القادم بثقة
              </h2>
              <p className="mt-8 max-w-3xl text-lg leading-10 text-white/68">
                اترك بياناتك وسيتواصل معك مستشار الخدمة لتحديد الدولة، نوع الخدمة، والمتطلبات المناسبة.
              </p>
              <div className="mt-7">
                <PrimaryButton href="/contact">طلب استقدام</PrimaryButton>
              </div>
              <div className="mt-8 grid gap-3 md:grid-cols-3 xl:grid-cols-1">
                <Link href={`tel:${contact.phone}`} className="flex items-center gap-3 rounded-3xl bg-ink-950/62 p-5">
                  <Phone className="h-5 w-5 text-gold-100" />
                  <span className="font-bold text-white">{contact.phone}</span>
                </Link>
                <WhatsAppLink href={`https://wa.me/${contact.whatsapp}`} className="flex items-center gap-3 rounded-3xl bg-ink-950/62 p-5">
                  <MessageCircle className="h-5 w-5 text-gold-100" />
                  <span className="font-bold text-white">{contact.mobileDisplay}</span>
                </WhatsAppLink>
                <Link href={`mailto:${contact.email}`} className="flex items-center gap-3 rounded-3xl bg-ink-950/62 p-5">
                  <Mail className="h-5 w-5 text-gold-100" />
                  <span className="font-bold text-white">{contact.email}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </MotionSection>
  );
}

export function OfficeLocationSection() {
  return (
    <MotionSection {...reveal} className="section-pad surface-light">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <SectionHeading
            align="start"
            eyebrow="موقع المكتب"
            title="زورونا في موقع شركة المنصة الذهبية"
            body="يمكنك فتح الموقع مباشرة في خرائط Google أو استعراض موقع المكتب من الخريطة التفاعلية."
          />
          <OfficeMapCard />
        </div>
      </Container>
    </MotionSection>
  );
}

export function ContactBlock() {
  return (
    <section className="surface-light pb-24 pt-36 md:pb-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              align="start"
              eyebrow="تواصل معنا"
              title="نحن قريبون من طلبك"
              body="تواصل مباشرة عبر القنوات الرسمية أو افتح موقع المكتب على الخريطة، وسيعود لك فريقنا بخطوة واضحة."
            />
            <div className="mt-8 grid gap-3">
              <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <MapPin className="h-5 w-5 text-gold-100" />
                <span className="text-white/78">{contact.address}</span>
              </div>
              <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <Phone className="h-5 w-5 text-gold-100" />
                <span className="text-white/78">{contact.phone}</span>
              </div>
              <WhatsAppLink href={`https://wa.me/${contact.whatsapp}`} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <MessageCircle className="h-5 w-5 text-gold-100" />
                <span className="text-white/78">{contact.mobileDisplay}</span>
              </WhatsAppLink>
              <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <Mail className="h-5 w-5 text-gold-100" />
                <span className="text-white/78">{contact.email}</span>
              </div>
            </div>
          </div>
          <OfficeMapCard />
        </div>
      </Container>
    </section>
  );
}
