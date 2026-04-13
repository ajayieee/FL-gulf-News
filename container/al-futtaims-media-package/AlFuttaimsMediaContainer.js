import React from 'react'
import "@/app/globals.css"
import Header from '@/components/header/Header'
import ProposedMedia from '@/components/proposed-media/ProposedMedia'
import AlFuttaimsMedia from '@/components/al-futtaims-media-package/AlFuttaimsMedia.js'

const AlFuttaimsMediaContainer = () => {
    return (
        <>
            <Header />
            <AlFuttaimsMedia />
            <ProposedMedia />
        </>
    )
}

export default AlFuttaimsMediaContainer
