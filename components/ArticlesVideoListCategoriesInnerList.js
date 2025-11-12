import React, { useState } from 'react';

import { Player } from 'video-react';
import AddContainer3 from './AddContainer3';

export default function ArticlesListCategoriesInnerList() {
  const [activeTabArticle, setActiveTabArticle] = useState('articleTab1');

  const toggle = (tab) => {
    if (activeTabArticle !== tab) setActiveTabArticle(tab);
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleFilter = () => setDropdownOpen((prevState) => !prevState);
  const [lastClicked, setLastClicked] = useState('Promoted First');

  return (
    <>
      <div className='articles-listing'>
        <div className='row article-list-row'>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img17.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img18.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img19.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img20.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img21.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img22.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='mb-4'>
        <AddContainer3 />
      </div>
      <div className='articles-listing'>
        <div className='row article-list-row'>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img17.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img18.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img19.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img20.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img21.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img22.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='mb-4'>
        <AddContainer3 />
      </div>
      <div className='articles-listing'>
        <div className='row article-list-row'>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img17.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img18.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-4 col-lg-6 article-list-col'>
            <div className='card article-card video-card'>
              <div
                className='disp-img-box'
                style={{
                  backgroundImage: 'url(/assets/images/article-img19.png)',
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
                <p className='date-text'>
                  <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                  <span>21 May 2021</span>
                </p>
                <h3 className='card-title'>
                  <a
                    href='/videodetails'
                    title='Does Kindergarten attendance matter?'
                  >
                    Does Kindergarten attendance matter?
                  </a>
                </h3>
                <p class='card-desc'>
                  History, culture, and natural beauty perhaps best describe the
                  essence
                </p>
                <div className='card-tags'>
                  <a href='#' className='card-tag'>
                    germany
                  </a>
                  <a href='#' className='card-tag'>
                    places
                  </a>
                  <a href='#' className='card-tag'>
                    mostvisitated
                  </a>
                </div>
              </div>
              <div className='card-footer d-flex justify-content-between align-items-center'>
                <div className='left-box d-flex align-items-center'>
                  <div className='inner-wrapper'>
                    <button className='app-btn-clear action-btn'>
                      <img src='/assets/images/icon-heart-red.svg' alt='Like' />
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
                <div className='right-box'>
                  <button className='app-btn-clear action-btn'>
                    <img
                      src='/assets/images/icon-bookmark-blue.svg'
                      alt='Bookmark'
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
