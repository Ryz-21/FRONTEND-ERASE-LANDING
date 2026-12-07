import { Benefits } from '../components/Benefits';
import { Categories } from '../components/Categories';
import { Featured } from '../components/Featured';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { Nav } from '../components/Nav';
import { Newsletter } from '../components/Newsletter';
import { Reader } from '../components/Reader';
import { Support } from '../components/Support';
import { Testimonials } from '../components/Testimonials';
import { Ticker } from '../components/Ticker';

export function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Featured />
        <Categories />
        <Benefits />
        <HowItWorks />
        <Reader />
        <Testimonials />
        <Support />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
