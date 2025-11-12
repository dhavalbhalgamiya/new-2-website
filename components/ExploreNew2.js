/** @format */

import React, { useState, useEffect } from "react";
import Slider from "react-slick";

import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import SVG from "../components/Svg";
import Lottie from "react-lottie";
import loaderAnim from "../assets/data/loader-anim";
import { getTranslationForKeys } from "../constants/util";
function SliderNextArrow(props) {
  const { className, style, onClick, index, scopes } = props;

  if (index + 6 !== scopes.length && window && window.innerWidth >= 1600) {
    return (
      <button onClick={onClick} className="cust-slider-btn next-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24">
          <path
            fill="#fff"
            d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
          />
        </svg>
      </button>
    );
  }
  if (
    index + 5 !== scopes.length &&
    window &&
    window.innerWidth < 1600 &&
    window.innerWidth >= 1350
  ) {
    return (
      <button onClick={onClick} className="cust-slider-btn next-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24">
          <path
            fill="#fff"
            d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
          />
        </svg>
      </button>
    );
  }
  if (
    index + 4 !== scopes.length &&
    window &&
    window.innerWidth < 1350 &&
    window.innerWidth >= 991
  ) {
    return (
      <button onClick={onClick} className="cust-slider-btn next-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24">
          <path
            fill="#fff"
            d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
          />
        </svg>
      </button>
    );
  }
  if (
    index + 3 !== scopes.length &&
    window &&
    window.innerWidth < 991 &&
    window.innerWidth >= 550
  ) {
    return (
      <button onClick={onClick} className="cust-slider-btn next-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24">
          <path
            fill="#fff"
            d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
          />
        </svg>
      </button>
    );
  } else {
    return <></>;
  }
}

function SliderPrevArrow(props) {
  const { className, style, onClick, index } = props;
  if (index !== 0) {
    return (
      <button onClick={onClick} className="cust-slider-btn prev-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24">
          <path
            fill="#fff"
            d="M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z"
          />
        </svg>
      </button>
    );
  } else {
    return <></>;
  }
}
export default function ExploreNew2(props) {
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const countries = useSelector((store) => store.countryReducer.countryList);
  const scopesList = useSelector((store) => store.spacesReducer.spacesList);
  const [scopes, setScopes] = useState([]);
  const [index, setIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const loggedInUser = useSelector((state) => state.homeReducer.login);

  const dispatch = useDispatch();
  const breakPoints = [
    {
      breakpoint: 1600,
      settings: {
        slidesToShow: 5,
      },
    },
    {
      breakpoint: 1350,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2,
      },
    },
  ];
  useEffect(() => {}, [countries]);
  useEffect(() => {
    setLoading(true);
    async function fetchScopes() {
      if (scopesList) {
        let filteredScopes = await scopesList.map((s) => {
          let name = s.name;
          for (let i = 0; i < s.translation.length; i++) {
            if (
              defaultLang.value === s.translation[i].lang &&
              s.translation[i].value.length > 0
            ) {
              name = s.translation[i].value;
            }
          }
          return { ...s, name: name };
        });

        setScopes(filteredScopes);
      }
    }
    fetchScopes();
    setLoading(false);
  }, [scopesList, defaultLang, defaultCoun]);
  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    lazyLoad: false,
    nextArrow: (
      <SliderNextArrow
        index={index}
        scopes={scopes}
        breakPoints={breakPoints}
      />
    ),
    prevArrow: (
      <SliderPrevArrow
        index={index}
        scopes={scopes}
        breakPoints={breakPoints}
      />
    ),

    responsive: [
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1350,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
    beforeChange: (ind, newIndex) => {
      setIndex(newIndex);
    },
  };

  return (
    <>
      {/* <section id="explore" className="common-pad pb-0"></section> */}
      <section className="explore-new2 common-pad unselectable position-relative">
        <div className="exploreNew2-container">
          <h2 className="common-header">
            {getTranslationForKeys(
              "explore new2",
              props.translateKeys,
              defaultLang.value,
              "Explore New2"
            )}
          </h2>
          <p className="desc-text">
            {getTranslationForKeys(
              "explore new2 desc",
              props.translateKeys,
              defaultLang.value,
              `Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's`
            )}
          </p>
          {loading || !scopesList ? (
            <div className="section-app-loader">
              <Lottie
                options={loaderAnimOptions}
                height={200}
                width={200}
                isClickToPauseDisabled={true}
              />
            </div>
          ) : (
            <div className="spaces-wrapper">
              {scopes.length && (
                <Slider {...settings}>
                  {scopes.map((s) => {
                    return (
                      <div className="slider-item" key={s.name}>
                        <div className="space-box-col">
                          {/* <a href={s.href} style={{ textDecoration: 'none' }}> */}
                          {(s.code === "forum" || s.code === "news") &&
                          !loggedInUser ? (
                            <div
                              onClick={() =>
                                dispatch({
                                  type: "SET_SIGNIN_MODAL",
                                  data: true,
                                })
                              }
                            >
                              <div
                                className={
                                  s.isComingSoon
                                    ? "space-box comming-soon"
                                    : "space-box"
                                }
                              >
                                <div className="inner-wrapper">
                                  <div className="icon-box">
                                    <SVG url={s.iconImage} />
                                  </div>
                                  <h4 className="box-title">{s.name}</h4>
                                  {s.isComingSoon ? (
                                    <span className="status-text">
                                      {getTranslationForKeys(
                                        "coming soon",
                                        props.translateKeys,
                                        defaultLang.value,
                                        "Coming Soon"
                                      )}
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <Link href={s.isComingSoon ? "#" : `${s.href}`}>
                              <div
                                className={
                                  s.isComingSoon
                                    ? "space-box comming-soon"
                                    : "space-box"
                                }
                              >
                                <div className="inner-wrapper">
                                  <div className="icon-box">
                                    <SVG url={s.iconImage} />
                                  </div>
                                  <h4 className="box-title">{s.name}</h4>
                                  {s.isComingSoon ? (
                                    <span className="status-text">
                                      {getTranslationForKeys(
                                        "coming soon",
                                        props.translateKeys,
                                        defaultLang.value,
                                        "Coming Soon"
                                      )}
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </Slider>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
