import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Quiz from './components/Quiz';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';

export default function App() {
  const scrollToQuiz = () => {
    const quizSection = document.getElementById('diagnostico');
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans text-gray-100 overflow-x-hidden selection:bg-gold-premium/30 selection:text-gold-premium">
      <Hero onQuizClick={scrollToQuiz} />
      <Problem />
      <Solution />
      <HowItWorks />
      <Quiz />
      <Benefits />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}

