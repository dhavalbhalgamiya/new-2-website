import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import { useDispatch, useSelector } from "react-redux";
import "react-multi-carousel/lib/styles.css";
import moment from "moment";
import Link from "next/link";
import { toast, Slide } from "react-toastify";
import { useRouter } from "next/router";
import { getTrendingArticles } from "../redux/actions/home/index";
import { getTranslationForKeys } from "../constants/util";
import {
  addRemoveBookmark,
  addRemoveLike,
} from "../redux/actions/counts/index";
import {
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  TwitterShareButton,
  TwitterIcon,
  WhatsappShareButton,
  WhatsappIcon,
  EmailShareButton,
  EmailIcon,
} from "react-share";
import { CopyToClipboard } from "react-copy-to-clipboard";
import * as Icon from "react-feather";
import config from "../constants/config";

const responsive = {
  desktop: {
    breakpoint: {
      max: 3000,
      min: 1024,
    },
    items: 3,
    partialVisibilityGutter: 40,
  },
  custom: {
    breakpoint: {
      max: 1199,
      min: 0,
    },
    items: 2,
    partialVisibilityGutter: 10,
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

export function SliderCustomButtonGroup({
  next,
  previous,
  goToSlide,
  index,
  articles,
  ...rest
}) {
  const {
    carouselState: { currentSlide },
  } = rest;

  return (
    <>
      <div className="custom-btn-wrapper">
        {window && window.innerWidth >= 1024 && articles.length >= 3 && (
          <button
            onClick={() => previous()}
            className={"cust-slider-btn prev-btn "}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 24"
            >
              <path
                fill="#fff"
                d="M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z"
              />
            </svg>
          </button>
        )}
        {window &&
          window.innerWidth < 1024 &&
          window.innerWidth >= 768 &&
          articles.length >= 2 && (
            <button
              onClick={() => previous()}
              className={"cust-slider-btn prev-btn "}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 24"
              >
                <path
                  fill="#fff"
                  d="M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z"
                />
              </svg>
            </button>
          )}
        {window && window.innerWidth < 768 && articles.length >= 1 && (
          <button
            onClick={() => previous()}
            className={"cust-slider-btn prev-btn "}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 24"
            >
              <path
                fill="#fff"
                d="M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z"
              />
            </svg>
          </button>
        )}

        {window && window.innerWidth >= 1024 && articles.length >= 3 && (
          <button onClick={() => next()} className={"cust-slider-btn next-btn"}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 24"
            >
              <path
                fill="#fff"
                d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
              />
            </svg>
          </button>
        )}
        {window &&
          window.innerWidth < 1024 &&
          window.innerWidth >= 768 &&
          articles.length >= 2 && (
            <button
              onClick={() => next()}
              className={"cust-slider-btn next-btn"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 24"
              >
                <path
                  fill="#fff"
                  d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
                />
              </svg>
            </button>
          )}
        {window && window.innerWidth < 768 && articles.length >= 1 && (
          <button onClick={() => next()} className={"cust-slider-btn next-btn"}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 24"
            >
              <path
                fill="#fff"
                d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"
              />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}

export default function TrendingArticle(props) {
  const dispatch = useDispatch();
  const router = useRouter();
  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const space = "info-guide";
  const [index, setIndex] = useState(0);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const likeAction = useSelector((state) => state.countsReducer.like);
  const bookmarkAction = useSelector((state) => state.countsReducer.bookmark);
  const trending = useSelector((state) => state.homeReducer.articles);
  useEffect(() => {
    if (defaultCoun.isoCode && defaultLang.value) {
      dispatch(getTrendingArticles(defaultCoun.isoCode, defaultLang.value));
    }
  }, [defaultLang, defaultCoun]);
  const like = async (value) => {
    if (loggedInUser) {
      let articleId = "";
      let action = "";
      if (value.parentId) {
        articleId = value.parentId;
      } else {
        articleId = value.id;
      }
      if (!value.isLiked) {
        action = "add";
      } else {
        action = "remove";
      }

      let likedIndex = trending.findIndex((a) => a.id === value.id);

      if (action === "add") {
        trending[likedIndex].isLiked = true;
        let count = trending[likedIndex].noOfLikes;
        trending[likedIndex].noOfLikes = count + 1;
      } else {
        trending[likedIndex].isLiked = false;
        let count = trending[likedIndex].noOfLikes;
        trending[likedIndex].noOfLikes = count - 1;
      }
      dispatch({ type: "SET_TRENDING_ARTICLES", data: [...trending] });

      await dispatch(addRemoveLike({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: "SET_SIGNIN_MODAL", data: true });
    }
  };
  const bookmark = async (value) => {
    if (loggedInUser) {
      let articleId = "";
      let action = "";
      if (value.parentId) {
        articleId = value.parentId;
      } else {
        articleId = value.id;
      }
      if (!value.isBookmarked) {
        action = "add";
      } else {
        action = "remove";
      }

      let likedIndex = trending.findIndex((a) => a.id === value.id);

      if (action === "add") {
        trending[likedIndex].isBookmarked = true;
      } else {
        trending[likedIndex].isBookmarked = false;
      }
      dispatch({ type: "SET_TRENDING_ARTICLES", data: [...trending] });

      await dispatch(
        addRemoveBookmark({ articleId: articleId, action: action })
      );
    } else {
      dispatch({ type: "SET_SIGNIN_MODAL", data: true });
    }
  };
  const share = (data) => {
    navigator
      .share({
        // text: this.props.currentUser.firstName +' invites you to join eFamo by clicking this link:\n',
        url: `${window.location.origin}/${space}/${
          data.slug.length ? data.slug : data.id
        }`,
      })
      .then(() => {})
      .catch((error) => {
        navigator.clipboard.writeText(
          `${window.location.origin}/${space}/${
            data.slug.length ? data.slug : data.id
          }`
        );
        toast.success(
          getTranslationForKeys(
            "link_os_message",
            props.translateKeys,
            defaultLang.value,
            "Link copied! Your OS does not support other app sharing."
          )
        );
      });
  };
  const handleLink = async (link) => {
    if (loggedInUser) {
      await dispatch({ type: "SET_SELECTED_ARTICLE", data: {} });
      router.push(link);
    }else{
      dispatch({
        type: "SET_SIGNIN_MODAL",
        data: true,
      })
    }
  };
  return (
    <>
      {trending && trending.length ? (
        <section className="trending-article common-pad ex-light-orange-bg unselectable">
          <div className="container-center">
            <h2 className="common-header">
              {getTranslationForKeys(
                "trending articles",
                props.translateKeys,
                defaultLang.value,
                "Trending Articles"
              )}
            </h2>
            <p className="desc-text">
              {getTranslationForKeys(
                "trending articles desc",
                props.translateKeys,
                defaultLang.value,
                `Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's`
              )}
            </p>
            <div className="app-slider">
              <Carousel
                additionalTransfrom={0}
                arrows={false}
                autoPlaySpeed={3000}
                centerMode={false}
                className=""
                containerClass="container-padding-bottom"
                customButtonGroup={
                  <SliderCustomButtonGroup index={index} articles={trending} />
                }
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
                partialVisibilityGutter="22"
              >
                {trending.map((t) => {
                  return (
                    <div className="slider-item" key={t.id}>
                      <div className="slider-wrapper pb-4">
                        <div className="card article-card">
                          <div
                            className="disp-img-box"
                            style={{
                              backgroundImage: `url(${t.thumbnailImage})`,
                            }}
                          ></div>
                          <div className="card-description">
                            <p className="date-text">
                              <img
                                src="/assets/images/icon-calender-blue.svg"
                                alt="Date"
                              />
                              <span>
                                {moment(t.publishDate).format("DD MMM YYYY")}
                              </span>
                            </p>
                            <h3
                              className="card-title"
                              onClick={() =>
                                handleLink(
                                  `/${space}/${t.slug.length ? t.slug : t.id}`
                                )
                              }
                              style={{cursor : 'pointer'}}
                            >
                              {/* <Link
                                href={
                                  loggedInUser
                                    ? `/${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`
                                    : ""
                                }
                                title={`${t.articleName}`}
                              > */}
                                {t.articleDisplayTitle}
                              {/* </Link> */}
                            </h3>
                            <p
                              class="card-desc"
                              onClick={() =>
                                handleLink(
                                  `/${space}/${t.slug.length ? t.slug : t.id}`
                                )
                              }
                            >
                              {" "}
                              {t.shortSummary
                                ? t.shortSummary.substring(0, 75)
                                : ""}
                              {t.shortSummary && t.shortSummary.length > 75
                                ? "..."
                                : ""}
                              {/* <Link
                                href={`/${space}/${
                                  t.slug.length ? t.slug : t.id
                                }`}
                                title={`${t.articleName}`}
                              > */}
                              <span className="card-link">
                                {getTranslationForKeys(
                                  "read more",
                                  props.translateKeys,
                                  defaultLang.value,
                                  `Read more`
                                )}
                              {/* </Link> */}
                              </span>
                            </p>
                            <div className="card-tags">
                              {t.keywords.map((k, index) => {
                                <a href="#" className="card-tag" key={index}>
                                  {k}
                                </a>;
                              })}
                            </div>
                          </div>
                          <div className="card-footer d-flex justify-content-between align-items-center">
                            <div className="left-box d-flex align-items-center">
                              <div className="inner-wrapper">
                                <button
                                  className={`app-btn-clear action-btn like-btn ${
                                    t.isLiked ? "active" : ""
                                  }`}
                                  onClick={() => like(t)}
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 21 19"
                                  >
                                    <path
                                      fill="#FFF"
                                      d="M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z"
                                    />
                                    <path
                                      fill="#E3261A"
                                      d="M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z"
                                    />
                                  </svg>
                                </button>
                                <span>{t.noOfLikes > 0 ? t.noOfLikes : 0}</span>
                              </div>
                              <div
                                className="inner-wrapper sharetooltip-wrapper"
                                // onClick={() => share(t)}
                              >
                                <button className="app-btn-clear action-btn">
                                  <img
                                    src="/assets/images/icon-share-orange.svg"
                                    alt="Share"
                                  />
                                </button>
                                <div className="share-tooltip">
                                  <div className="tooltip-inner-wrapper">
                                    <EmailShareButton
                                      url={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                    >
                                      <EmailIcon size={20} round />
                                    </EmailShareButton>
                                    <WhatsappShareButton
                                      url={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                    >
                                      <WhatsappIcon size={20} round />
                                    </WhatsappShareButton>
                                    <LinkedinShareButton
                                      url={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                    >
                                      <LinkedinIcon size={20} round />
                                    </LinkedinShareButton>
                                    <FacebookShareButton
                                      url={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                    >
                                      <FacebookIcon size={20} round />
                                    </FacebookShareButton>
                                    <TwitterShareButton
                                      url={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                    >
                                      <TwitterIcon size={20} round />
                                    </TwitterShareButton>
                                    <CopyToClipboard
                                      text={`${config.mainURL}${space}/${
                                        t.slug.length ? t.slug : t.id
                                      }`}
                                      onCopy={() => {
                                        toast.success(
                                          getTranslationForKeys(
                                            "link_os_message",
                                            props.translateKeys,
                                            defaultLang.value,
                                            "Link copied!"
                                          )
                                        );
                                      }}
                                    >
                                      <a className="copy-link-btn">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                        >
                                          <path fill="none" d="M0 0h24v24H0z" />
                                          <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
                                        </svg>
                                      </a>
                                    </CopyToClipboard>
                                  </div>
                                </div>
                                <span>
                                  {" "}
                                  {getTranslationForKeys(
                                    "share",
                                    props.translateKeys,
                                    defaultLang.value,
                                    "Share"
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="right-box">
                              <button
                                className={`app-btn-clear action-btn bookmark-btn ${
                                  t.isBookmarked ? "active" : ""
                                }`}
                                onClick={() => bookmark(t)}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 20 24"
                                >
                                  <g fill="#FFF">
                                    <path d="M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z" />
                                    <path d="M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z" />
                                  </g>
                                  <path
                                    fill="#0095DA"
                                    d="M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </Carousel>
            </div>
          </div>
        </section>
      ) : (
        <></>
      )}
    </>
  );
}
