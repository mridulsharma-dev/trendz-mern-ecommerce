import Bestseller from '@/components/bestseller'
import Hero from '@/components/hero'
import LatestCollection from '@/components/latestCollection'
import NewsLetter from '@/components/NewsLetter'
import Policy from '@/components/policy'
import React from 'react'

const Home = () => {
  return (
    <div>
     <Hero/>
     <LatestCollection/>
     <Bestseller/>
     <Policy/>
     <NewsLetter/>
    </div>
  )
}

export default Home
