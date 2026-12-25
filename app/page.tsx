import { ContactForm } from '@/components/ContactForm';
import { DaybreakSection } from '@/components/DaybreakSection';
import { ForgeSection } from '@/components/ForgeSection';
import { Hero } from '@/components/Hero';
import { HowWeWorkSection } from '@/components/HowWeWorkSection';
import { QuestionsSection } from '@/components/QuestionsSection';
import { ScrollMotion } from '@/components/ScrollMotion';
import { ServicesSection } from '@/components/ServicesSection';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { Vine } from '@/components/Vine';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <Vine />
        <Hero />
        <ServicesSection />
        <HowWeWorkSection />
        <ForgeSection />
        <DaybreakSection />
        <QuestionsSection />
        <ContactForm />
      </main>
      <SiteFooter />
      <ScrollMotion />
    </>
  );
}
