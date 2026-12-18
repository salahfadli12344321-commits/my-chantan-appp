import { useEffect, useState } from "react"
import { ArrowRight, Facebook, Gem, Instagram, Menu, MessageCircle, Moon, ShieldCheck, ShoppingBag, Sun, Truck } from "lucide-react"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"

const categories = [
  { name: "الأساور", image: "/assets/aurateck-bracelet-fleur.webp", note: "تفاصيل تكمّل إطلالتك" },
  { name: "القلائد", image: "/assets/aurateck-collier-papillon.webp", note: "لمسة رقيقة كل يوم" },
  { name: "الهدايا", image: "/assets/aurateck-pack-elegance.webp", note: "اختيارات للمناسبات" },
]

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    return () => document.documentElement.classList.remove("dark")
  }, [isDark])
  return <button type="button" onClick={() => setIsDark((value) => !value)} aria-label={isDark ? "العودة إلى المظهر الفاتح" : "تفعيل المظهر الداكن"} aria-pressed={isDark} className="fixed bottom-5 start-5 z-[60] grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-foreground shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    {isDark ? <Sun size={20} /> : <Moon size={20} />}
  </button>
}

export function AurateckHeader({ cartCount }: { cartCount: number }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/88 text-foreground shadow-sm backdrop-blur-xl transition-all duration-300">
    <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 md:px-8" aria-label="التنقل الرئيسي">
      <a href="#الرئيسية" className="flex flex-col items-center justify-center gap-0.5" aria-label="Bella Bijoux — الرئيسية"><span className="relative h-9 w-9 overflow-hidden sm:h-10 sm:w-10"><img src="/assets/bella-bijoux-logo.webp" alt="شعار المتجر: حرف B ووجه امرأة" className="absolute left-1/2 top-1/2 h-[128%] w-[128%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" /></span><span className="text-[9px] font-semibold leading-none tracking-wide sm:text-[10px]">Bella Bijoux</span></a>
      <div className={`${menuOpen ? "absolute inset-x-3 top-[76px] flex flex-col rounded-2xl border border-border bg-background/95 p-3 text-foreground shadow-lg backdrop-blur-xl" : "hidden"} gap-1 text-sm md:static md:flex md:flex-row md:items-center md:gap-1 md:rounded-full md:border-0 md:bg-secondary/55 md:p-1 md:text-inherit md:shadow-none md:backdrop-blur-none`}>
        <a onClick={() => setMenuOpen(false)} href="#الرئيسية" className="rounded-full px-4 py-2.5 transition-colors hover:bg-background hover:text-primary md:py-2">الرئيسية</a>
        <a onClick={() => setMenuOpen(false)} href="#الفئات" className="rounded-full px-4 py-2.5 transition-colors hover:bg-background hover:text-primary md:py-2">المجموعات</a>
        <a onClick={() => setMenuOpen(false)} href="#المنتجات" className="rounded-full px-4 py-2.5 transition-colors hover:bg-background hover:text-primary md:py-2">المنتجات</a>
        <a onClick={() => setMenuOpen(false)} href="#تواصل" className="rounded-full px-4 py-2.5 transition-colors hover:bg-background hover:text-primary md:py-2">تواصل معنا</a>
      </div>
      <div className="flex items-center gap-2">
        <a href="#تواصل" aria-label="إنستغرام" className="hidden h-10 w-10 place-items-center transition-transform hover:scale-110 sm:grid"><Instagram size={21} /></a>
        <a href="#إتمام-الطلب" aria-label="اطلب الآن" className={`relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-transform hover:scale-[1.03] ${scrolled ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}><ShoppingBag size={17} /><span className="hidden sm:inline">السلة</span><span className="grid h-5 min-w-5 place-items-center rounded-full bg-background/90 px-1 text-xs text-foreground">{cartCount}</span></a>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}><Menu size={20} /></button>
      </div>
    </nav>
  </header>
}

export function AurateckHero() {
  return <section id="الرئيسية" className="relative isolate min-h-[540px] scroll-mt-20 overflow-hidden bg-background/25 text-foreground md:min-h-[610px]">
    <div className="mx-auto flex min-h-[540px] max-w-7xl items-center px-5 pb-10 pt-28 md:min-h-[610px] md:px-8">
      <MotionReveal eager className="max-w-2xl">
        <MotionItem><div className="mb-5 flex items-center gap-3 text-accent"><Gem size={27} strokeWidth={1.4} /><span className="text-sm tracking-[0.18em]">BELLA BIJOUX</span></div></MotionItem>
        <MotionItem><h1 className="max-w-xl font-display text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[1.08]">الأناقة في <span className="text-primary">كل تفصيل.</span></h1></MotionItem>
        <MotionItem><p className="mt-5 max-w-lg text-base leading-8 text-foreground/80 md:text-lg">مجوهرات وإكسسوارات أنيقة تضيف لمسة خاصة إلى إطلالتك كل يوم.</p></MotionItem>
        <MotionItem><a href="#الفئات" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 font-semibold text-accent-foreground transition-transform hover:scale-[1.03]">اكتشفي مجموعاتنا <ArrowRight size={18} className="rtl:rotate-180" /></a></MotionItem>
      </MotionReveal>
    </div>
  </section>
}

export function BenefitsStrip() {
  const benefits = [
    { icon: Gem, title: "أناقة وذوق", detail: "اختيارات تكمّل أسلوبك" },
    { icon: Truck, title: "طلب بسيط", detail: "أرسلي طلبك بخطوات واضحة" },
    { icon: ShieldCheck, title: "اختيار بعناية", detail: "تشكيلة مختارة لكِ" },
  ]
  return <section className="border-b border-border bg-secondary/80 px-4 py-5 md:px-8"><div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3 sm:gap-6">{benefits.map(({ icon: Icon, title, detail }) => <div key={title} className="flex items-center gap-3"><Icon size={31} strokeWidth={1.4} className="shrink-0 text-primary" /><div><p className="font-semibold">{title}</p><p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{detail}</p></div></div>)}</div></section>
}

export function AccessoryCategories({ active, onChange }: { active: string; onChange: (value: string) => void }) {
  return <section id="الفئات" className="scroll-mt-20 bg-background px-4 py-12 md:px-8 md:py-14"><div className="mx-auto max-w-7xl">
    <MotionReveal><MotionItem><div className="mb-7 text-center"><h2 className="font-display text-3xl font-semibold md:text-4xl">مجموعاتنا</h2><div className="mx-auto mt-3 flex max-w-[280px] items-center gap-3 text-accent-foreground/70"><span className="h-px flex-1 bg-accent-foreground/30" /><Gem size={17} /><span className="h-px flex-1 bg-accent-foreground/30" /></div></div></MotionItem></MotionReveal>
    <div className="grid gap-3 sm:grid-cols-3 md:gap-4">{categories.map((category) => <button key={category.name} onClick={() => onChange(category.name)} aria-pressed={active === category.name} className="group relative min-h-[190px] overflow-hidden rounded-xl text-start shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:min-h-[230px] md:min-h-[270px]"><img src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/10 to-transparent" /><span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-background md:p-5"><span><strong className="block text-lg md:text-xl">{category.name}</strong><span className="mt-1 block text-xs text-background/85">{category.note}</span></span><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-110"><ArrowRight size={17} className="rtl:rotate-180" /></span></span></button>)}</div>
    <div className="mt-5 text-center"><button onClick={() => onChange("الكل")} className={`text-sm underline-offset-4 transition-colors hover:underline ${active === "الكل" ? "font-semibold text-primary" : "text-muted-foreground"}`}>عرض كل المنتجات</button></div>
  </div></section>
}

export function ContactAndFooter() {
  return <> 
    <section id="تواصل" className="scroll-mt-20 bg-background px-4 py-9 md:px-8"><MotionReveal><div className="mx-auto flex max-w-7xl flex-col gap-4 border-y border-border py-6 md:flex-row md:items-center md:justify-between"><div><p className="text-sm font-semibold text-primary">نحن هنا لمساعدتك</p><h2 className="mt-1 text-2xl font-semibold">هل لديكِ سؤال عن منتج أو طلب؟</h2></div><a href="#إتمام-الطلب" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary px-5 font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"><MessageCircle size={17} /> أكملي طلبك</a></div></MotionReveal></section>
    <footer className="bg-foreground px-4 py-8 text-background md:px-8"><div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-12 md:items-center"><div className="md:col-span-5"><a href="#الرئيسية" className="flex w-fit flex-col items-center gap-1" aria-label="العودة إلى الرئيسية"><span className="relative h-14 w-14 overflow-hidden"><img src="/assets/bella-bijoux-logo.webp" alt="شعار المتجر: حرف B ووجه امرأة" className="absolute left-1/2 top-1/2 h-[128%] w-[128%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" /></span><span className="text-sm font-semibold">Bella Bijoux</span></a><p className="mt-2 text-sm text-background/70">لمسات أنيقة لكل يوم ومناسبة.</p><div className="mt-4 flex items-center gap-3"><a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="واتساب" className="grid h-10 w-10 place-items-center rounded-full border border-background/25 transition-colors hover:bg-accent hover:text-accent-foreground"><MessageCircle size={18} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="إنستغرام" className="grid h-10 w-10 place-items-center rounded-full border border-background/25 transition-colors hover:bg-accent hover:text-accent-foreground"><Instagram size={18} /></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="فيسبوك" className="grid h-10 w-10 place-items-center rounded-full border border-background/25 transition-colors hover:bg-accent hover:text-accent-foreground"><Facebook size={18} /></a></div></div><div className="grid grid-cols-2 gap-4 text-sm md:col-span-4"><div className="space-y-2"><a className="block transition-colors hover:text-accent" href="#الرئيسية">الرئيسية</a><a className="block transition-colors hover:text-accent" href="#الفئات">المجموعات</a><a className="block transition-colors hover:text-accent" href="#المنتجات">المنتجات</a></div><div className="space-y-2"><a className="block transition-colors hover:text-accent" href="#السلة">سلة التسوق</a><a className="block transition-colors hover:text-accent" href="#إتمام-الطلب">إتمام الطلب</a><a className="block transition-colors hover:text-accent" href="#تواصل">تواصل معنا</a></div></div><div className="border-t border-background/20 pt-4 text-xs text-background/60 md:col-span-3 md:border-0 md:pt-0 md:text-end">© 2026 Bella Bijoux</div></div></footer>
  </>
}
