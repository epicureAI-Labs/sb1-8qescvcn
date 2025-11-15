import React from 'react';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import DisorderGrid from '../components/DisorderGrid';
import ReviewsCarousel from '../components/ReviewsCarousel';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-16">
      <Helmet>
        <title>Dr. Ahmed Habib | Leading Thoracic Surgeon Wolverhampton | Robotic Chest Surgery</title>
        <meta name="description" content="Dr Ahmed Habib - Expert thoracic surgeon in Wolverhampton specializing in robotic chest surgery, hyperhidrosis treatment, pectus repair. Book your consultation today." />
        <meta name="keywords" content="thoracic surgeon Wolverhampton, robotic chest surgery, hyperhidrosis treatment, pectus excavatum, lung surgery, chest surgery specialist" />
        <link rel="canonical" href="https://ahmedhabib.co.uk/" />
      </Helmet>
      
      <Hero />
      <DisorderGrid />
      <ReviewsCarousel />
      <Footer />
    </main>
  );
};

export default HomePage;