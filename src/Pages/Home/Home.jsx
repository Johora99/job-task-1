import React from 'react'
import Faq from '../../Components/Faq/Faq'
import Banner from '../../Components/Banner/Banner'

export default function Home() {
  return (
    <div>
      <section className='mb-20'>
        <Banner />
      </section>
      <section className='mb-20'>
        <Faq />
      </section>
    </div>
  )
}
