import React from 'react';
import { AppImage } from '@/shared/components/display/AppImage';

const HERO_IMAGES = [
  {
    src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1755231050/kathakali_img_ulaa3h.jpg',
    alt: 'Kathakali performer in traditional costume'
  },
  {
    src: 'https://res.cloudinary.com/dyup8ivlh/image/upload/v1754556505/athirapally_falls_ax0zbh.jpg',
    alt: 'Athirappilly Falls in Kerala'
  },
  {
    src: '/images/kerala-backwaters.jpg',
    alt: 'Illustration of a houseboat on the Alleppey backwaters'
  },
  {
    src: '/images/munnar-tea-hills.jpg',
    alt: 'Illustration of tea gardens in the Munnar hills'
  }
];

export function HeroImageGrid() {
  return (
    <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 grid-rows-4 md:grid-rows-2 z-0">
      {HERO_IMAGES.map((image, index) => (
        <div key={index} className="relative overflow-hidden w-full h-full">
          <AppImage
            src={image.src}
            alt={image.alt}
            fill
            priority={index < 2}
            className="w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      ))}
    </div>
  );
}
