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
  const { space } = router.query;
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
          getCurrentSpace('audios', defaultCoun.isoCode, defaultLang.value)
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
        <section className='main-banner infoguide-banner  audiolisting-banner position-relative'>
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
                                      className='banner-box bannebg8'
                                      style={{
                                        backgroundImage: `url(${
                                          i.web[0].banner.length
                                            ? i.web[0].banner
                                            : '/_next/static/media/banner-image8.f1af79ab21215c75ea3cd3e66e06c15d.png'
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
                                        <h2 className='audio-title'>
                                          Audio Schools in Germany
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
                                      className='banner-box bannebg9'
                                      style={{
                                        backgroundImage: `url(${
                                          i.web[1].banner.length
                                            ? i.web[1].banner
                                            : '/_next/static/media/banner-image9.5d4fe992d5e3ef38547964b9cc288bb8.png'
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
                              </>
                            );
                          }
                        });
                      }
                    })}
                </div>
              )}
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
                                          className='banner-box bannebg8'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[0].banner.length
                                                ? i.web[0].banner
                                                : '/_next/static/media/banner-image8.f1af79ab21215c75ea3cd3e66e06c15d.png'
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
                                            <h2 className='audio-title'>
                                              Audio Schools in Germany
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
                                          className='banner-box bannebg9'
                                          style={{
                                            backgroundImage: `url(${
                                              i.web[1].banner.length
                                                ? i.web[1].banner
                                                : '/_next/static/media/banner-image9.5d4fe992d5e3ef38547964b9cc288bb8.png'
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
