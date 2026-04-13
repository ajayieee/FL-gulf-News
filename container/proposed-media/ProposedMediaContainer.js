import React from 'react'
import "@/app/globals.css"
import Header from '@/components/header/Header'
import ProposedMedia from '@/components/proposed-media/ProposedMedia'
import ProposedMediaPackage from '@/components/proposed-media-package/ProposedMediaPackage'

const ProposedMediaContainer = () => {
  return (
    <>
      <Header/>
      <ProposedMediaPackage/>
      <ProposedMedia/>
    </>
  )
}

export default ProposedMediaContainer
