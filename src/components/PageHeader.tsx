import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import ContactButton from "@/components/ContactButton";

export default function PageHeader() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-brand-red focus:px-4 focus:py-2 focus:rounded focus:font-bold"
      >
        Skip to main content
      </a>
      <header className="bg-brand-red text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.webp"
            alt="AnswerOne logo"
            width={180}
            height={50}
            style={{ width: 'auto', height: '48px' }}
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/capabilities" className="hover:opacity-80 transition">Capabilities</Link>
          <Link href="/services" className="hover:opacity-80 transition">Plans</Link>
          <Link href="/industry" className="hover:opacity-80 transition">Industries</Link>
          <Link href="/locations" className="hover:opacity-80 transition">Areas We Serve</Link>
          <Link href="/the-answerone-way" className="hover:opacity-80 transition">Why AnswerOne</Link>
          <Link href="/about" className="hover:opacity-80 transition">About</Link>
          <Link href="/contact" className="hover:opacity-80 transition">Contact</Link>
        </nav>

        <ContactButton variant="header" />

          {/* Mobile menu */}
          <MobileMenu />
        </div>
      </header>
    </>
  );
}
