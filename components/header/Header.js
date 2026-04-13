import React from 'react'
import styles from "./Header.module.scss"
import arrow from "@/public/left-arrow.png"
import save from "@/public/save.png"
import share from "@/public/share.png"
import "@/app/globals.css"


import Image from 'next/image'


const Header = () => {
  return (
      <header>
            <div className='container'>
                  <div className={styles.header}>
                              <div className={styles.header__left}>
                                    <a href="#">
                                          <Image src={arrow} alt="left-arrow"/>
                                    </a>
                              </div>
                              <div className={styles.header__right}>
                                    <div className={styles.header__save}>
                                          <a href="#">
                                                <Image src={save} alt="save"/>
                                          </a>
                                    </div>
                                    <div className={styles.header__share}>
                                          <a href="#">
                                                <Image src={share} alt="save"/>Share
                                          </a>
                              
                                    </div>

                              </div>
                  </div>
            </div>
      </header>
  )
}

export default Header
