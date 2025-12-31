import { assets } from '@/assets/assets'
import NewsLetter from '@/components/NewsLetter'
import Title from '@/components/Title'
import React from 'react'

const About = () => {
  return (
    <div className="border-t">

      {/* ABOUT TITLE */}
      <div className="text-2xl text-center pt-10">
        <Title text1="ABOUT" text2="US" />
      </div>

      {/* ABOUT CONTENT */}
      <div className="my-12 flex flex-col md:flex-row gap-16 items-center max-w-6xl mx-auto px-4">
        
        
        <div className="overflow-hidden w-full max-w-[500px] shadow-sm">
          <img
            src={assets.about_img}
                    className='w-full h-full object-cover hover:scale-105 transition-transform duration-700' 
          
            alt="About Trendz"
          />
        </div>

        <div className="flex flex-col gap-6 md:w-1/2 text-gray-600 text-sm leading-relaxed">
          <p>
            Trendz was born out of a passion for effortless style and a desire to simplify the modern wardrobe. We believe that fashion should be a balance of bold editorial statements and timeless minimalist comfort.
          </p>

          <p>
            Since our inception, we have worked tirelessly to curate a collection that speaks to the individual who values quality over quantity. Each piece is selected with an eye for detail and longevity.
          </p>

          <h3 className="text-gray-800 font-semibold text-base mt-2 tracking-widest uppercase">
            Our Mission
          </h3>

          <p>
            Our mission is to empower our customers with confidence through curated fashion. We aim to provide a seamless shopping experience that brings premium designs directly to your doorstep.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US TITLE */}
      <div className="text-xl text-center py-10">
        <Title text1="WHY" text2="CHOOSE US" />
      </div>

      {/* FEATURES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 max-w-6xl mx-auto px-4 mb-24">

        {/* CARD 1 */}
        <div className="border border-gray-100 p-12 flex flex-col gap-5 hover:bg-black hover:text-white transition-all duration-500 cursor-default group">
          <h4 className="text-gray-800 font-semibold uppercase tracking-widest text-xs group-hover:text-white">
            Quality Assurance
          </h4>
          <p className="text-gray-500 text-sm leading-relaxed font-light group-hover:text-gray-300">
            We meticulously source and inspect every garment to ensure it meets our high standards for durability and fit.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="border border-gray-100 p-12 flex flex-col gap-5 hover:bg-black hover:text-white transition-all duration-500 cursor-default group">
          <h4 className="text-gray-800 font-semibold uppercase tracking-widest text-xs group-hover:text-white">
            Convenience
          </h4>
          <p className="text-gray-500 text-sm leading-relaxed font-light group-hover:text-gray-300">
            With our user-friendly interface, shopping for your next favorite outfit is just a click away.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="border border-gray-100 p-12 flex flex-col gap-5 hover:bg-black hover:text-white transition-all duration-500 cursor-default group">
          <h4 className="text-gray-800 font-semibold uppercase tracking-widest text-xs group-hover:text-white">
            Exceptional Support
          </h4>
          <p className="text-gray-500 text-sm leading-relaxed font-light group-hover:text-gray-300">
            Our dedicated team is committed to your satisfaction, providing personalized support for a perfect experience.
          </p>
        </div>

      </div>

      <NewsLetter />
    </div>
  )
}

export default About