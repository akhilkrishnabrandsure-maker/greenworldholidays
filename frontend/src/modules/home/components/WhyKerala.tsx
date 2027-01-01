import React from 'react';
import { AppImage } from '@/shared/components/display/AppImage';

const GALLERY_IMAGES = [
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556525/vallam_kali_vynfft.webp', alt: 'Traditional snake boats racing on a Kerala river' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556517/kathakali_1_mr545z.jpg', alt: 'Kathakali performers in traditional costume' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556520/onam_wjdjpb.jpg', alt: 'Floral pookalam for Onam' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556519/mohiniattam_zbrxut.jpg', alt: 'Mohiniyattam dancer in a cream and gold costume' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556519/munnar_new_myszfp.jpg', alt: 'Tea gardens in the Munnar hills' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556524/vagamon_y8ubni.jpg', alt: 'Green meadows in Vagamon' },
  { src: '/images/mattupetty-dam-reservoir.jpg', alt: 'Mattupetty Dam reservoir in Munnar' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556514/elephant_y9fwnq.jpg', alt: 'An elephant splashing in water' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556523/thrissur_pooram_asukdb.webp', alt: 'Thrissur Pooram festivities outside Vadakkunnathan Temple' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556518/kumarakam_wrnzza.webp', alt: 'Coconut palms reflected in the Kumarakom backwaters' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556523/temples_in_kl_dfxgsp.webp', alt: 'Sree Padmanabhaswamy Temple in Thiruvananthapuram' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556521/pulikali_fjtbix.jpg', alt: 'Pulikali performer in tiger makeup' },
];

const HERO_IMAGES = [
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556525/vallam_kali_vynfft.webp', alt: 'Traditional snake boats racing on a Kerala river' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556518/kumarakam_wrnzza.webp', alt: 'Coconut palms reflected in the Kumarakom backwaters' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556517/kathakali_1_mr545z.jpg', alt: 'Kathakali performers in traditional costume' },
  { src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556520/onam_wjdjpb.jpg', alt: 'Floral pookalam for Onam' },
];

export function WhyKerala() {
  return (
    <section id="why-kerala" className="min-h-screen w-full bg-gradient-to-br from-green-100 via-emerald-100 to-teal-50">
      {/* Hero Collage */}
      <div className="relative w-full h-[45vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex w-full h-full">
          {HERO_IMAGES.map((img) => (
            <div key={img.src} className="relative w-1/4 h-full overflow-hidden">
              <AppImage
                src={img.src}
                alt={img.alt}
                fill
                className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                sizes="25vw"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent z-10" />
        <h2 className="relative z-20 text-white text-4xl md:text-6xl font-bold drop-shadow-lg text-center w-full">
          Why Kerala?
        </h2>
      </div>

      {/* Video Section */}
      <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center">
        <div className="w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-200 bg-black">
          <video
            src="https://res.cloudinary.com/dyup8ivlh/video/upload/v1752741129/tourist_vdo_eklb7n.mp4"
            autoPlay
            muted
            playsInline
            loop
            poster="https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556508/houseboat_pvwt7k.jpg"
            className="w-full h-[340px] md:h-[420px] object-cover bg-black"
            preload="metadata"
          />
        </div>
        <p className="mt-6 text-lg md:text-xl text-emerald-900 text-center max-w-2xl font-medium">
          Discover the soul of Kerala through this immersive video journey—lush landscapes, vibrant culture, and unforgettable experiences await you in God’s Own Country.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-emerald-700">
          Kerala in Pictures
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-40 md:h-56"
            >
              <AppImage
                src={img.src}
                alt={img.alt}
                fill
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Closing Statement */}
      <div className="max-w-3xl mx-auto px-4 pb-16 text-center">
        <div className="bg-white/80 rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-emerald-700">
            Experience Kerala
          </h3>
          <p className="text-lg text-gray-700">
            Kerala is not just a destination; it’s a living canvas of nature, culture, and tradition. Let your journey begin here.
          </p>
        </div>
      </div>
    </section>
  );
}
