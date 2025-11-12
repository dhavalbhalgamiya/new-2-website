/** @format */
import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { useSelector, useDispatch } from 'react-redux';
import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import {
  getTranslations,
  getTranslationsForStaticPage,
} from '../redux/actions/translations/index';
import {
  getTranslationForStaticKeys,
  getTranslationForKeys,
} from '../constants/util';
import Tags from '../constants/tags';
import Head from 'next/head';
import config from '../constants/config';
const mainUrl = config.mainURL;
function SliderNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <button onClick={onClick} className='cust-slider-btn next-btn'>
      <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 14 24'>
        <path
          fill='#fff'
          d='M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z'
        />
      </svg>
    </button>
  );
}

function SliderPrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <button onClick={onClick} className='cust-slider-btn prev-btn'>
      <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 14 24'>
        <path
          fill='#fff'
          d='M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z'
        />
      </svg>
    </button>
  );
}

export default function aboutus({ translateKeys, staticTranslateKeys }) {
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [content, setContent] = useState(null);
  var settings = {
    centerMode: true,
    infinite: content && content.team.members.length > 3,
    centerPadding: '300',
    slidesToShow: 3,
    slidesToScroll: 3,
    speed: 500,
    // variableWidth: true,
    dots: false,
    nextArrow: <SliderNextArrow />,
    prevArrow: <SliderPrevArrow />,
    responsive: [
      {
        breakpoint: 1700,
        settings: {
          centerPadding: '250',
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1600,
        settings: {
          centerPadding: '180',
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1500,
        settings: {
          centerMode: false,
          variableWidth: false,
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: content && content.team.members.length > 3,
        },
      },
      {
        breakpoint: 1450,
        settings: {
          centerMode: false,
          variableWidth: false,
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: content && content.team.members.length > 3,
          // dots: false,
        },
      },
      {
        breakpoint: 1199,
        settings: {
          centerMode: false,
          variableWidth: false,
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: content && content.team.members.length > 3,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: false,
          variableWidth: false,
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: content && content.team.members.length > 3,
          dots: true,
        },
      },
    ],
  };
  const findIndex = (i) => {
    let num = '1';

    if (i % 4 === 0) {
      num = '4';
    } else if (i % 3 === 0) {
      num = '3';
    } else if (i % 2 === 0) {
      num = '2';
    } else {
      num = '1';
    }
    console.log(num);
    return num;
  };
  useEffect(() => {
    if (defaultLang.value) {
      let data = getTranslationForStaticKeys(staticTranslateKeys, defaultLang);
      setContent(data);
    }
  }, [defaultLang]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);

  return (
    <>
      <Head>
        <title>About - New2 App</title>
        <meta
          name='description'
          content='New2App is to help people with numerous services. Our team will support you to get your preferable services and products. So please stay connected with us.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='About - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='New2App is to help people with numerous services. Our team will support you to get your preferable services and products. So please stay connected with us.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta property='og:url' content={mainUrl + 'aboutus'} key='ogurl' />
      </Head>
      <div className='main-wrapper unselectable'>
        <MainHeader translateKeys={translateKeys} />
        <section className='section-text-banner ex-light-gray-bg abtus-sec-pad'>
          <div className='container-center'>
            <div className='row'>
              <div className='col-md-12 col-lg-6 banner-col text-detail-col'>
                <div className='text-wrapper'>
                  <h2 class='common-header left-aligned'>
                    {content && content.header.title}
                  </h2>
                  {content &&
                    content.header.description.blocks.map((t) => {
                      return <Tags tag={t} key={t.id} />;
                    })}
                </div>
              </div>
              <div className='col-md-12 col-lg-6 banner-col banner-img-col'>
                <img src={content && content.header.image} />
              </div>
            </div>
          </div>
        </section>
        <section className='section-text-banner abtus-sec-pad pb-0'>
          <div className='container-center'>
            <h2 class='common-header main-title'>
              {content && content.visionMission.title}
            </h2>
            <div className='row'>
              <div className='col-md-12 col-lg-6 banner-col banner-img-col'>
                <div
                  className='img-display-box'
                  // src={content && content.visionMission.visionImage}
                  style={{
                    backgroundImage: `url(${
                      content && content.visionMission.visionImage
                    })`,
                  }}
                ></div>
              </div>
              <div className='col-md-12 col-lg-6 banner-col text-detail-col d-flex align-items-center'>
                <div className='text-wrapper'>
                  <h2 class='common-header left-aligned no-border'>
                    {content && content.visionMission.visionTitle}
                  </h2>
                  <p>
                    {content &&
                      content.visionMission.visionDescription.blocks.map(
                        (t) => {
                          return <Tags tag={t} key={t.id} />;
                        }
                      )}
                  </p>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-md-12 col-lg-6 banner-col text-detail-col d-flex align-items-center'>
                <div className='text-wrapper'>
                  <h2 class='common-header left-aligned no-border'>
                    {content && content.visionMission.missionTitle}
                  </h2>
                  <p>
                    {content &&
                      content.visionMission.missionDescription.blocks.map(
                        (t) => {
                          return <Tags tag={t} key={t.id} />;
                        }
                      )}
                  </p>
                </div>
              </div>
              <div className='col-md-12 col-lg-6 banner-col banner-img-col'>
                <div
                  className='img-display-box'
                  // src=
                  style={{
                    backgroundImage: `url(${
                      content && content.visionMission.missionImage
                    })`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-team-intro '>
          <div className='container-fluid'>
            <h2 class='common-header main-title'>
              {content && content.team.title}
            </h2>
            <p className='desc-text'>{content && content.team.subTitle}</p>
          </div>
          <div className='app-slider'>
            <Slider {...settings}>
              {content &&
                content.team.members.map((m, index) => {
                  console.log(m.memberName, index, 'members');
                  return (
                    <div className='slider-item'>
                      <div
                        className={`card team-info-card infocard-${findIndex(
                          index + 1
                        )} ${
                          (index + 1) % 2 === 0
                            ? 'info-bottom-aligned'
                            : 'info-top-aligned'
                        }`}
                      >
                        <div className='member-details'>
                          <h4 className='member-name'>{m.memberName} </h4>
                          <span className='member-desi'>
                            {m.memberPosition}
                          </span>
                          <hr />
                          <p className='member-desc'>{m.memberDescription}</p>
                          <div className='app-social-icons'>
                            {m.memberFacebook && (
                              <a
                                className='social-icons'
                                title={m.memberFacebook}
                                href={m.memberFacebook}
                              >
                                <img
                                  src='/assets/images/icon-social-facebook.svg'
                                  alt='Facebook'
                                />
                              </a>
                            )}
                            {m.memberLinkedIn && (
                              <a
                                className='social-icons'
                                title={m.memberLinkedIn}
                                href={m.memberLinkedIn}
                              >
                                <img
                                  src='/assets/images/icon-social-linkedin.svg'
                                  alt='LinkedIn'
                                />
                              </a>
                            )}
                            {m.memberInstagram && (
                              <a
                                className='social-icons'
                                title={m.memberInstagram}
                                href={m.memberInstagram}
                              >
                                <img
                                  src='/assets/images/icon-social-instagram.svg'
                                  alt='Instagram'
                                />
                              </a>
                            )}
                          </div>
                        </div>
                        <div
                          className='member-img-disp-box'
                          style={{
                            backgroundImage: `url(${m.memberImage})`,
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
            </Slider>
          </div>
        </section>
        <section className='section-download-app'>
          <div className='container-center'>
            <div className='row'>
              <div className='col-lg-12 col-xl-6 disp-img-col'>
                <img
                  src='/assets/images/aboutus-mobile-img.png'
                  alt='img-display-box'
                />
              </div>
              <div className='col-lg-12 col-xl-6 app-download-col d-flex align-items-center'>
                <div className='inner-wrapper'>
                  <h2 className='common-header left-aligned no-border'>
                    {getTranslationForKeys(
                      'download_app_now',
                      translateKeys,
                      defaultLang.value,
                      'Download App now'
                    )}
                  </h2>
                  <a class='app-btn-clear app-download-btn appstore-btn mr-2 mr-xl-5 mb-1'></a>
                  <a class='app-btn-clear app-download-btn playstore-btn mb-1'></a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('home-page');
  const staticTranslateKeys = await getTranslationsForStaticPage('about-us');
  // Pass data to the page via props
  return { props: { translateKeys, staticTranslateKeys } };
}
