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
import TrendingView from '../components/videoDetailsTrendingView';
import AttachmentView from '../components/AttachmentComponent';
import CommentView from '../components/VideodetailsComment';
import LeaveComment from '../components/LeaveComment';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { getTranslations } from '../redux/actions/translations/index';
import ReactDOM from 'react-dom';
import ModalVideo from 'react-modal-video';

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

export default function videodetails({ translateKeys }) {
  const [showCommentView, setShowCommentView] = useState(true);
  return (
    <>
      <div className='main-wrapper video-details artical-details'>
        <MainHeader translateKeys={translateKeys} />
        <div className='content-body'>
          <div className=''>
            <ul className='breadcum-list'>
              <li className='breadcum'>
                <span className='tx-cl1 mb-0'>Home</span>
              </li>
              <li className='breadcum'>
                <span className='tx-cl1 mb-0'>Video</span>
              </li>
              <li className='breadcum active'>
                <span className=' mb-0'>Child care and Kindergarten</span>
              </li>
            </ul>
          </div>
          <div className='mat-title common-structure '>
            <div className='left-portion'>
              <h1 className='mattitle'>Does Kindergarten attendance matter?</h1>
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
          <div className='banner-image-wrapper pt-0'>
            {/* <img src="/assets/images/mask-group.png" alt="Date" /> */}
            <div className='ct-video-box my-0'>
              <div
                className='disp-img-box '
                style={{
                  backgroundImage:
                    'url(/assets/images/video-details-poster.svg)',
                }}
              >
                <div className='video-wrapper videobg-41'>
                  <Player>
                    <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                  </Player>
                  {/* <React.Fragment>
                    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />

                    <button className="btn-primary" onClick={()=> setOpen(true)}>VIEW DEMO</button>
                  </React.Fragment> */}
                  <span class='video-time-lbl'>25:35</span>
                </div>
              </div>
            </div>
          </div>
          <div className='main-content-block common-structure align-items-start'>
            <div className='left-portion'>
              <p className='text-ct'>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
              </p>
              <Capsual keywords={[]} />
              <div className='hr'></div>

              {/* trending ipad and mobile view start  */}

              <div className='trending-block-wrapper  d-xl-none '>
                <div className='trending-artical-title-block'>
                  <h3 className='trending-title'>Trending Articles</h3>
                </div>

                <div className='app-slider '>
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
                        <div className='card article-card video-card '>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage:
                                'url(/assets/images/videodetails-1.svg)',
                            }}
                          >
                            <div className='video-wrapper'>
                              <Player>
                                <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                              </Player>
                              <span className='video-time-lbl'>25:35</span>
                            </div>
                          </div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              The best legal company for your new Kita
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
                        <div className='card article-card video-card '>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage:
                                'url(/assets/images/videodetails-2.svg)',
                            }}
                          >
                            <div className='video-wrapper'>
                              <Player>
                                <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                              </Player>
                              <span className='video-time-lbl'>25:35</span>
                            </div>
                          </div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              Preschool Child Care in Germany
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
                        <div className='card article-card video-card '>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage:
                                'url(/assets/images/videodetails-3.svg)',
                            }}
                          >
                            <div className='video-wrapper'>
                              <Player>
                                <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                              </Player>
                              <span className='video-time-lbl'>25:35</span>
                            </div>
                          </div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              The Child Health Care System of Germany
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
                        <div className='card article-card video-card '>
                          <div
                            className='disp-img-box'
                            style={{
                              backgroundImage:
                                'url(/assets/images/videodetails-4.svg)',
                            }}
                          >
                            <div className='video-wrapper'>
                              <Player>
                                <source src='https://media.w3.org/2010/05/sintel/trailer_hd.mp4' />
                              </Player>
                              <span className='video-time-lbl'>25:35</span>
                            </div>
                          </div>
                          <div className='card-description'>
                            <h3 className='card-title'>
                              Preschool learning at home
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

              {/* <AttachmentView /> */}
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
              {/* <div className="advt-2 text-center">
                <img
                  src="/assets/images/advt2.png"
                  className="img-fluid"
                  alt="advt2"
                />
              </div> */}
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
