/** @format */
import React, { useState } from 'react';
import MainHeader from '../components/MainHeader';
import MainBanner from '../components/MainBanner';
import ExploreNew2 from '../components/ExploreNew2';
import TrendingArticle from '../components/TrendingArticle';
import AddContainer1 from '../components/AddContainer1';
import FeaturedServices from '../components/FeaturedServices';
import FeaturedVideos from '../components/FeaturedVideos';
import AddContainer2 from '../components/AddContainer2';
import FeaturedMarketplaces from '../components/FeaturedMarketplaces';
import MainFooter from '../components/MainFooter';
import { Player } from 'video-react';
import Capsual from '../components/CapsualComponent';
import TrendingView from '../components/TrendingComponent';
import AttachmentView from '../components/AttachmentComponent';
import CommentView from '../components/CommentComponent';
import LeaveComment from '../components/LeaveComment';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import json from '../constants/example';
import Tags from '../constants/tags';
import { getTranslations } from '../redux/actions/translations/index';
const responsive = {
  desktop: {
    breakpoint: {
      max: 3000,
      min: 1024,
    },
    items: 1,
    partialVisibilityGutter: 40,
  },
  mobile: {
    breakpoint: {
      max: 767,
      min: 0,
    },
    items: 1,
    partialVisibilityGutter: 10,
  },
  tablet: {
    breakpoint: {
      max: 1024,
      min: 768,
    },
    items: 2,
    partialVisibilityGutter: 30,
  },
};

export default function home({ translateKeys }) {
  const [showCommentView, setShowCommentView] = useState(true);
  const [data, setData] = useState(json);

  return (
    <>
      <div className='main-wrapper artical-details'>
        <MainHeader translateKeys={translateKeys} />
        <div className='content-body'>
          <div className=''>
            <ul className='breadcum-list'>
              {/* <li className='breadcum'>
                <span className='tx-cl1 mb-0'>Home</span>
              </li>
              <li className='breadcum'>
                <span className='tx-cl1 mb-0'>InfoGuide</span>
              </li> */}
              <li className='breadcum active'>
                <span className=' mb-0'>Article</span>
              </li>
            </ul>
          </div>
          <div className='mat-title common-structure '>
            <div className='left-portion'>
              <h1 className='mattitle'>Furnished apartment Nuremberg</h1>
            </div>
            <div className='right-portion'>
              <div className='artical-list-action'>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/heart.svg' alt='Like' />
                  </button>
                  <span>197k</span>
                </div>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/share-1.svg' alt='Share' />
                  </button>
                  <span>Share</span>
                </div>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/ct-bookmark.svg' alt='Share' />
                  </button>
                  <span>Bookmark</span>
                </div>
              </div>
            </div>
          </div>
          <div className='date-pic'>
            <div class='inner-wrapper'>
              <p class='date-text mb-0'>
                <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                <span>21 May 2021</span>
              </p>
            </div>
            <div className='d-xl-none d-inline-flex'>
              <div className='artical-list-action'>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/heart.svg' alt='Like' />
                  </button>
                  <span>197k</span>
                </div>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/share-1.svg' alt='Share' />
                  </button>
                  <span>Share</span>
                </div>
                <div className='inner-wrapper'>
                  <button className='app-btn-clear action-btn'>
                    <img src='/assets/images/ct-bookmark.svg' alt='Share' />
                  </button>
                  <span>Bookmark</span>
                </div>
              </div>
            </div>
          </div>
          <div
            className='banner-image-wrapper'
            style={{ backgroundImage: `url(/assets/images/mask-group.png)` }}
          >
            {/* <img src='/assets/images/mask-group.png' alt='Date' /> */}
          </div>
          <div className='main-content-block common-structure align-items-start'>
            <div className='left-portion'>
              {/* <p className='text-ct'>
                Nuremberg‘s district Gostenhof is located slightly outside of
                the city center but still belongs to Nuremberg Mitte. There
                isn’t much to explore historically in this part of town but
                everyone who likes unusual stores, art and merchandise will be
                happy with a furnished apartment in{' '}
                <span className='ct-link'>Gostenhof.</span>
              </p>
              <p className='text-ct'>
                This part of Nuremberg offers a versatile collection of bars,
                pubs and restaurants, creating a very pulsating nightlife.
                Because of the many clashing construction styles and the
                international atmosphere, Gostenhof is sometimes called
                <span className='ct-link'> “Klein-Kreuzberg” </span> (Little
                Kreuzberg, after the vibrant district in Berlin).
              </p>
              <div className='mg-title-block'>
                <h3 className='mg-title '>Nuremberg modernity</h3>
              </div>
              <p className='text-ct'>
                In Nuremberg modernity meets history. This is especially
                striking in the area around the Neue Museum. The modern museum
                building is surrounded by{' '}
                <span className='ct-color'>historic houses</span> that date back
                to the 15th century. Nuremberg is well-known for the Kaiserburg
                (Nuremberg Castle) and the Christkindlesmarkt (Christmas
                market), that takes place every year around Christmas. Nuremberg
                was the first city to{' '}
                <span className='ct-link'>implement reformation</span>. It is
                the birthplace of German artist Albrecht Dürer, after whom the
                Nuremberg airport was named in 2014. Rent a furnished apartment
                in Nuremberg and breathe in the{' '}
                <span className='ct-link'>historical air of the city</span>.{' '}
              </p>
              <p className='text-ct'>
                Nuremberg Mitte has many urban districts. For example the Old
                Town is located here. The district around the{' '}
                <span className='ct-link'>Kaiserbur </span> (Nuremberg Castle)
                is the historical center of the city. South of the Kaiserburg
                lies the central market, which is the city center of Nuremberg.
                That’s because it was once the biggest and most important
                trading center in Europe. Around that is a very vast pedestrian
                area. This is also where the Nuremberg{' '}
                <span className='ct-link'>Christkindlesmarket </span> (Christmas
                market) takes place in winter. The districts that surround the
                inner city still belong to Nuremberg Mitte. Anyone who rents a
                furnished apartment here is connected very closely to the
                happenings of the city
              </p>
              <div
                className='banner-image-wrapper second-banner'
                style={{
                  backgroundImage: "url('/assets/images/mask-group2.png')",
                }}
              >
       
              </div>

              <div className='mg-small-title-block'>
                <h3 className='mg-title '> Nuremberg‘s district Gostenhof</h3>
              </div>
              <p className='text-ct'>
                Nuremberg‘s district Gostenhof is located slightly outside of
                the city center but still belongs to Nuremberg Mitte. There
                isn’t much to explore historically in this part of town but
                everyone who likes unusual stores, art and merchandise will be
                happy with a furnished apartment in
                <span className='ct-link'> Gostenhof</span>. This part of
                Nuremberg offers a versatile collection of bars, pubs and
                restaurants, creating a very pulsating nightlife. Because of the
                many clashing construction styles and the international
                atmosphere, Gostenhof is sometimes called{' '}
                <span className='ct-link'>“Klein-Kreuzberg”</span> (Little
                Kreuzberg, after the vibrant district in Berlin).
              </p>

              <div className='ct-video-box'>
                <div className='disp-img-box '>
                  <div className='video-wrapper videobg-41'>
                    <Player>
                      <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                    </Player>
                  </div>
                </div>
              </div>
              <p className='text-ct'>
                In Nuremberg modernity meets history. This is especially
                striking in the area around the Neue Museum. The modern museum
                building is surrounded by{' '}
                <span className='ct-color'>historic houses </span>that date back
                to the 15th century. Nuremberg is well-known for the Kaiserburg
                (Nuremberg Castle) and the Christkindlesmarkt (Christmas
                market), that takes place every year around Christmas. Nuremberg
                was the first city to{' '}
                <span className='ct-link'>implement reformation.</span> It is
                the birthplace of German artist Albrecht Dürer, after whom the
                Nuremberg airport was named in 2014. Rent a furnished apartment
                in Nuremberg and breathe in the{' '}
                <span className='ct-link'>historical air of the city</span>.
              </p> */}
              {data.blocks.map((t) => {
                return <Tags tag={t} key={t.id} />;
              })}
              <Capsual keywords={[]} />
              <div className='hr'></div>

              {/* trending ipad and mobile view start  */}

              <div className='trending-block-wrapper  d-xl-none '>
                <div className='trending-artical-title-block'>
                  <h3 className='trending-title'>Trending Articles</h3>
                </div>

                <div className='app-slider'>
                  <Carousel
                    additionalTransfrom={0}
                    arrows={false}
                    autoPlaySpeed={3000}
                    centerMode={false}
                    className=''
                    containerClass='container-padding-bottom'
                    // customButtonGroup={<SliderCustomButtonGroup />}
                    dotListClass=''
                    draggable
                    focusOnSelect={false}
                    infinite={true}
                    itemClass=''
                    keyBoardControl
                    minimumTouchDrag={80}
                    renderButtonGroupOutside
                    renderDotsOutside={false}
                    showDots={true}
                    sliderClass=''
                    slidesToSlide={1}
                    swipeable
                    responsive={responsive}
                    partialVisibilityGutter='22'
                  >
                    <div className='slider-item'>
                      <div className='slider-wrapper pb-4'>
                        <div className='card article-card'>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage: 'url(/assets/images/tr-1.png)',
                            }}
                          ></div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              Advertisement workshop
                            </h3>
                          </div>
                          <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                              <div className='inner-wrapper'>
                                <p className='date-text mb-0'>
                                  <img
                                    src='/assets/images/icon-calender-blue.svg'
                                    alt='Date'
                                  />
                                  <span>21 May 2021</span>
                                </p>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-heart-red.svg'
                                    alt='Like'
                                  />
                                </button>
                                <span>197k</span>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-share-orange.svg'
                                    alt='Share'
                                  />
                                </button>
                                <span>Share</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='slider-item'>
                      <div className='slider-wrapper pb-4'>
                        <div className='card article-card'>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage: 'url(/assets/images/tr-1.png)',
                            }}
                          ></div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              Advertisement workshop
                            </h3>
                          </div>
                          <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                              <div className='inner-wrapper'>
                                <p className='date-text mb-0'>
                                  <img
                                    src='/assets/images/icon-calender-blue.svg'
                                    alt='Date'
                                  />
                                  <span>21 May 2021</span>
                                </p>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-heart-red.svg'
                                    alt='Like'
                                  />
                                </button>
                                <span>197k</span>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-share-orange.svg'
                                    alt='Share'
                                  />
                                </button>
                                <span>Share</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='slider-item'>
                      <div className='slider-wrapper pb-4'>
                        <div className='card article-card'>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage: 'url(/assets/images/tr-1.png)',
                            }}
                          ></div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              Advertisement workshop
                            </h3>
                          </div>
                          <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                              <div className='inner-wrapper'>
                                <p className='date-text mb-0'>
                                  <img
                                    src='/assets/images/icon-calender-blue.svg'
                                    alt='Date'
                                  />
                                  <span>21 May 2021</span>
                                </p>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-heart-red.svg'
                                    alt='Like'
                                  />
                                </button>
                                <span>197k</span>
                              </div>
                              <div className='inner-wrapper'>
                                <button className='app-btn-clear action-btn'>
                                  <img
                                    src='/assets/images/icon-share-orange.svg'
                                    alt='Share'
                                  />
                                </button>
                                <span>Share</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Carousel>
                </div>
              </div>

              {/* Trending i pad and mobile view end */}

              <AttachmentView attachments={[]} />
              <div className='hr'></div>
              <div className='btn-block'>
                <button
                  class='custom-primary text-uppercase width-100 ct-blk-btn'
                  type='button'
                  onClick={() => setShowCommentView(!showCommentView)}
                >
                  Hide Comments (2){' '}
                  <span>
                    <svg
                      width='14'
                      height='8'
                      viewBox='0 0 14 8'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M6.99972 0.0100245C6.74881 0.0100245 6.49793 0.105827 6.30664 0.297029L0.286954 6.31677C-0.0959768 6.6997 -0.0959768 7.32056 0.286954 7.70334C0.669729 8.08611 1.29046 8.08611 1.67342 7.70334L6.99972 2.37673L12.326 7.70315C12.709 8.08593 13.3296 8.08593 13.7124 7.70315C14.0955 7.32037 14.0955 6.69952 13.7124 6.31659L7.6928 0.296842C7.50141 0.105609 7.25053 0.0100245 6.99972 0.0100245Z'
                        fill='white'
                      />
                    </svg>
                  </span>
                </button>
              </div>
              <div className={showCommentView ? '' : 'd-none'}>
                <CommentView />
              </div>
              <div className='hr'></div>
              <LeaveComment />
            </div>
            <div className='right-portion'>
              <div className='advt-1'>
                <img
                  src='/assets/images/advt.png'
                  className='img-fluid'
                  alt='advt-1'
                />
              </div>
              <div className='advt-2 text-center'>
                <img
                  src='/assets/images/advt2.png'
                  className='img-fluid'
                  alt='advt2'
                />
              </div>
              <TrendingView />
            </div>
          </div>
        </div>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('home-page');

  // Pass data to the page via props
  return { props: { translateKeys } };
}
