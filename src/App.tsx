import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroAndServices } from './components/IntroAndServices';
import { ProjectsAndHail } from './components/ProjectsAndHail';
import { RoofEstimator } from './components/RoofEstimator';
import { ReviewsAndSlider } from './components/ReviewsAndSlider';
import { QuoteFaqFooter } from './components/QuoteFaqFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-body-txt font-sans">
      <Header />
      <main>
        <Hero />
        <IntroAndServices />
        <ProjectsAndHail />
        <RoofEstimator />
        <ReviewsAndSlider />
        <QuoteFaqFooter />
      </main>
    </div>
  );
}
