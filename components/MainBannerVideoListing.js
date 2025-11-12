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

export default function MainBannerVideoListing() {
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
  const [images, setImages] = useState([]);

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
          getCurrentSpace('videos', defaultCoun.isoCode, defaultLang.value)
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
        <section className='main-banner infoguide-banner videolisting-banner'>
          <div className='container-full banner-DesktopView'>
            <div className='banner-row d-flex'>
              {loading || !defaultSpace.space ? (
                <div className='section-app-loader'></div>
              ) : (
                defaultSpace.space &&
                defaultSpace.space.bannerImage &&
                defaultSpace.space.bannerImage.map((b, index) => {
                  if (defaultCoun.isoCode === b.country) {
                    return b.bannerImages.map((i, index) => {
                      if (i.language === defaultLang.value) {
                        return (
                          <div className='banner-col right-col flex-row'>
                            {i.web[0].banner.length ? (
                              <div
                                className='inner-wrapper first-box'
                                key={i.web[0].banner}
                              >
                                <div
                                  className='banner-box bannebg6'
                                  style={{
                                    backgroundImage: `url(${
                                      i.web[0].banner.length
                                        ? i.web[0].banner
                                        : '/_next/static/media/banner-image6.d5638d3a7bc8ee938dd369047b894923.png'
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
                                      <span>Top 10</span> baby day care center
                                      for working parent in <span>Germany</span>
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
                                  className='banner-box bannebg7'
                                  style={{
                                    backgroundImage: `url(${
                                      i.web[1].banner.length
                                        ? i.web[1].banner
                                        : '/_next/static/media/banner-image7.9d643d1847561271050082aa06b1b0aa.png'
                                    })`,
                                  }}
                                  onClick={() => {
                                    if (window && i.web[1].link) {
                                      window.location = i.web[1].link;
                                    }
                                  }}
                                ></div>
                              </div>
                            ) : (
                              <></>
                            )}
                          </div>
                        );
                      }
                    });
                  }
                })
              )}
              {/* )} */}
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
                                          className='banner-box bannebg6'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[0].banner.length
                                                ? i.web[0].banner
                                                : '/_next/static/media/banner-image6.d5638d3a7bc8ee938dd369047b894923.png'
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
                                          className='banner-box bannebg7'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[1].banner.length
                                                ? i.web[1].banner
                                                : '/_next/static/media/banner-image7.9d643d1847561271050082aa06b1b0aa.png'
                                            })`,
                                          }}
                                          onClick={() => {
                                            if (window && i.web[1].link) {
                                              window.location = i.web[1].link;
                                            }
                                          }}
                                        ></div>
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
