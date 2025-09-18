'use client';
import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';

const images = [
  "/lovable-uploads/0229c37c-3dd5-4a47-b21a-21ffb0c03f28.png",
  "/lovable-uploads/0e44b0e9-7327-453a-978b-f457f9ea6d67.png",
  "/lovable-uploads/23fafd04-9aa3-416e-9c2d-aaa039cce58f.png",
  "/lovable-uploads/24fcd359-b610-4871-8e6a-622366cb4256.png",
  "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
  "/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png",
  "/lovable-uploads/3583d74c-6901-497b-91ce-888c43cbcc22.png",
  "/lovable-uploads/42c80c9f-88eb-422a-a123-ea47cd4e8dc4.png",
  "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
  "/lovable-uploads/602bc6b8-fad9-47b4-a71a-4b38beacd14c.png",
  "/lovable-uploads/7042c74f-f707-4ee9-a48a-161e0749a322.png",
  "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png",
  "/lovable-uploads/9dc926de-aef4-4222-8b2c-b36b7ab6e4f0.png",
  "/lovable-uploads/aa2f80c4-2998-4aa4-bc63-5df5fc287d53.png",
  "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png"
];

const Component = forwardRef<HTMLElement>((props, ref) => {
  return (
    <ReactLenis root>
      <main className='bg-black' ref={ref}>
        <div className='wrapper'>
          <section className='text-white h-screen w-full bg-slate-950 grid place-content-center sticky top-0'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            
            <h1 className='2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%]'>
              Vibe Gallery
              <br />
              Residency Moments
              <br />
              Scroll down! 👇
            </h1>
          </section>
        </div>

        <section className='text-white w-full bg-slate-950'>
          <div className='grid grid-cols-12 gap-2'>
            <div className='grid gap-2 col-span-4'>
              <figure className='w-full'>
                <img
                  src={images[0]}
                  alt='Residency moment 1'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[1]}
                  alt='Residency moment 2'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[2]}
                  alt='Residency moment 3'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[3]}
                  alt='Residency moment 4'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[4]}
                  alt='Residency moment 5'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
            <div className='sticky top-0 h-screen w-full col-span-4 gap-2 grid grid-rows-3'>
              <figure className='w-full h-full'>
                <img
                  src={images[5]}
                  alt='Featured residency moment 1'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src={images[6]}
                  alt='Featured residency moment 2'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src={images[7]}
                  alt='Featured residency moment 3'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
            <div className='grid gap-2 col-span-4'>
              <figure className='w-full'>
                <img
                  src={images[8]}
                  alt='Residency moment 6'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[9]}
                  alt='Residency moment 7'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[10]}
                  alt='Residency moment 8'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[11]}
                  alt='Residency moment 9'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src={images[12]}
                  alt='Residency moment 10'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
          </div>
        </section>

        <footer className='group bg-slate-950'>
          <h1 className='text-[16vw] translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear'>
            vibe-code
          </h1>
          <div className='bg-black h-40 relative z-10 grid place-content-center text-2xl rounded-tr-full rounded-tl-full'></div>
        </footer>
      </main>
    </ReactLenis>
  );
});

Component.displayName = 'StickyScrollGallery';

export default Component;