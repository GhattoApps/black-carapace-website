import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { HomePage } from "@/pages/HomePage";
import { ProductPage } from "@/pages/ProductPage";
import { PlatformPage } from "@/pages/PlatformPage";
import { SolutionsPage } from "@/pages/SolutionsPage";
import { HowItWorksPage } from "@/pages/HowItWorksPage";
import { PricingPage } from "@/pages/PricingPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function App() {
  return <Layout><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/personal-safety" element={<ProductPage kind="personal" />} />
    <Route path="/professional-security" element={<ProductPage kind="pro" />} />
    <Route path="/platform" element={<PlatformPage />} />
    <Route path="/solutions" element={<SolutionsPage />} />
    <Route path="/how-it-works" element={<HowItWorksPage />} />
    <Route path="/pricing" element={<PricingPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/privacy" element={<PrivacyPage />} />
    <Route path="/terms" element={<TermsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></Layout>;
}
