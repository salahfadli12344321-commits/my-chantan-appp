import { useState } from "react"
import { AurateckHeader, AurateckHero, BenefitsStrip, AccessoryCategories, ContactAndFooter, ThemeToggle } from "@/components/aurateck/StorefrontSections"
import { ShopFlow } from "@/components/aurateck/ShopFlow"

export default function Index() {
  const [category, setCategory] = useState("الكل")
  const [cartCount, setCartCount] = useState(0)
  return <div className="bella-bijoux-page min-h-screen bg-transparent text-foreground">
    <AurateckHeader cartCount={cartCount} />
    <ThemeToggle />
    <main>
      <AurateckHero />
      <BenefitsStrip />
      <AccessoryCategories active={category} onChange={setCategory} />
      <ShopFlow filter={category} onCartCountChange={setCartCount} />
      <ContactAndFooter />
    </main>
  </div>
}
