import React, { useState, useEffect, useRef } from 'react';
import { Star, Play } from 'lucide-react';

const ReviewsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const textContainerRef = useRef(null);
  const videoContainerRef = useRef(null);

  const reviews = [
    {
      id: 1,
      name: 'Michael Guest',
      rating: 5,
      comment:
        "Exemplary care throughout, from consultation through to the operation and the after care. Can't thank them enough for the way they looked after me.",
      date: '2025-04-12 Google Review',
    },
    {
      id: 2,
      name: 'Patricia Terleckyj',
      rating: 5,
      comment: 'Fantastic surgeon really friendly very good really cool.',
      date: '2024-07-08 Google Review',
    },
    {
      id: 3,
      name: 'Gail Green',
      rating: 5,
      comment:
        'Mr Habib operated on me in September 2022 where he removed cancer from my left top lobe of my lung. I had robotic keyhole surgery which was very successful. The procedure was carried out and I was home and recovering within 3 days. I am now 2 years cancer free to which I am very grateful to Mr Habib.',
      date: '2024-11-25 Google Review',
    },
    {
      id: 4,
      name: 'Patricia Terleckyj',
      rating: 5,
      comment:
        'Fantastic surgeon really friendly very good really cool.',
      date: '2024-08-05 Google Review',
    },
    {
      id: 5,
      name: 'Cosmina Racoti',
      rating: 5,
      comment:
        'Good explanation and professional behaviour.',
      date: '2024-07-10 Google Review',
    },
  ];

  const videoReviews = [
    {
      id: 1,
      name: '',
      procedure: '',
      videoEmbed:
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/85JEzvIUbxg?si=torOCLtslbEdcIB4&amp;start=309" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>',
    },
    {
      id: 2,
      name: '',
      procedure: '',
      videoEmbed:
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/Z6m6ZXm0k74?si=lN5qjgA6LddWFx1O&amp;start=252" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>',
    },
    {
      id: 3,
      name: '',
      procedure: '',
      videoEmbed:
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/0IDRLsq4tBA?si=Vb94fPOagqqliPWD&amp;start=232" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>',
    },
    {
      id: 4,
      name: '',
      procedure: '',
      videoEmbed:
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/oNZ-EJM810Q?si=dfhmHqmO9dprKgv5&amp;start=119" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>',
    },
  ];

  // Drag-to-scroll hook
  function useDragScroll(containerRef, itemCount, setCurrentIndex) {
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const onMouseDown = (e) => {
        isDragging.current = true;
        startX.current = e.pageX - container.offsetLeft;
        scrollLeft.current = container.scrollLeft;
        container.style.cursor = 'grabbing';
        container.style.userSelect = 'none';
      };

      const onMouseUp = () => {
        if (isDragging.current) {
          isDragging.current = false;
          snapToNearest();
          container.style.cursor = 'grab';
          container.style.removeProperty('user-select');
        }
      };

      const onMouseLeave = () => {
        if (isDragging.current) {
          isDragging.current = false;
          snapToNearest();
          container.style.cursor = 'grab';
          container.style.removeProperty('user-select');
        }
      };

      const onMouseMove = (e) => {
        if (!isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = x - startX.current;
        container.scrollLeft = scrollLeft.current - walk;
      };

      const onTouchStart = (e) => {
        isDragging.current = true;
        startX.current = e.touches[0].pageX - container.offsetLeft;
        scrollLeft.current = container.scrollLeft;
      };

      const onTouchMove = (e) => {
        if (!isDragging.current) return;
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = x - startX.current;
        container.scrollLeft = scrollLeft.current - walk;
      };

      const onTouchEnd = () => {
        if (isDragging.current) {
          isDragging.current = false;
          snapToNearest();
        }
      };

      const snapToNearest = () => {
        if (!container) return;

        const slide = container.children[0];
        const slideWidth = slide ? slide.clientWidth : container.clientWidth;
        const scrollPosition = container.scrollLeft;

        let index = Math.round(scrollPosition / slideWidth);

        if (index < 0) index = 0;      // fix to 0, instead of 10
        if (index >= itemCount) index = itemCount - 1;

        setCurrentIndex(index);
        container.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
      };

      container.style.cursor = 'grab';

      container.addEventListener('mousedown', onMouseDown);
      container.addEventListener('mouseup', onMouseUp);
      container.addEventListener('mouseleave', onMouseLeave);
      container.addEventListener('mousemove', onMouseMove);

      container.addEventListener('touchstart', onTouchStart);
      container.addEventListener('touchmove', onTouchMove);
      container.addEventListener('touchend', onTouchEnd);

      return () => {
        container.removeEventListener('mousedown', onMouseDown);
        container.removeEventListener('mouseup', onMouseUp);
        container.removeEventListener('mouseleave', onMouseLeave);
        container.removeEventListener('mousemove', onMouseMove);

        container.removeEventListener('touchstart', onTouchStart);
        container.removeEventListener('touchmove', onTouchMove);
        container.removeEventListener('touchend', onTouchEnd);
      };
    }, [containerRef, itemCount, setCurrentIndex]);
  }

  // Apply drag scroll hook
  useDragScroll(textContainerRef, reviews.length, setCurrentIndex);
  useDragScroll(videoContainerRef, videoReviews.length, setCurrentVideoIndex);

  // Auto-scroll intervals
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const newIndex = (prev + 1) % reviews.length;
        if (textContainerRef.current) {
          const slide = textContainerRef.current.children[0];
          const slideWidth = slide ? slide.clientWidth : textContainerRef.current.clientWidth;

          textContainerRef.current.scrollTo({
            left: newIndex * slideWidth,
            behavior: 'smooth',
          });
        }
        return newIndex;
      });
    }, 15000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => {
        const newIndex = (prev + 1) % videoReviews.length;
        if (videoContainerRef.current) {
          const slide = videoContainerRef.current.children[0];
          const slideWidth = slide ? slide.clientWidth : videoContainerRef.current.clientWidth;

          videoContainerRef.current.scrollTo({
            left: newIndex * slideWidth,
            behavior: 'smooth',
          });
        }
        return newIndex;
      });
    }, 45000);
    return () => clearInterval(interval);
  }, [videoReviews.length]);

  // Handler functions for chevron buttons
  const prevReview = () => {
    const newIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    setCurrentIndex(newIndex);
    if (textContainerRef.current) {
      const slide = textContainerRef.current.children[0];
      const slideWidth = slide ? slide.clientWidth : textContainerRef.current.clientWidth;
      textContainerRef.current.scrollTo({ left: newIndex * slideWidth, behavior: 'smooth' });
    }
  };

  const nextReview = () => {
    const newIndex = (currentIndex + 1) % reviews.length;
    setCurrentIndex(newIndex);
    if (textContainerRef.current) {
      const slide = textContainerRef.current.children[0];
      const slideWidth = slide ? slide.clientWidth : textContainerRef.current.clientWidth;
      textContainerRef.current.scrollTo({ left: newIndex * slideWidth, behavior: 'smooth' });
    }
  };

  const prevVideoReview = () => {
    const newIndex = (currentVideoIndex - 1 + videoReviews.length) % videoReviews.length;
    setCurrentVideoIndex(newIndex);
    if (videoContainerRef.current) {
      const slide = videoContainerRef.current.children[0];
      const slideWidth = slide ? slide.clientWidth : videoContainerRef.current.clientWidth;
      videoContainerRef.current.scrollTo({ left: newIndex * slideWidth, behavior: 'smooth' });
    }
  };

  const nextVideoReview = () => {
    const newIndex = (currentVideoIndex + 1) % videoReviews.length;
    setCurrentVideoIndex(newIndex);
    if (videoContainerRef.current) {
      const slide = videoContainerRef.current.children[0];
      const slideWidth = slide ? slide.clientWidth : videoContainerRef.current.clientWidth;
      videoContainerRef.current.scrollTo({ left: newIndex * slideWidth, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20" style={{ backgroundColor: '#e0ccbc' }} aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="reviews-heading" className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Patient Reviews & Testimonials</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See what our patients say about their experience with Dr. Habib
          </p>
        </div>

        {/* Written Testimonials */}
        <div className="relative mb-20" aria-labelledby="written-testimonials">
          <div className="text-center mb-8">
            <h3 id="written-testimonials" className="text-2xl font-semibold text-slate-800 mb-2">Written Patient Testimonials</h3>
          </div>

          <div
            ref={textContainerRef}
            className="overflow-x-scroll scroll-smooth scroll-pl-0 hide-scrollbar"
            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
            role="region"
            aria-label="Patient testimonials carousel"
          >
            <div className="flex">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex-shrink-0 px-4 scroll-snap-align-start"
                  style={{ scrollSnapAlign: 'start', width: '100%' }}
                >
                  <div className="bg-white rounded-xl shadow-lg p-8 mx-auto max-w-3xl">
                    <div className="flex items-center mb-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-lg">{review.name.charAt(0)}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-semibold text-slate-800">{review.name}</h4>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                          <span className="sr-only">{review.rating} out of 5 stars</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-700 text-lg leading-relaxed mb-4">"{review.comment}"</p>
                    <p className="text-slate-500 text-sm">{review.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chevron Buttons */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              aria-label="Previous review"
              onClick={prevReview}
              className="p-2 rounded bg-white bg-opacity-30 backdrop-blur-sm hover:bg-opacity-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              aria-label="Next review"
              onClick={nextReview}
              className="p-2 rounded bg-white bg-opacity-30 backdrop-blur-sm hover:bg-opacity-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  if (textContainerRef.current) {
                    const slide = textContainerRef.current.children[0];
                    const slideWidth = slide ? slide.clientWidth : textContainerRef.current.clientWidth;
                    textContainerRef.current.scrollTo({ left: idx * slideWidth, behavior: 'smooth' });
                  }
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx === currentIndex ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
                aria-label={`Go to review ${idx + 1}`}
                type="button"
              />
            ))}
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="relative" aria-labelledby="video-testimonials">
          <div className="text-center mb-8">
            <h3 id="video-testimonials" className="text-2xl font-semibold text-slate-800 mb-2">Video Patient Testimonials</h3>
          </div>

          <div
            ref={videoContainerRef}
            className="overflow-x-scroll scroll-smooth scroll-pl-0 hide-scrollbar"
            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
            role="region"
            aria-label="Video testimonials carousel"
          >
            <div className="flex">
              {videoReviews.map((videoReview) => (
                <div
                  key={videoReview.id}
                  className="w-full flex-shrink-0 px-4 scroll-snap-align-start"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className=" rounded-xl  p-8 mx-auto max-w-4xl">
                    <div className="text-center mb-6">
                      <h4 className="text-xl font-semibold text-slate-800 mb-2">{videoReview.name}</h4>
                      <p className="text-slate-600">{videoReview.procedure}</p>
                    </div>
                    {videoReview.videoEmbed ? (
                      <div
                        className="relative w-full max-w-full md:max-w-2xl mx-auto rounded-lg shadow-xl overflow-hidden flex justify-center items-center"
                        style={{ aspectRatio: '560 / 315' }}
                        dangerouslySetInnerHTML={{ __html: videoReview.videoEmbed }}
                      />
                    ) : (
                      <div
                        className="relative w-full max-w-full md:max-w-2xl mx-auto rounded-lg shadow-xl overflow-hidden bg-slate-100 flex items-center justify-center"
                        style={{ aspectRatio: '560 / 315' }}
                      >
                        <div className="text-center">
                          <Play className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                          <p className="text-slate-500 text-lg">Video Coming Soon</p>
                          <p className="text-slate-400 text-sm mt-2">{videoReview.procedure} Patient Testimonial</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chevron Buttons */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              aria-label="Previous video testimonial"
              onClick={prevVideoReview}
              className="p-2 rounded bg-white bg-opacity-30 backdrop-blur-sm hover:bg-opacity-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              aria-label="Next video testimonial"
              onClick={nextVideoReview}
              className="p-2 rounded bg-white bg-opacity-30 backdrop-blur-sm hover:bg-opacity-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {videoReviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentVideoIndex(idx);
                  if (videoContainerRef.current) {
                    const slide = videoContainerRef.current.children[0];
                    const slideWidth = slide ? slide.clientWidth : videoContainerRef.current.clientWidth;
                    videoContainerRef.current.scrollTo({ left: idx * slideWidth, behavior: 'smooth' });
                  }
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx === currentVideoIndex ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
                aria-label={`Go to video testimonial ${idx + 1}`}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
