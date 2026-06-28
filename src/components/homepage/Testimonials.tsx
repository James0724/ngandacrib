// "use client";
// import React, { useEffect, useState } from "react";
// import { Star, Quote } from "lucide-react";

// interface Review {
//   name: string;
//   text: string;
//   rating: number;
//   time?: string;
// }

// const Testimonials = () => {
//   //   const [reviews, setReviews] = useState<Review[]>([]);
//   //   const [loading, setLoading] = useState(true);

//   //   useEffect(() => {
//   //     const fetchReviews = async () => {
//   //       try {
//   //         // This calls your local Next.js API route
//   //         const response = await fetch("/api/reviews");
//   //         const data = await response.json();

//   //         if (Array.isArray(data)) {
//   //           setReviews(data);
//   //         }
//   //       } catch (error) {
//   //         console.error("Error fetching GMB reviews", error);
//   //       }
//   //     };
//   //     fetchReviews();
//   //   }, []);

//   //   if (loading) {
//   //     return (
//   //       <div className="py-24 lg:py-40 bg-white animate-pulse">
//   //         <div className="container mx-auto px-4">
//   //           <div className="h-4 w-24 bg-slate-100 mb-4" />
//   //           <div className="h-12 w-64 bg-slate-100 mb-20" />
//   //           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//   //             {[1, 2, 3].map((i) => (
//   //               <div
//   //                 key={i}
//   //                 className="h-64 border border-slate-100 bg-slate-50/50"
//   //               />
//   //             ))}
//   //           </div>
//   //         </div>
//   //       </div>
//   //     );
//   //   }

//   const reviews = [
//     {
//       name: "Rose Kalunde",
//       text: "Thanks to Nganda cribs my wardrobes are amazing.Service was amazing ,good communication skills looking forward to more creations",
//       rating: "5",
//     },
//     {
//       name: "Shadrack Maleve",
//       text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill, every finish of pride.",
//       rating: "5",
//     },
//     {
//       name: "David Baraka",
//       text: "Great customer service, very reliable service provider",
//       rating: "5",
//     },
//   ];

//   return (
//     <section className="py-24 lg:py-40 bg-[#fafafa] overflow-hidden">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
//           <div className="max-w-2xl">
//             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-4 block">
//               Voices of Satisfaction
//             </span>
//             <h2 className="text-5xl font-light leading-tight text-slate-900 font-serif">
//               What our <span className="italic">Distinguished</span> <br />
//               clients say about us.
//             </h2>
//           </div>
//           <div className="flex items-center gap-4 border-l border-amber-600/30 pl-6 h-fit">
//             <span className="text-4xl font-light text-slate-900">4.9</span>
//             <div>
//               <div className="flex text-amber-500 mb-1">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} size={14} fill="currentColor" />
//                 ))}
//               </div>
//               <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
//                 Google Rating
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className="bg-white p-12 lg:p-16 group hover:bg-slate-900 transition-all duration-700"
//             >
//               <Quote
//                 className="text-amber-600/20 group-hover:text-amber-600/40 mb-8 transition-colors"
//                 size={40}
//               />

//               <p className="text-xl lg:text-2xl font-light text-slate-700 group-hover:text-white transition-colors duration-500 leading-relaxed italic font-serif">
//                 "{review.text}"
//               </p>

//               <div className="mt-12 flex items-center justify-between">
//                 <div>
//                   <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 group-hover:text-amber-500 transition-colors">
//                     {review.name}
//                   </h4>
//                   <p className="text-xs text-slate-400 mt-1 uppercase tracking-tighter">
//                     Verified Client
//                   </p>
//                 </div>
//                 <div className="h-px w-12 bg-amber-600/30 group-hover:w-20 transition-all duration-700" />
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-16 text-center">
//           <a
//             href="https://share.google/R8hMMgDFnz5A8FoAV"
//             target="_blank"
//             className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 hover:text-amber-600 transition-colors border-b border-slate-200 pb-2"
//           >
//             View all Google Reviews
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;

// "use client";
// import React from "react";
// import { Star, Quote } from "lucide-react";

// const Testimonials = () => {
//   const reviews = [
//     {
//       name: "Rose Kalunde",
//       text: "Thanks to Nganda cribs my wardrobes are amazing. Service was amazing, good communication skills looking forward to more creations.",
//       rating: 5,
//     },
//     {
//       name: "Shadrack Maleve",
//       text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill, every finish of pride.",
//       rating: 5,
//     },
//     {
//       name: "David Baraka",
//       text: "Great customer service, very reliable service provider.",
//       rating: 5,
//     },
//   ];

//   return (
//     <section className="py-24 lg:py-32 bg-[#FDFCFB] overflow-hidden text-[#1A1A1A]">
//       <div className="container mx-auto px-6">
//         {/* Header Section */}
//         <div className="max-w-4xl mx-auto text-center mb-24">
//           <span className="text-[11px] font-semibold uppercase tracking-[0.5em] text-amber-700/80 mb-6 block">
//             Testimonials
//           </span>
//           <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.1] mb-8">
//             What our{" "}
//             <span className="italic font-normal text-amber-900">
//               Distinguished
//             </span>{" "}
//             <br />
//             clients say about us.
//           </h2>

//           <div className="flex flex-col items-center gap-2">
//             <div className="flex text-amber-500/80 gap-1">
//               {[...Array(5)].map((_, i) => (
//                 <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
//               ))}
//             </div>
//             <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-slate-400">
//               4.9/5 Rating on Google Business
//             </p>
//           </div>
//         </div>

//         {/* Reviews Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className="relative group flex flex-col h-full bg-white p-10 border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.07)] transition-all duration-500 ease-out"
//             >
//               {/* Subtle Decorative Line */}
//               <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-600/10 group-hover:bg-amber-600/60 transition-colors duration-500" />

//               <div className="mb-8">
//                 <Quote
//                   className="text-amber-700/10 group-hover:text-amber-700/20 transition-colors duration-500"
//                   size={42}
//                   strokeWidth={1}
//                 />
//               </div>

//               <blockquote className="flex-grow">
//                 <p className="text-lg leading-relaxed font-serif italic text-slate-700 group-hover:text-slate-900 transition-colors duration-300">
//                   "{review.text}"
//                 </p>
//               </blockquote>

//               <div className="mt-10 pt-8 border-t border-slate-50">
//                 <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900">
//                   {review.name}
//                 </h4>
//                 <div className="flex justify-between items-center mt-2">
//                   <span className="text-[10px] text-slate-400 uppercase tracking-widest">
//                     Verified Client
//                   </span>
//                   <div className="flex text-amber-500/40 gap-0.5">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         size={10}
//                         fill="currentColor"
//                         strokeWidth={0}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Footer Link */}
//         <div className="mt-20 text-center">
//           <a
//             href="https://share.google/R8hMMgDFnz5A8FoAV"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group inline-flex flex-col items-center"
//           >
//             <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-500 group-hover:text-amber-800 transition-colors duration-300">
//               View all Google Reviews
//             </span>
//             <span className="h-px w-full bg-slate-200 mt-2 relative overflow-hidden">
//               <span className="absolute inset-0 bg-amber-800 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
//             </span>
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;

// "use client";
// import React from "react";
// import { Star, ArrowUpRight } from "lucide-react";

// const TestimonialsDark = () => {
//   const reviews = [
//     {
//       name: "Rose Kalunde",
//       text: "Thanks to Nganda cribs my wardrobes are amazing. Service was amazing, good communication skills looking forward to more creations.",
//       rating: 5,
//       size: "col-span-12 md:col-span-7", // Featured large card
//     },
//     {
//       name: "Shadrack Maleve",
//       text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill.",
//       rating: 5,
//       size: "col-span-12 md:col-span-5",
//     },
//     {
//       name: "David Baraka",
//       text: "Great customer service, very reliable service provider.",
//       rating: 5,
//       size: "col-span-12 md:col-span-5",
//     },
//     {
//       name: "Interior Excellence",
//       text: "The attention to detail in their woodwork is unparalleled in the region.",
//       rating: 5,
//       size: "col-span-12 md:col-span-7",
//     },
//   ];

//   return (
//     <section className="relative py-24 lg:py-40 bg-[#050505] text-white overflow-hidden">
//       {/* Cinematic Background Decoration */}
//       <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-10 pointer-events-none">
//         <h2 className="text-[20rem] font-black leading-none select-none italic text-slate-500">
//           Trust
//         </h2>
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         <div className="flex flex-col mb-16">
//           <div className="flex items-center gap-4 mb-4">
//             <div className="h-px w-12 bg-amber-500" />
//             <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-amber-500">
//               The Reviews
//             </span>
//           </div>
//           <h2 className="text-5xl md:text-7xl font-medium tracking-tight max-w-3xl leading-[0.95]">
//             Stories of <span className="text-slate-500">Craftsmanship.</span>
//           </h2>
//         </div>

//         {/* Bento Grid */}
//         <div className="grid grid-cols-12 gap-4">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className={`${review.size} relative overflow-hidden group p-8 md:p-12 rounded-2xl bg-gradient-to-br from-[#121212] to-[#0A0A0A] border border-white/5 hover:border-amber-500/30 transition-all duration-500`}
//             >
//               {/* Star Rating Overlay */}
//               <div className="flex gap-1 mb-6">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     size={12}
//                     fill="#f59e0b"
//                     className="text-amber-500"
//                   />
//                 ))}
//               </div>

//               <p className="text-xl md:text-2xl font-light leading-snug text-slate-300 group-hover:text-white transition-colors">
//                 {review.text}
//               </p>

//               <div className="mt-12 flex items-end justify-between">
//                 <div>
//                   <p className="text-xs text-amber-500 font-bold uppercase tracking-widest mb-1">
//                     Verified
//                   </p>
//                   <h4 className="text-lg font-medium">{review.name}</h4>
//                 </div>

//                 {/* Visual Accent */}
//                 <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 transition-all duration-500">
//                   <ArrowUpRight
//                     size={18}
//                     className="text-white group-hover:text-black transition-colors"
//                   />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Global Rating Footer */}
//         <div className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8">
//           <div className="flex items-center gap-6 mb-8 md:mb-0">
//             <div className="text-5xl font-light">4.9</div>
//             <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500 leading-tight">
//               Average Google
//               <br />
//               Customer Rating
//             </div>
//           </div>

//           <a
//             href="#"
//             className="px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-amber-500 transition-colors duration-300"
//           >
//             Read All 150+ Reviews
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsDark;

// "use client";
// import React, { useCallback } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

// const TestimonialsCarousel = () => {
//   // Initialize Embla with a loop and alignment
//   const [emblaRef, emblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   const scrollPrev = useCallback(() => {
//     if (emblaApi) emblaApi.scrollPrev();
//   }, [emblaApi]);

//   const scrollNext = useCallback(() => {
//     if (emblaApi) emblaApi.scrollNext();
//   }, [emblaApi]);

//   const reviews = [
//     {
//       name: "Rose Kalunde",
//       role: "Homeowner",
//       text: "Thanks to Nganda cribs my wardrobes are amazing. Service was amazing, good communication skills looking forward to more creations.",
//     },
//     {
//       name: "Shadrack Maleve",
//       role: "Art Director",
//       text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill, every finish of pride.",
//     },
//     {
//       name: "David Baraka",
//       role: "Business Owner",
//       text: "Great customer service, very reliable service provider. They exceeded every expectation we had for our office space.",
//     },
//   ];

//   return (
//     <section className="py-24 lg:py-40 bg-gray-900 text-white overflow-hidden">
//       <div className="container mx-auto px-4">
//         {/* Section Header */}
//         <div className="flex flex-col items-center text-center mb-16">
//           <Quote
//             className="text-amber-600 mb-6 opacity-50"
//             size={40}
//             strokeWidth={1}
//           />
//           <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tight italic">
//             Client{" "}
//             <span className="text-amber-500/80 not-italic">Reflections</span>
//           </h2>
//         </div>

//         {/* Embla Viewport */}
//         <div className="relative max-w-5xl mx-auto">
//           <div
//             className="overflow-hidden cursor-grab active:cursor-grabbing"
//             ref={emblaRef}
//           >
//             <div className="flex">
//               {reviews.map((review, index) => (
//                 <div
//                   key={index}
//                   className="flex-[0_0_100%] min-w-0 px-4 md:px-12"
//                 >
//                   <div className="relative py-12 text-center">
//                     {/* Background Numbering */}
//                     <span className="absolute top-0 left-1/2 -translate-x-1/2 text-9xl font-black opacity-[0.03] select-none">
//                       0{index + 1}
//                     </span>

//                     <div className="relative z-10">
//                       <div className="flex justify-center gap-1 mb-8">
//                         {[...Array(5)].map((_, i) => (
//                           <Star
//                             key={i}
//                             size={14}
//                             fill="#f59e0b"
//                             className="text-amber-500"
//                           />
//                         ))}
//                       </div>

//                       <p className="text-2xl md:text-4xl font-serif leading-snug mb-10 text-slate-200">
//                         "{review.text}"
//                       </p>

//                       <div className="space-y-1">
//                         <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-white">
//                           {review.name}
//                         </h4>
//                         <p className="text-[10px] uppercase tracking-widest text-amber-600/60 font-medium">
//                           {review.role}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Luxury Controls */}
//           <div className="flex justify-center items-center gap-8 mt-12">
//             <button
//               onClick={scrollPrev}
//               className="group p-4 border border-white/10 rounded-full hover:border-amber-500/50 transition-all duration-300"
//               aria-label="Previous slide"
//             >
//               <ChevronLeft
//                 size={20}
//                 className="text-slate-400 group-hover:text-amber-500 transition-colors"
//               />
//             </button>

//             <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

//             <button
//               onClick={scrollNext}
//               className="group p-4 border border-white/10 rounded-full hover:border-amber-500/50 transition-all duration-300"
//               aria-label="Next slide"
//             >
//               <ChevronRight
//                 size={20}
//                 className="text-slate-400 group-hover:text-amber-500 transition-colors"
//               />
//             </button>
//           </div>
//         </div>

//         {/* Brand Trust Footer */}
//         <div className="mt-20 flex justify-center">
//           <div className="px-6 py-3 border border-white/5 bg-white/[0.02] backdrop-blur-sm rounded-full">
//             <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500">
//               Trusted by 200+ Homeowners Worldwide
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsCarousel;

// "use client";
// import React, { useCallback } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";
// import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
// import Link from "next/link";

// const LuxuryMinimalCarousel = () => {
//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     { loop: true, align: "center" },
//     [Autoplay({ delay: 6000, stopOnInteraction: false })],
//   );

//   const scrollPrev = useCallback(
//     () => emblaApi && emblaApi.scrollPrev(),
//     [emblaApi],
//   );
//   const scrollNext = useCallback(
//     () => emblaApi && emblaApi.scrollNext(),
//     [emblaApi],
//   );

//   const reviews = [
//     {
//       name: "Rose Kalunde",
//       role: "Wardrobe Design",
//       text: "Thanks to Nganda cribs my wardrobes are amazing. Service was amazing, good communication skills looking forward to more creations.",
//     },
//     {
//       name: "Shadrack Maleve",
//       role: "Interior Artistry",
//       text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill, every finish of pride.",
//     },
//     {
//       name: "David Baraka",
//       role: "Reliable Solutions",
//       text: "Great customer service, very reliable service provider. They exceeded every expectation we had for our office space.",
//     },
//   ];

//   return (
//     <section className="py-24 lg:py-40 bg-[#FAF9F6] text-[#1A1A1A]">
//       <div className="container mx-auto px-6">
//         {/* Layout Wrapper: Split into Heading and Slider */}
//         <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
//           <div className="max-w-xl">
//             <h2 className="text-5xl md:text-7xl font-serif font-light leading-[1.1] tracking-tight">
//               Our <span className="italic text-amber-800/80">Clients</span>{" "}
//               <br />
//               Perspective.
//             </h2>
//           </div>

//           <div className="flex flex-col items-end gap-6">
//             <Link
//               href="/portfolio"
//               className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.4em] pb-2 border-b border-slate-900/10 hover:border-amber-800 transition-all duration-500"
//             >
//               Explore Portfolio
//               <ArrowUpRight
//                 size={14}
//                 className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"
//               />
//             </Link>
//           </div>
//         </div>

//         {/* Seamless Carousel */}
//         <div className="relative border-t border-slate-900/5 pt-16">
//           <div className="overflow-hidden" ref={emblaRef}>
//             <div className="flex">
//               {reviews.map((review, index) => (
//                 <div key={index} className="flex-[0_0_100%] min-w-0">
//                   <div className="max-w-4xl">
//                     <blockquote className="mb-12">
//                       <p className="text-3xl md:text-5xl font-serif font-light leading-[1.2] text-slate-800 italic">
//                         “{review.text}”
//                       </p>
//                     </blockquote>

//                     <div className="flex items-center gap-6">
//                       <div className="h-[1px] w-12 bg-amber-800/40" />
//                       <div>
//                         <h4 className="text-xs font-bold uppercase tracking-[0.3em]">
//                           {review.name}
//                         </h4>
//                         <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
//                           {review.role}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Minimalist Controls at Bottom Right */}
//           <div className="mt-16 flex justify-between items-center">
//             {/* Progress indicator */}
//             <div className="flex gap-2">
//               {reviews.map((_, i) => (
//                 <div key={i} className="h-1 w-1 bg-slate-300 rounded-full" />
//               ))}
//             </div>

//             <div className="flex gap-8">
//               <button
//                 onClick={scrollPrev}
//                 className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors"
//               >
//                 <ArrowLeft size={16} strokeWidth={1.5} /> Prev
//               </button>
//               <button
//                 onClick={scrollNext}
//                 className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors"
//               >
//                 Next <ArrowRight size={16} strokeWidth={1.5} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default LuxuryMinimalCarousel;

"use client";
import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import SectionHeading from "../ui/section-heading";

const LuxuryFinalCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 6000, stopOnInteraction: false })],
  );

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  const reviews = [
    {
      name: "Rose Kalunde",
      role: "Wardrobe Design",
      text: "Thanks to Nganda cribs my wardrobes are amazing. Service was amazing, good communication skills looking forward to more creations.",
    },
    {
      name: "Shadrack Maleve",
      role: "Interior Artistry",
      text: "Ngandacrib shaped my TV wall with care and artistry—every line speaks of skill, every finish of pride.",
    },
    {
      name: "David Baraka",
      role: "Reliable Solutions",
      text: "Great customer service, very reliable service provider. They exceeded every expectation we had for our office space.",
    },
  ];

  return (
    <section className="py-24 lg:py-40 bg-highlight ">
      <div className="container mx-auto px-6">
        {/* Header Section */}

        <SectionHeading
          eyebrow="The Reviews"
          title="Stories of"
          highlight="Craftsmanship"
        />

        {/* Seamless Slider */}
        <div className="relative ">
          {/* Minimalist Controls */}
          <div className="mt-20 flex justify-end">
            <div className="flex items-center gap-12">
              <button
                onClick={scrollPrev}
                className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
              >
                {/* <ArrowLeft className="h-4 w-4 text-muted-foreground font-light" /> */}
                <div className="w-8 h-[1px] bg-slate-200 group-hover:bg-black transition-colors" />
                Prev
              </button>
              <button
                onClick={scrollNext}
                className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
              >
                Next
                <div className="w-8 h-[1px] bg-slate-200 group-hover:bg-black transition-colors" />
                {/* <ArrowRight className="h-4 w-4 text-muted-foreground" /> */}
              </button>
            </div>
          </div>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {reviews.map((review, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0">
                  <div className="max-w-4xl">
                    {/* Rating Stars - Minimalist Gold */}
                    <div className="flex gap-1 mb-8 text-amber-600/60">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ))}
                    </div>

                    <blockquote className="mb-12">
                      <p className="text-3xl md:text-5xl font-serif font-light leading-[1.2] text-slate-800 italic">
                        “{review.text}”
                      </p>
                    </blockquote>

                    <div className="flex items-center gap-6">
                      <div className="h-[1px] w-12 bg-amber-800/40" />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em]">
                          {review.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center text-center w-full mt-12">
          <Link
            href="/services"
            className="group inline-flex flex-col items-center "
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-500 group-hover:text-amber-800 transition-colors duration-300">
              Explore Portfolio
            </span>
            <span className="h-px w-full bg-slate-200 mt-2 relative overflow-hidden">
              <span className="absolute inset-0 bg-amber-800 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LuxuryFinalCarousel;
