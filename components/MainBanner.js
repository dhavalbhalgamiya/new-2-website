/** @format */

import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useDispatch, useSelector } from "react-redux";
import { getBanners } from "../redux/actions/home/index";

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

export default function MainBanner() {
  const [loading, setLoading] = useState(true);
  const [innerWidth, setInnerWidth] = useState(0);
  const dispatch = useDispatch();
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [language, setLanguage] = useState("");
  const [country, setCountry] = useState("");
  const banners = useSelector((state) => state.homeReducer.banners);
  useEffect(() => {
    setInnerWidth(window.innerWidth);
    window.addEventListener("resize", () => {
      setInnerWidth(window.innerWidth);
    });
    return () => {
      window.removeEventListener("resize", () => {});
    };
  }, []);
  useEffect(() => {
    async function getData() {
      if (
        defaultCoun.isoCode &&
        defaultLang.value &&
        (defaultCoun.isoCode !== country || defaultLang.value !== language)
      ) {
        setLanguage(defaultLang.value);
        setCountry(defaultCoun.isoCode);
        setLoading(true);
        await dispatch(getBanners(defaultCoun.isoCode, defaultLang.value));
        setLoading(false);
      }
    }
    getData();
  }, [defaultCoun, defaultLang]);

  const hideShow = (banners) => {
    if (innerWidth < 768) {
      if (
        banners &&
        banners.webResponsivebanners &&
        banners.webResponsivebanners.length > 0
      ) {
        let isNotEmpty = false;
        banners.webResponsivebanners.forEach((i) => {
          if (i.image.length > 0) {
            isNotEmpty = true;
            return;
          }
        });
        return isNotEmpty;
      } else {
        return false;
      }
    } else {
      if (
        banners &&
        banners.webDesktopbanners &&
        banners.webDesktopbanners.length > 0
      ) {
        let isNotEmpty = false;
        banners.webDesktopbanners.forEach((i) => {
          if (i.image.length > 0) {
            isNotEmpty = true;
            return;
          }
        });
        return isNotEmpty;
      } else {
        return false;
      }
    }
  };
  return (
    <>
      {hideShow(banners) && (
        <section className="main-banner">
          {banners &&
            banners.webDesktopbanners &&
            banners.webDesktopbanners.length > 0 && (
              <div className="container-full banner-DesktopView">
                <div className="banner-row d-flex">
                  {loading ? (
                    <div className="section-app-loader"></div>
                  ) : (
                    banners &&
                    banners.webDesktopbanners &&
                    banners.webDesktopbanners.length > 0 && (
                      <>
                        <div className="banner-col left-col">
                          <div
                            className="banner-box "
                            style={{
                              backgroundImage: `url(${banners.webDesktopbanners[0].image})`,
                            }}
                            onClick={() => {
                              if (window && banners.webDesktopbanners[0].link) {
                                window.location =
                                  banners.webDesktopbanners[0].link;
                              }
                            }}
                          ></div>
                        </div>
                        <div className="banner-col right-col">
                          <div className="inner-wrapper first-box">
                            {banners.webDesktopbanners.length >= 2 && (
                              <div
                                className="banner-box "
                                style={{
                                  backgroundImage: `url(${banners.webDesktopbanners[1].image})`,
                                }}
                                onClick={() => {
                                  if (
                                    window &&
                                    banners.webDesktopbanners[1].link
                                  ) {
                                    window.location =
                                      banners.webDesktopbanners[1].link;
                                  }
                                }}
                              ></div>
                            )}
                          </div>
                          <div className="inner-wrapper second-box">
                            {banners.webDesktopbanners.length === 3 && (
                              <div
                                className="banner-box "
                                style={{
                                  backgroundImage: `url(${banners.webDesktopbanners[2].image})`,
                                }}
                                onClick={() => {
                                  if (
                                    window &&
                                    banners.webDesktopbanners[2].link
                                  ) {
                                    window.location =
                                      banners.webDesktopbanners[2].link;
                                  }
                                }}
                              ></div>
                            )}
                          </div>
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
            )}
          {banners &&
            banners.webResponsivebanners &&
            banners.webResponsivebanners.length > 0 && (
              <div className="container-full banner-MobileView">
                <div className="app-slider">
                  <Carousel
                    additionalTransfrom={0}
                    arrows={false}
                    autoPlaySpeed={3000}
                    centerMode={false}
                    className=""
                    containerClass="container-padding-bottom"
                    dotListClass=""
                    draggable
                    focusOnSelect={false}
                    infinite={true}
                    itemClass=""
                    keyBoardControl
                    minimumTouchDrag={80}
                    renderButtonGroupOutside
                    renderDotsOutside={false}
                    showDots={true}
                    sliderClass=""
                    slidesToSlide={1}
                    swipeable
                    responsive={responsive}
                    partialVisibilityGutter="10"
                  >
                    {banners.webResponsivebanners[0].image.length ? (
                      <div className="slider-item">
                        <div className="banner-row d-flex">
                          <div className="banner-col left-col">
                            <div
                              className="banner-box bannebg1"
                              style={{
                                backgroundImage: `url(${banners.webResponsivebanners[0].image})`,
                              }}
                              onClick={() => {
                                if (
                                  window &&
                                  banners.webResponsivebanners[0].link
                                ) {
                                  window.location =
                                    banners.webResponsivebanners[0].link;
                                }
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                    {banners.webResponsivebanners.length >= 2 &&
                    banners.webResponsivebanners[1].image.length ? (
                      <div className="slider-item">
                        <div className="banner-row d-flex">
                          <div className="banner-col right-col">
                            <div className="inner-wrapper first-box">
                              <div
                                className="banner-box bannebg2"
                                style={{
                                  backgroundImage: `url(${banners.webResponsivebanners[1].image})`,
                                }}
                                onClick={() => {
                                  if (
                                    window &&
                                    banners.webResponsivebanners[1].link
                                  ) {
                                    window.location =
                                      banners.webResponsivebanners[1].link;
                                  }
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                    {banners.webResponsivebanners.length === 3 &&
                    banners.webResponsivebanners[2].image.length ? (
                      <div className="slider-item" id="explore">
                        <div className="banner-row d-flex">
                          <div className="banner-col right-col">
                            <div className="inner-wrapper second-box">
                              <div
                                className="banner-box bannebg3"
                                style={{
                                  backgroundImage: `url(${banners.webResponsivebanners[2].image})`,
                                }}
                                onClick={() => {
                                  if (
                                    window &&
                                    banners.webResponsivebanners[2].link
                                  ) {
                                    window.location =
                                      banners.webResponsivebanners[2].link;
                                  }
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </Carousel>
                </div>
              </div>
            )}
        </section>
      )}
    </>
  );
}
