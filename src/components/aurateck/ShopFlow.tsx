import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { supabase } from "@/lib/chantan-db"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"

type Product = { id: string; name: string; description: string; price_cents: number; image_url: string; category: string; in_stock: boolean }
type CartLine = { product: Product; qty: number }
type Customer = { name: string; phone: string; city: string; address: string; notes: string }
const formatMad = (amount: number) => `${new Intl.NumberFormat("ar-MA", { maximumFractionDigits: 0 }).format(amount)} درهم`

export function ShopFlow({ filter, onCartCountChange }: { filter: string; onCartCountChange: (count: number) => void }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")
  const [cart, setCart] = useState<CartLine[]>([])
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "", city: "", address: "", notes: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState("")
  const [orderRef, setOrderRef] = useState("")
  const cartQty = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.product.price_cents * item.qty, 0) / 100
  useEffect(() => { onCartCountChange(cartQty) }, [cartQty, onCartCountChange])
  const visibleProducts = useMemo(() => products.filter((p) => ["الأساور", "القلائد", "الهدايا"].includes(p.category) && (filter === "الكل" || p.category === filter)), [products, filter])

  useEffect(() => {
    let alive = true
    const load = async () => {
      const { data, error } = await supabase.from("products").select("id,name,description,price_cents,image_url,category,in_stock").order("created_at", { ascending: true })
      if (!alive) return
      if (error) setLoadError("تعذّر تحميل المنتجات الآن. يرجى المحاولة لاحقًا.")
      else setProducts((data ?? []) as Product[])
      setLoading(false)
    }
    void load()
    return () => { alive = false }
  }, [])

  const add = (product: Product) => {
    setNotice(""); setOrderRef("")
    setCart((current) => {
      const found = current.find((item) => item.product.id === product.id)
      return found ? current.map((item) => item.product.id === product.id ? { ...item, qty: Math.min(99, item.qty + 1) } : item) : [...current, { product, qty: 1 }]
    })
  }
  const changeQty = (id: string, amount: number) => setCart((current) => current.flatMap((item) => item.product.id !== id ? [item] : item.qty + amount <= 0 ? [] : [{ ...item, qty: Math.min(99, item.qty + amount) }]))
  const remove = (id: string) => setCart((current) => current.filter((item) => item.product.id !== id))
  const updateCustomer = (key: keyof Customer, value: string) => { setCustomer((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: "" })) }

  const submitOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (customer.name.trim().length < 2) nextErrors.name = "يرجى إدخال الاسم الكامل."
    if (!/^[+\d][\d\s()-]{7,19}$/.test(customer.phone.trim())) nextErrors.phone = "يرجى إدخال رقم هاتف صحيح."
    if (customer.city.trim().length < 2) nextErrors.city = "يرجى إدخال المدينة."
    if (customer.address.trim().length < 5) nextErrors.address = "يرجى إدخال عنوان توصيل واضح."
    if (cart.length === 0) nextErrors.cart = "أضف منتجًا واحدًا على الأقل قبل تأكيد الطلب."
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSubmitting(true); setNotice(""); setOrderRef("")
    const id = crypto.randomUUID()
    let saveError: string | null = null
    try {
      const { error } = await supabase.from("orders").insert({
        id,
        customer_name: customer.name.trim(),
        phone: customer.phone.trim(),
        city: customer.city.trim(),
        address: customer.address.trim(),
        notes: customer.notes.trim() || null,
        items: cart.map(({ product, qty }) => ({ id: product.id, qty })),
      })
      saveError = error?.message ?? null
    } catch {
      saveError = "request failed"
    } finally {
      setSubmitting(false)
    }
    if (saveError) { setNotice("لم نتمكن من إرسال الطلب الآن. لم يتم تأكيده؛ يرجى المحاولة مرة أخرى."); return }
    setOrderRef(id.slice(0, 8).toUpperCase())
    setNotice("تم إرسال طلبك بنجاح. المجموع المعروض للمنتجات، وتُحدَّد تكلفة التوصيل لاحقًا.")
    setCart([])
    setCustomer({ name: "", phone: "", city: "", address: "", notes: "" })
  }

  return <>
    <section id="المنتجات" className="scroll-mt-20 bg-background px-4 py-12 md:px-8 md:py-16"><div className="mx-auto max-w-7xl">
      <MotionReveal><MotionItem><div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4"><div><p className="text-sm font-semibold text-primary">مختارة لكِ</p><h2 className="mt-1 font-display text-3xl font-semibold">منتجاتنا المميزة</h2></div><p className="text-sm text-muted-foreground">بالدرهم المغربي · أضيفي أكثر من قطعة إلى سلتك</p></div></MotionItem></MotionReveal>
      {loadError && <p role="alert" className="border-s-2 border-destructive px-4 py-3 text-sm text-destructive">{loadError}</p>}
      {loading && <p className="py-8 text-muted-foreground">جارٍ تحميل المنتجات…</p>}
      {!loading && !loadError && visibleProducts.length === 0 && <p className="py-8 text-muted-foreground">لا توجد منتجات في هذه الفئة حاليًا.</p>}
      <div className="bella-bijoux-product-grid gap-x-3 md:gap-x-5">
        {visibleProducts.map((product) => <MotionReveal key={product.id}><MotionItem><article className="group overflow-hidden rounded-xl border border-border bg-card/90 pb-4 shadow-sm transition-all duration-300 hover-lift">
          <a href="#السلة" onClick={() => add(product)} aria-label={`أضف ${product.name} إلى السلة`} className="block overflow-hidden bg-muted"><img src={product.image_url} alt={product.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></a>
          <div className="flex min-h-[126px] flex-col bg-neutral-950 px-3 pt-3 text-neutral-50 sm:px-4"><h3 className="font-semibold leading-6">{product.name}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-neutral-100 sm:text-sm">{product.description}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3"><span className="font-bold text-neutral-50">{formatMad(product.price_cents / 100)}</span><button disabled={!product.in_stock} onClick={() => add(product)} className="min-h-10 rounded-full bg-accent px-4 text-xs font-semibold text-accent-foreground transition-transform hover:scale-[1.03] disabled:opacity-50 sm:text-sm">أضيفي للسلة</button></div></div>
        </article></MotionItem></MotionReveal>)}
      </div>
    </div></section>

    <section id="السلة" className="scroll-mt-20 bg-muted/55 px-4 py-12 md:px-8 md:py-16"><div className="mx-auto max-w-7xl">
      <MotionReveal><MotionItem><div className="mb-5 border-b border-border pb-4"><p className="text-sm font-semibold text-primary">مراجعة المنتجات</p><h2 className="mt-1 flex items-center gap-2 text-3xl font-bold"><ShoppingBag size={24} /> سلتك <span className="text-base font-medium text-muted-foreground">({cartQty})</span></h2></div></MotionItem></MotionReveal>
      {errors.cart && <p role="alert" className="mb-3 text-sm text-destructive">{errors.cart}</p>}
      {cart.length === 0 ? <p className="border-b border-border py-6 text-muted-foreground">السلة فارغة. اختر المنتجات التي تحتاجها، وستظهر هنا.</p> : <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">{cart.map(({ product, qty }) => <div key={product.id} className="grid grid-cols-[64px_1fr] items-center gap-x-3 gap-y-2 border-b border-border py-4 sm:grid-cols-[76px_1fr]"><img src={product.image_url} alt="" className="row-span-2 h-16 w-16 object-cover sm:h-[76px] sm:w-[76px]" /><div className="flex items-start justify-between gap-2"><div><p className="font-semibold">{product.name}</p><p className="mt-1 text-sm text-muted-foreground">{formatMad(product.price_cents / 100)}</p></div><strong className="shrink-0 text-sm">{formatMad(product.price_cents / 100 * qty)}</strong></div><div className="flex items-center justify-between"><div className="flex items-center gap-1"><button aria-label={`تقليل كمية ${product.name}`} onClick={() => changeQty(product.id, -1)} className="grid h-9 w-9 place-items-center border border-border transition-colors hover:bg-background"><Minus size={15} /></button><span className="min-w-8 text-center tabular-nums">{qty}</span><button aria-label={`زيادة كمية ${product.name}`} onClick={() => changeQty(product.id, 1)} className="grid h-9 w-9 place-items-center border border-border transition-colors hover:bg-background"><Plus size={15} /></button></div><button onClick={() => remove(product.id)} aria-label={`حذف ${product.name}`} className="grid h-9 w-9 place-items-center text-muted-foreground transition-colors hover:text-destructive"><Trash2 size={17} /></button></div></div>)}</div>
        <aside className="h-fit border-y border-border py-5 lg:col-span-4"><div className="flex justify-between gap-3 text-sm"><span>مجموع المنتجات</span><strong>{formatMad(total)}</strong></div><p className="mt-3 text-xs leading-6 text-muted-foreground">لا تشمل هذه القيمة رسوم التوصيل؛ تُحدَّد بعد تأكيد المدينة والعنوان.</p></aside>
      </div>}
    </div></section>

    <section id="إتمام-الطلب" className="scroll-mt-20 bg-background px-4 py-12 md:px-8 md:py-16"><div className="mx-auto max-w-7xl">
      <MotionReveal><MotionItem><div className="mb-6"><p className="text-sm font-semibold text-primary">الخطوة الأخيرة</p><h2 className="mt-1 text-3xl font-bold">إتمام الطلب</h2><p className="mt-2 text-sm text-muted-foreground">أدخل معلومات التوصيل، ثم راجع المنتجات قبل التأكيد.</p></div></MotionItem></MotionReveal>
      <div className="grid gap-8 lg:grid-cols-12">
        <MotionReveal className="lg:col-span-7"><form onSubmit={submitOrder} noValidate className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          <Field label="الاسم الكامل" name="name" value={customer.name} error={errors.name} onChange={updateCustomer} autoComplete="name" />
          <Field label="رقم الهاتف" name="phone" value={customer.phone} error={errors.phone} onChange={updateCustomer} autoComplete="tel" inputMode="tel" />
          <Field label="المدينة" name="city" value={customer.city} error={errors.city} onChange={updateCustomer} autoComplete="address-level2" />
          <Field label="عنوان التوصيل" name="address" value={customer.address} error={errors.address} onChange={updateCustomer} autoComplete="street-address" />
          <label className="grid gap-2 text-sm font-semibold sm:col-span-2">ملاحظات إضافية <textarea value={customer.notes} onChange={(e) => updateCustomer("notes", e.target.value)} rows={3} className="w-full resize-y border border-input bg-background px-3 py-2 font-normal outline-none transition-shadow focus:ring-2 focus:ring-ring" placeholder="اختياري" /></label>
          <button disabled={submitting || cart.length === 0} className="min-h-12 w-full rounded-sm bg-primary px-5 font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2">{submitting ? "جارٍ إرسال الطلب…" : "تأكيد الطلب"}</button>
          {notice && <div role={orderRef ? "status" : "alert"} className={`sm:col-span-2 border-s-2 px-4 py-3 text-sm leading-6 ${orderRef ? "border-primary bg-muted text-foreground" : "border-destructive text-destructive"}`}>{notice}{orderRef && <p className="mt-1 font-semibold">رقم الطلب: {orderRef}</p>}</div>}
        </form></MotionReveal>
        <MotionReveal className="lg:col-span-5"><aside className="h-fit border-y border-border py-5"><h3 className="text-lg font-bold">ملخص الطلب</h3>{cart.length === 0 ? <p className="py-4 text-sm text-muted-foreground">أضف المنتجات لتظهر تفاصيل طلبك هنا.</p> : <ul className="mt-3 divide-y divide-border">{cart.map(({ product, qty }) => <li key={product.id} className="flex justify-between gap-4 py-3 text-sm"><span>{product.name} <span className="text-muted-foreground">× {qty}</span></span><strong className="shrink-0">{formatMad(product.price_cents / 100 * qty)}</strong></li>)}</ul>}<div className="mt-2 flex justify-between border-t border-border pt-4 font-bold"><span>مجموع المنتجات</span><span>{formatMad(total)}</span></div><p className="mt-2 text-xs text-muted-foreground">رسوم التوصيل غير محسوبة.</p></aside></MotionReveal>
      </div>
    </div></section>
  </>
}

function Field({ label, name, value, error, onChange, ...props }: { label: string; name: keyof Customer; value: string; error?: string; onChange: (name: keyof Customer, value: string) => void; autoComplete?: string; inputMode?: "text" | "tel" }) {
  return <label className="grid content-start gap-2 text-sm font-semibold">{label}<input name={name} value={value} onChange={(e) => onChange(name, e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} className="min-h-12 w-full border border-input bg-background px-3 font-normal outline-none transition-shadow focus:ring-2 focus:ring-ring" {...props} />{error && <span id={`${name}-error`} role="alert" className="text-xs font-normal text-destructive">{error}</span>}</label>
}
