import React from 'react'
import "@/app/globals.css"
import Header from '@/components/header/Header'
import AlFuttail from '@/components/al-futtail/AlFuttail.js'
import ProposedMedia from '@/components/proposed-media/ProposedMedia'

const AlfuttailContainer = () => {
  return (
    <>
      <Header/>
      <AlFuttail/>
      <ProposedMedia/>
    </>
  )
}

export default AlfuttailContainer
