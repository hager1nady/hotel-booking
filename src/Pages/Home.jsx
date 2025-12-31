import React from 'react'
import Hero from '../Components/Hero'
import FeaturedDestination from '../Components/FeaturedDestination'
import ExclusiveOffers from '../Components/ExclusiveOffers'
import Tistimonial from '../Components/Tistimonial'
import NewsLatter from '../Components/NewsLatter';

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedDestination />
      <ExclusiveOffers />
      <Tistimonial />
      <NewsLatter />
    </div>
  )
}

export default Home