'use client';

import dynamic from 'next/dynamic';

import Navbar from '@/components/sections/Navbar';
import TrustBar from '@/components/sections/TrustBar';
import Hero from '@/components/sections/Hero';
import CredibilityMetrics from '@/components/sections/CredibilityMetrics';
import ProblemSolution from '@/components/sections/ProblemSolution';
import FlagshipSolutions from '@/components/sections/FlagshipSolutions';
import IndustriesServed from '@/components/sections/IndustriesServed';
import DeliveryProcess from '@/components/sections/DeliveryProcess';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Partners from '@/components/sections/Partners';
import Testimonials from '@/components/sections/Testimonials';
import LeadForm from '@/components/sections/LeadForm';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

const SmoothScroll = dynamic(() => import('@/components/SmoothScroll'), { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/ScrollProgress'), { ssr: false });
const PageIntro = dynamic(() => import('@/components/PageIntro'), { ssr: false });

export default function Home() {
  return (
    <SmoothScroll>
      <PageIntro />
      <ScrollProgress />
      <Navbar />
      <TrustBar />
      <Hero />
      <CredibilityMetrics />
      <ProblemSolution />
      <FlagshipSolutions />
      <IndustriesServed />
      <DeliveryProcess />
      <FeaturedProjects />
      <Partners />
      <Testimonials />
      <LeadForm />
      <FinalCTA />
      <Footer />
    </SmoothScroll>
  );
}
