import { articles, type Article } from "@/content/articles";
import { products } from "@/content/products";
import { AboutPage } from "@/pages/AboutPage";
import { ArticlePage, BlogPage } from "@/pages/BlogPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { HowItWorksPage } from "@/pages/HowItWorksPage";
import { PlatformPage } from "@/pages/PlatformPage";
import { PricingPage } from "@/pages/PricingPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { ProductPage } from "@/pages/ProductPage";
import { SolutionsPage } from "@/pages/SolutionsPage";
import { TermsPage } from "@/pages/TermsPage";
import type { ReactElement } from "react";

export interface PublicRoute {
  path: string;
  label: string;
  title: string;
  description: string;
  lastmod: string;
  element: ReactElement;
  socialImage?: string;
  product?: keyof typeof products;
  article?: Article;
}

const repositioned = "2026-12-10";
const revisedPages = new Set(["/", "/personal-safety", "/professional-security", "/platform", "/solutions", "/how-it-works", "/pricing", "/about", "/contact"]);
const pages: Omit<PublicRoute, "lastmod">[] = [
  { path: "/", label: "Home", title: "Personal Safety and Security in Nigeria | Black Carapace", description: "Explore Black Carapace’s two apps in development for Nigeria: free personal safety tools for families and professional security workflows for site teams.", element: <HomePage /> },
  { path: products.personal.path, label: "Personal Safety", title: "Free Personal Safety App for Nigeria | Black Carapace", description: "Discover the free Black Carapace app’s planned trusted emergency contacts, SOS, check-in timers and consent-based location sharing without estate membership.", product: "personal", socialImage: products.personal.image, element: <ProductPage kind="personal" /> },
  { path: products.pro.path, label: "Professional Security", title: "Guard and Estate Security Software | Black Carapace Pro", description: "Explore planned shift management, GPS checkpoints, patrol verification and incident coordination for Nigerian security teams in Black Carapace Pro.", product: "pro", socialImage: products.pro.image, element: <ProductPage kind="pro" /> },
  { path: "/platform", label: "Platform overview", title: "Platform and Development Status | Black Carapace Nigeria", description: "See how Black Carapace’s two apps share a platform, which professional security features have been tested internally and what is still in development.", element: <PlatformPage /> },
  { path: "/solutions", label: "Solutions", title: "Personal and Estate Security Solutions | Black Carapace", description: "Find planned personal safety and professional security workflows for families, residential estates, property managers and guard teams across Nigeria.", element: <SolutionsPage /> },
  { path: "/how-it-works", label: "How it works", title: "How Personal and Estate Security Connect | Black Carapace", description: "See how the Personal Safety app and Black Carapace Pro would work, and how approved estate membership could connect residents to authorized security teams.", element: <HowItWorksPage /> },
  { path: "/pricing", label: "Pricing", title: "Free App and Indicative Pro Pricing | Black Carapace", description: "Compare free personal safety tools with indicative Essentials, Pro and Security Company plans. See guard and site limits and ask about early access.", element: <PricingPage /> },
  { path: "/about", label: "About Us", title: "About Black Carapace | Safety and Security in Nigeria", description: "Learn why Black Carapace is developing personal safety and professional security apps in Nigeria, and how consent and role-based access guide the work.", element: <AboutPage /> },
  { path: "/contact", label: "Contact", title: "Early Access and Business Enquiries | Black Carapace", description: "Ask about early access to Black Carapace or discuss a Black Carapace Pro pilot for an estate or security company. See how to prepare an enquiry.", element: <ContactPage /> },
  { path: "/privacy", label: "Privacy Policy", title: "Public Website and Enquiry Privacy Policy | Black Carapace", description: "Read how the Black Carapace public website handles traffic and early-access enquiries, and what happens to the information entered in the enquiry form.", element: <PrivacyPage /> },
  { path: "/terms", label: "Terms of Service", title: "Terms of Service for the Public Site | Black Carapace", description: "Read the terms for using the Black Carapace public website, making early-access enquiries and interpreting pricing and product information before release.", element: <TermsPage /> },
  { path: "/blog", label: "Blog", title: "Personal Safety and Estate Security Blog | Black Carapace", description: "Find Black Carapace updates and practical reading about personal safety in Nigeria, residential estate security and how professional teams document patrols.", element: <BlogPage /> },
];

const blogLastmod = articles.reduce((latest, article) => {
  const date = article.modified ?? article.published;
  return date > latest ? date : latest;
}, repositioned);

export const publicRoutes: PublicRoute[] = [
  ...pages.map((page) => ({
    ...page,
    lastmod: page.path === "/blog" ? blogLastmod : revisedPages.has(page.path) ? "2026-12-11" : repositioned,
  })),
  ...articles.map((article) => ({
    path: article.path,
    label: article.title,
    title: article.seoTitle ?? `${article.title} | Black Carapace`,
    description: article.description,
    lastmod: article.modified ?? article.published,
    socialImage: article.socialImage,
    article,
    element: <ArticlePage article={article} />,
  })),
];

export function getPublicRoute(path: string) {
  return publicRoutes.find((route) => route.path === (path.replace(/\/+$/, "") || "/"));
}
