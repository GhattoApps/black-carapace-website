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
  { path: "/", label: "Home", title: "Black Carapace | Personal Safety & Professional Security", description: "Two connected apps in development for Nigeria. Explore free personal safety tools and professional shift, patrol and estate security workflows.", element: <HomePage /> },
  { path: products.personal.path, label: "Personal Safety", title: "Black Carapace | Free Personal Safety App for Nigeria", description: "Explore planned personal SOS, trusted emergency contacts, consent-based location sharing and check-in timers. Estate membership is optional.", product: "personal", socialImage: products.personal.image, element: <ProductPage kind="personal" /> },
  { path: products.pro.path, label: "Professional Security", title: "Black Carapace Pro | Guard and Estate Security Management", description: "Explore Black Carapace Pro for shift management, GPS checkpoints, patrol verification, incident coordination and authorized Web Command oversight.", product: "pro", socialImage: products.pro.image, element: <ProductPage kind="pro" /> },
  { path: "/platform", label: "Platform overview", title: "Platform and Development Status | Black Carapace", description: "See how two apps share one security platform and learn which Pro foundations have been tested internally, what’s in development and what’s planned.", element: <PlatformPage /> },
  { path: "/solutions", label: "Solutions", title: "Safety and Estate Security Solutions | Black Carapace", description: "Explore safety workflows for individuals and families, and professional security workflows for Guards, Nigerian estates, property managers and security companies.", element: <SolutionsPage /> },
  { path: "/how-it-works", label: "How it works", title: "How Personal Safety and Estate Security Connect | Black Carapace", description: "Learn how independent personal safety, approved estate membership and eligible assistance connect Black Carapace and Black Carapace Pro.", element: <HowItWorksPage /> },
  { path: "/pricing", label: "Pricing", title: "Free App and Indicative Pro Pricing | Black Carapace", description: "Compare the free Black Carapace personal safety app with indicative Essentials, Pro and Security Company plans for Black Carapace Pro.", element: <PricingPage /> },
  { path: "/about", label: "About Us", title: "About Black Carapace | Safety and Security in Nigeria", description: "Learn why Black Carapace is developing personal safety and professional security tools around consent and role-based access in Nigeria.", element: <AboutPage /> },
  { path: "/contact", label: "Contact", title: "Early Access and Business Enquiries | Black Carapace", description: "Request early access to Black Carapace or make an enquiry about Black Carapace Pro, an estate pilot or a security company partnership.", element: <ContactPage /> },
  { path: "/privacy", label: "Privacy Policy", title: "Website Privacy Policy | Black Carapace", description: "Read how the public Black Carapace website handles requests and early-access enquiry information.", element: <PrivacyPage /> },
  { path: "/terms", label: "Terms of Service", title: "Website Terms of Service | Black Carapace", description: "Read the terms for using the Black Carapace public website, submitting an enquiry and interpreting pre-release product information.", element: <TermsPage /> },
  { path: "/blog", label: "Blog", title: "Personal Safety and Estate Security Blog | Black Carapace", description: "Find practical reading and product updates on personal safety, residential estate security and patrol verification in Nigeria.", element: <BlogPage /> },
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
    title: `${article.title} | Black Carapace`,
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
