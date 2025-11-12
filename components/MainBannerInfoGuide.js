import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentSpace } from '../redux/actions/spaces';
import { useRouter } from 'next/router';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const responsive = {
  desktop: {
    breakpoint: {
      max: 3000,
      min: 0,
    },
    items: 1,
    partialVisibilityGutter: 14,
  },
};

export default function MainBannerInfoGuide() {
  const [images, setImages] = useState([]);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const dispatch = useDispatch();
  const [lang, setLang] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(async () => {
    setLoading(true);
    async function fetchSpace() {
      if (
        defaultLang.value &&
        (lang !== defaultLang.value || country !== defaultCoun.isoCode)
      ) {
        setLang(defaultLang.value);
        setCountry(defaultCoun.isoCode);

        await dispatch(
          getCurrentSpace('info-guide', defaultCoun.isoCode, defaultLang.value)
        );
      }
    }
    await fetchSpace();
    if (defaultSpace.space) {
      setLoading(false);
    }
  }, [defaultLang, defaultCoun, defaultSpace]);
  useEffect(() => {
    if (defaultSpace.space && defaultSpace.space.bannerImage) {
      defaultSpace.space.bannerImage.map((b, index) => {
        if (defaultCoun.isoCode === b.country) {
          b.bannerImages.map((i, index) => {
            if (i.language === defaultLang.value) {
              let totalImages = [];
              if (i.web[0].banner.length) {
                totalImages.push(i.web[0]);
              }
              if (i.web[1].banner.length) {
                totalImages.push(i.web[1]);
              }
              setImages(totalImages);
            }
          });
        }
      });
    }
  }, [defaultLang, defaultCoun, defaultSpace]);

  return (
    <>
      {images.length ? (
        <section className='main-banner infoguide-banner'>
          <div className='container-full banner-DesktopView'>
            <div className='banner-row d-flex'>
              {loading || !defaultSpace.space ? (
                <div className='section-app-loader'></div>
              ) : (
                <div className='banner-col right-col flex-row'>
                  {defaultSpace.space &&
                    defaultSpace.space.bannerImage &&
                    defaultSpace.space.bannerImage.map((b, index) => {
                      if (defaultCoun.isoCode === b.country) {
                        return b.bannerImages.map((i, index) => {
                          if (i.language === defaultLang.value) {
                            return (
                              <>
                                {i.web[0].banner.length ? (
                                  <div
                                    className='inner-wrapper first-box'
                                    key={i.web[0].banner}
                                  >
                                    <div
                                      className='banner-box bannebg4'
                                      style={{
                                        backgroundImage: `url(${
                                          i.web[0].banner.length
                                            ? i.web[0].banner
                                            : '/_next/static/media/banner-image4.3fb532a11dcbc46d1676b9f06d058665.png'
                                        })`,
                                      }}
                                      onClick={() => {
                                        if (window && i.web[0].link) {
                                          window.location = i.web[0].link;
                                        }
                                      }}
                                    >
                                      {i.web[0].banner.length ? (
                                        <></>
                                      ) : (
                                        <h2 className='banner-text'>
                                          <span>Top 10</span> Reasons To Move To{' '}
                                          <span>Germany</span> In{' '}
                                          <span>2021</span>
                                        </h2>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <></>
                                )}

                                {i.web[1].banner.length ? (
                                  <div className='inner-wrapper second-box'>
                                    <div
                                      className='banner-box bannebg5'
                                      style={{
                                        backgroundImage: `url(${
                                          i.web[1].banner.length
                                            ? i.web[1].banner
                                            : '/_next/static/media/banner-image5.a4a24a88d96e7ef9faf0ccad2a36a586.png'
                                        })`,
                                      }}
                                      onClick={() => {
                                        if (window && i.web[1].link) {
                                          window.location = i.web[1].link;
                                        }
                                      }}
                                    >
                                      {i.web[1].banner.length ? (
                                        <></>
                                      ) : (
                                        <h2 className='banner-text'>
                                          Why{' '}
                                          <span>International students</span>{' '}
                                          choose to study in{' '}
                                          <span>Germany?</span>
                                        </h2>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <></>
                                )}
                              </>
                            );
                          }
                        });
                      }
                    })}
                </div>
              )}{' '}
            </div>
          </div>
          <div className='container-full banner-MobileView'>
            <div className='app-slider'>
              <Carousel
                additionalTransfrom={0}
                arrows={false}
                autoPlaySpeed={3000}
                centerMode={false}
                className=''
                containerClass='container-padding-bottom'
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
                partialVisibilityGutter='10'
              >
                {defaultSpace.space &&
                  defaultSpace.space.bannerImage &&
                  defaultSpace.space.bannerImage.map((b, index) => {
                    if (defaultCoun.isoCode === b.country) {
                      return b.bannerImages.map((i, index) => {
                        if (i.language === defaultLang.value) {
                          return (
                            <>
                              {i.web[0].banner.length ? (
                                <div
                                  className='slider-item'
                                  key={i.web[0].banner}
                                >
                                  <div className='banner-row d-flex'>
                                    <div className='banner-col left-col'>
                                      <div className='inner-wrapper first-box'>
                                        <div
                                          className='banner-box bannebg2'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[0].banner.length
                                                ? i.web[0].banner
                                                : '/_next/static/media/banner-image2.3c50dc1bd345c0232462bd4482d2b3a3.png'
                                            })`,
                                          }}
                                          onClick={() => {
                                            if (window && i.web[0].link) {
                                              window.location = i.web[0].link;
                                            }
                                          }}
                                        >
                                          {i.web[0].banner.length ? (
                                            <></>
                                          ) : (
                                            <h2 className='banner-text'>
                                              <span>Top 10</span> Reasons To
                                              Move To <span>Germany</span> In{' '}
                                              <span>2021</span>
                                            </h2>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : null}
                            </>
                          );
                        }
                      });
                    }
                  })}

                {defaultSpace.space &&
                  defaultSpace.space.bannerImage &&
                  defaultSpace.space.bannerImage.map((b, index) => {
                    if (defaultCoun.isoCode === b.country) {
                      return b.bannerImages.map((i, index) => {
                        if (i.language === defaultLang.value) {
                          return (
                            <>
                              {i.web[1].banner.length ? (
                                <div
                                  className='slider-item'
                                  key={i.web[1].banner}
                                >
                                  <div className='banner-row d-flex'>
                                    <div className='banner-col right-col'>
                                      <div className='inner-wrapper second-box'>
                                        <div
                                          className='banner-box bannebg3'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[1].banner.length
                                                ? i.web[1].banner
                                                : '/_next/static/media/banner-image3.a1cb12d459a370db82d632300d2efe34.png'
                                            })`,
                                          }}
                                          onClick={() => {
                                            if (window && i.web[1].link) {
                                              window.location = i.web[1].link;
                                            }
                                          }}
                                        >
                                          {i.web[1].banner.length ? (
                                            <></>
                                          ) : (
                                            <h2 className='banner-text'>
                                              Why{' '}
                                              <span>
                                                International students
                                              </span>{' '}
                                              choose to study in{' '}
                                              <span>Germany?</span>
                                            </h2>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : null}
                            </>
                          );
                        }
                      });
                    }
                  })}
              </Carousel>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
