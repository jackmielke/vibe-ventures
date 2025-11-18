
import React, { forwardRef } from 'react';

const ThailandStickyGallery = forwardRef<HTMLElement>((props, ref) => {
  return (
      <section className='text-white w-full bg-cyan-50' ref={ref}>
        <div className='container mx-auto px-4 py-20'>
          <div className='grid grid-cols-1 md:grid-cols-12 gap-4'>
            {/* Left Column */}
            <div className='grid gap-4 col-span-1 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-1.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-2.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-3.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-4.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-5.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-11.png'
                  alt='Thailand community dinner'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>

            {/* Center Column - Sticky on desktop only */}
            <div className='md:sticky md:top-0 md:h-screen w-full col-span-1 md:col-span-4 gap-4 grid grid-rows-3'>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/thailand-6.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/thailand-7.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='/lovable-uploads/thailand-8.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>

            {/* Right Column */}
            <div className='grid gap-4 col-span-1 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-9.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-10.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-1.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-2.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-3.png'
                  alt='Thailand landscape'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='/lovable-uploads/thailand-12.png'
                  alt='Thailand travel signpost'
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-lg shadow-lg'
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
    
  );
});

ThailandStickyGallery.displayName = 'ThailandStickyGallery';

export default ThailandStickyGallery;
