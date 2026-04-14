import React from 'react'
import styles from "./ProposedMedia.module.scss"
import "@/app/globals.css"

import Image from 'next/image'
import img1 from "@/public/img-1.png"
import img2 from "@/public/img-2.png"
import img3 from "@/public/img-3.png"

import edit from "@/public/edit.png"
import dlt from "@/public/delete.png"
import calender from "@/public/calender1.png"
import check from "@/public/check-fill.png"






const ProposedMedia = () => {
  return (
    <>
      <section className={styles.propose}>
        <div className='container'>
          {/* <div className={styles.propose__head}>
          <p>Cost Proposal</p>
          <h2>Proposed Media Package</h2>
        </div> */}
        <div className={styles.propose__head}>
            <p>Cost Proposal</p>
            <div className={styles.propose__head__cont}>
              <input
                  type="text"
                  className={styles.propose__head__input}
                  defaultValue="Proposed Media Package"
              />
              <a href="#">
                  <Image src={edit} alt="edit" />
              </a>

            </div>
          </div>
          
          <div className={styles.propose__box}>
            <p>Digital Solutions</p>

            <div className={styles.propose__cardbox}>
              <div className={styles.propose__card}>
                <Image src={img1} alt="image-1" />
                <div className={styles.propose__content}>
                  <div className={styles.propose__content__top}>
                    <h3>Homepage Takeover</h3>
                    <div className={styles.propose__content__btn}>
                      <a href="#">
                        <Image src={edit} alt="edit" />
                      </a>
                      <a href="#">
                        <Image src={dlt} alt="delete" />
                      </a>
                    </div>
                  </div>
                  <div className={styles.propose__content__bottom}>
                    <div>
                      <div className={styles.propose__content__fbottom}>
                        {/* <div className={styles.fbottom__img}> */}
                        <Image src={calender} alt="calender" />
                        {/* </div> */}
                        <div className={styles.fbottom__text}>
                          {/* <span>1 day  |  Feb 01, 2025</span> */}
                          <span>1 Day</span>
                          <span>|</span>
                          <span>Feb 01, 2025</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.propose__content__sbottom}>

                      <span><Image src={check} alt="check" />Exclusive homepage presence for the day</span>
                      <span><Image src={check} alt="check" />100% share of voice</span><span><Image src={check} alt="check" />Great for high brand exposure</span>

                    </div>

                    <div className={styles.propose__content__tbottom}>
                      <h3>AED 90,000</h3>
                      <h5>AED 100,000</h5>

                    </div>

                  </div>
                </div>
              </div>
            </div>

            <div className={styles.propose__cardbox}>
              <div className={styles.propose__card}>
                <Image src={img2} alt="image-2" />
                <div className={styles.propose__content}>
                  <div className={styles.propose__content__top}>
                    <h3>Interstitial Ad</h3>
                    <div className={styles.propose__content__btn}>
                      <a href="#">
                        <Image src={edit} alt="edit" />
                      </a>
                      <a href="#">
                        <Image src={dlt} alt="delete" />
                      </a>
                    </div>
                  </div>
                  <div className={styles.propose__content__bottom}>
                    <div>
                      <div className={styles.propose__content__fbottom}>
                        {/* <div className={styles.fbottom__img}> */}
                        <Image src={calender} alt="calender" />
                        {/* </div> */}
                        <div className={styles.fbottom__text}>
                          <span>~1.2M Impressions</span>
                          <span>|</span>
                          <span>Feb 01, 2025</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.propose__content__sbottom}>

                      <span><Image src={check} alt="check" />Full-screen format ensuring undivided user attention</span>

                      <span><Image src={check} alt="check" />Appears during natural content transitions</span>

                      <span><Image src={check} alt="check" />High recall driven by immersive creative</span>

                    </div>

                    <div className={styles.propose__content__tbottom}>
                      <h3>AED 60,000</h3>
                      <h5>AED 75,000</h5>

                    </div>

                  </div>

                </div>
              </div>
            </div>

            <p>Print Solutions</p>

            <div className={styles.propose__cardbox}>
              <div className={styles.propose__card}>
                <Image src={img3} alt="image-3" />
                <div className={styles.propose__content}>
                  <div className={styles.propose__content__top}>
                    <h3>Front Page Strip</h3>
                    <div className={styles.propose__content__btn}>
                      <a href="#">
                        <Image src={edit} alt="edit" />
                      </a>
                      <a href="#">
                        <Image src={dlt} alt="delete" />
                      </a>
                    </div>
                  </div>
                  <div className={styles.propose__content__bottom}>
                    <div>
                      <div className={styles.propose__content__fbottom}>
                        {/* <div className={styles.fbottom__img}> */}
                        <Image src={calender} alt="calender" />
                        {/* </div> */}
                        <div className={styles.fbottom__text}>
                          <span>1 Day</span>
                          <span>|</span>
                          <span>Feb 01, 2025</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.propose__content__sbottom}>

                      <span><Image src={check} alt="check" />Prominent front-page positioning</span>

                      <span><Image src={check} alt="check" />High daily readership exposure</span>

                      <span><Image src={check} alt="check" />Guaranteed visibility alongside lead stories</span>

                    </div>

                    <div className={styles.propose__content__tbottom}>
                      <h3>AED 70,000</h3>
                      <h5>AED 85,000</h5>

                    </div>

                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>

      </section>

      <section className={styles.propose__footer}>
        <div className='container'>
          <div className={styles.propose__footer__start}>
            <div className={styles.propose__footer__box}>
              <div className={styles.propose__footer__left}>
                <p>This media package is built to deliver strong brand visibility across Gulf News’ premium digital and print environments.</p>
                <p>Each package is strategically assembled to balance reach, frequency, and contextual relevance, ensuring consistent presence across platforms and moments that matter.
                </p>
              </div>

              <div className={styles.propose__footer__right}>
                <div className={styles.propose__footer__tright}>
                  <h5 >Estimated Total Impact</h5>

                  <h1>~3,200,000</h1>

                  <h3>Impressions across Campaign Duration</h3>
                  <p >
                    Indicative impression estimates based on historical Gulf News
                    performance benchmarks. Final delivery may vary by timing,
                    availability, and audience behaviour.
                  </p>

                </div>
                <div className={styles.propose__footer__bright}>

                  <div className={styles.propose__footer__cont}>
                    <h3>Subtotal:</h3>
                    <h5>220,000</h5>
                  </div>

                  <div className={styles.propose__footer__cont}>
                    <h3>Tax VAT (5%):</h3>
                    <h5>11,000</h5>
                  </div>


                </div>

              </div>
            </div>
          </div>
          <div className={styles.propose__footer__end} >
            <p>Total Media Investment</p>
            <h4>AED 231,000</h4>
          </div>

        </div>
      </section>
    </>

  )
}

export default ProposedMedia
