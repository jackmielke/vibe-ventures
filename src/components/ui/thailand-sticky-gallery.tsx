import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';

const ThailandStickyGallery = forwardRef<HTMLElement>((props, ref) => {
  return (
    <ReactLenis root={false}>
      <section className='text-white w-full bg-cyan-50' ref={ref}>
        <div className='container mx-auto px-4 py-20'>
          <div className='grid grid-cols-12 gap-4'>
            {/* Left Column */}
            <div className='grid gap-4 col-span-12 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-1.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-2.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-3.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-4.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-5.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>

            {/* Center Column - Sticky */}
            <div className='sticky top-0 h-screen w-full col-span-12 md:col-span-4 gap-4 grid grid-rows-3'>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/meditation-6.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/meditation-7.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/meditation-1.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>

            {/* Right Column */}
            <div className='grid gap-4 col-span-12 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-2.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-3.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-4.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-5.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/meditation-6.jpg'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
    </ReactLenis>
  );
});

ThailandStickyGallery.displayName = 'ThailandStickyGallery';

export default ThailandStickyGallery;
