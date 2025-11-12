import React, { useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import loaderAnim from "../assets/data/loader-anim";
import Link from "next/link";
import Lottie from "react-lottie";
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
import New2Player from "../components/New2Player";
import { useRouter } from "next/router";
import { toast, Slide } from "react-toastify";
import { CopyToClipboard } from "react-copy-to-clipboard";
import {
  addMediaCount,
  addRemoveLike,
  addRemoveBookmark,
} from "../redux/actions/counts/index";
import { getTranslationForKeys } from "../constants/util";
import config from "../constants/config";

export default function ArticlesAudioListCategoriesInnerList({
  sorting,
  loading,
  translateKeys,
}) {
  const [activeTabArticle, setActiveTabArticle] = useState("articleTab0");
  const router = useRouter();
  const { space } = router.query;

  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );

  const categoryId = useSelector((state) => state.categoriesReducer.categoryId);
  const articlesRes = useSelector((state) => state.categoriesReducer.articles);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [selected, setSelected] = useState({ id: 0 });
  const [hideThumbnail, setHideThumbnail] = useState(false);

  const dispatch = useDispatch();
  const changeSelected = (value) => {
    // if(loggedInUser){
      setSelected(value);
      setHideThumbnail(!hideThumbnail);
    // }else{
    //   dispatch({
    //     type: "SET_SIGNIN_MODAL",
    //     data: true,
    //   });
    // }
  };
  const handleLink = async (link) => {
    if (loggedInUser) {
      await dispatch({ type: "SET_SELECTED_ARTICLE", data: {} });
      router.push(link);
    } else {
      dispatch({
        type: "SET_SIGNIN_MODAL",
        data: true,
      });
    }
  };
  const share = (data) => {
    navigator
      .share({
        // text: this.props.currentUser.firstName +' invites you to join eFamo by clicking this link:\n',
        url: ` ${window.location.origin}/${space}/${
          data.slug.length ? data.slug : data.id
        }`,
      })
      .then(() => {})
      .catch((error) => {
        navigator.clipboard.writeText(
          ` ${window.location.origin}/${data.spaceCode}/${
            data.slug.length ? data.slug : data.id
          }`
        );
        toast.success(
          getTranslationForKeys(
            "link_os_message",
            translateKeys,
            defaultLang.value,
            "Link copied! Your OS does not support other app sharing."
          )
        );
      });
  };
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

      let likedIndex = articlesRes.all.articles.findIndex(
        (a) => a.id === value.id
      );

      if (action === "add") {
        articlesRes.all.articles[likedIndex].isLiked = true;
        let count = articlesRes.all.articles[likedIndex].noOfLikes;
        articlesRes.all.articles[likedIndex].noOfLikes = count + 1;
      } else {
        articlesRes.all.articles[likedIndex].isLiked = false;
        let count = articlesRes.all.articles[likedIndex].noOfLikes;
        articlesRes.all.articles[likedIndex].noOfLikes = count - 1;
      }
      dispatch({ type: "SET_ARTICLE_LIST", data: { ...articlesRes } });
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

      let likedIndex = articlesRes.all.articles.findIndex(
        (a) => a.id === value.id
      );

      if (action === "add") {
        articlesRes.all.articles[likedIndex].isBookmarked = true;
      } else {
        articlesRes.all.articles[likedIndex].isBookmarked = false;
      }
      dispatch({ type: "SET_ARTICLE_LIST", data: { ...articlesRes } });
      await dispatch(
        addRemoveBookmark({ articleId: articleId, action: action })
      );
    } else {
      dispatch({ type: "SET_SIGNIN_MODAL", data: true });
    }
  };
  const getMoreArticles = async () => {
    const { space } = router.query;
    if (
      articlesRes.all &&
      articlesRes.all.articles.length < articlesRes.all.count
    ) {
      setHasMore(true);
    } else {
      setHasMore(false);
    }

    if (hasMore && defaultLang.value) {
      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        space: space,
        categoryId: categoryId,
        allFlag: true,
        web: true,
        page: page,
        limit: 12,
        sort: sorting,
      };
      const result = await api(
        `content/v1/article/by-space-parent/${data.space}?country=${data.country}&language=${data.lang}&category=${data.categoryId}&all=${data.allFlag}&web=true&limit=${data.limit}&page=${data.page}&sort=${data.sort}`,
        {},
        "get"
      );

      if (result.status === 200) {
        let newArticles = articlesRes.all.articles;
        newArticles = [
          ...new Set([
            ...newArticles,
            ...result.data.data.all.articles.map((a) => a),
          ]),
        ];

        let allData = { count: articlesRes.all.count, articles: newArticles };
        dispatch({
          type: "SET_ARTICLE_LIST",
          data: { ...articlesRes, all: allData },
        });
      } else {
        toast.error(result.data.error, {
          transition: Slide,
          autoClose: 4000,
        });
      }
    }
  };
  const observer = useRef();
  const lastArticleRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage(page + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [hasMore, loading]
  );

  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const toggle = (tab) => {
    if (activeTabArticle !== tab) setActiveTabArticle(tab);
  };

  return (
    <>
      <div className="articles-listing unselectable position-relative">
        {loading || !articlesRes.all ? (
          <div className="section-app-loader">
            <Lottie
              options={loaderAnimOptions}
              height={200}
              width={200}
              isClickToPauseDisabled={true}
            />
          </div>
        ) : (
          <div className="row article-list-row">
            {articlesRes &&
            articlesRes.all &&
            articlesRes.all.articles &&
            articlesRes.all.articles.length ? (
              articlesRes.all.articles.map((a, index) => {
                if (articlesRes.all.articles.length === index + 1) {
                  return (
                    <div
                      className="col-xl-4 col-lg-6 article-list-col"
                      key={a.id}
                      ref={lastArticleRef}
                    >
                      <div
                        className={`card article-card listing-card ${
                          a.mediaType === "video" ? "video-card" : "audio-card"
                        }`}
                      >
                        <div className="disp-img-box">
                          <div
                            className="video-wrapper"
                            style={
                              a.mediaType === "audio"
                                ? {
                                    backgroundImage: `url(${a.thumbnailImage})`,
                                  }
                                : {}
                            }
                          >
                            {a.mediaType === "video" ||
                            a.mediaType === "audio" ? (
                              <New2Player
                                url={`${a.mediaURL}`}
                                height="100%"
                                className=""
                                playing={selected.id === a.id && loggedInUser ? true : false}
                                light={a.thumbnailImage ? a.thumbnailImage : ""}
                                onReady={() => {
                                  changeSelected(a);
                                }}
                                onPlay={() => {
                                  changeSelected(a);
                                }}
                                style={null}
                              />
                            ) : (
                              <></>
                            )}

                            {(a.mediaType !== "audio" ||
                              a.mediaType === "video") &&
                            selected.id !== a.id ? (
                              a.mediaDuration !== "" && (
                                <span className="video-time-lbl">
                                  {a.mediaDuration}
                                </span>
                              )
                            ) : (
                              <></>
                            )}
                          </div>
                        </div>
                        <div className="card-description">
                          <p className="date-text">
                            <img
                              src="/assets/images/icon-calender-blue.svg"
                              alt="Date"
                            />
                            <span>
                              {moment(a.publishDate).format("DD MMM YYYY")}
                            </span>
                          </p>
                          <h3
                            className="card-title"
                            onClick={() =>
                              handleLink(
                                `/${space}/${a.slug.length ? a.slug : a.id}`
                              )
                            }
                            style={{ cursor: "pointer" }}
                          >
                            {/* <Link
                              href={`/${space}/${
                                a.slug.length ? a.slug : a.id
                              }`}
                              title={`${a.articleName}`}
                            > */}
                            {a.articleDisplayTitle}
                            {/* </Link> */}
                          </h3>
                          <p
                            class="card-desc"
                            onClick={() =>
                              handleLink(
                                `/${space}/${a.slug.length ? a.slug : a.id}`
                              )
                            }
                          >
                            {" "}
                            {a.shortSummary
                              ? a.shortSummary.substring(0, 75)
                              : ""}
                            {a.shortSummary && a.shortSummary.length > 75
                              ? "..."
                              : ""}
                            {/* <Link
                              href={`/${space}/${
                                a.slug.length ? a.slug : a.id
                              }`}
                            > */}
                            <span className="card-link">
                              {getTranslationForKeys(
                                "read more",
                                translateKeys,
                                defaultLang.value,
                                "Read more"
                              )}
                              {/* </Link> */}
                            </span>
                          </p>
                          <div className="card-tags">
                            {a.keywords.map((k, index) => {
                              return (
                                <a href="#" className="card-tag" key={index}>
                                  {k}
                                </a>
                              );
                            })}
                          </div>
                        </div>
                        <div className="card-footer d-flex justify-content-between align-items-center">
                          <div className="left-box d-flex align-items-center">
                            <div className="inner-wrapper">
                              <button
                                className={`app-btn-clear action-btn like-btn ${
                                  a.isLiked ? "active" : ""
                                }`}
                                onClick={() => like(a)}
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
                              <span>{a.noOfLikes > 0 ? a.noOfLikes : 0}</span>
                            </div>
                            <div
                              className="inner-wrapper sharetooltip-wrapper"
                              // onClick={() => share(a)}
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
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <EmailIcon size={20} round />
                                  </EmailShareButton>
                                  <WhatsappShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <WhatsappIcon size={20} round />
                                  </WhatsappShareButton>
                                  <LinkedinShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <LinkedinIcon size={20} round />
                                  </LinkedinShareButton>
                                  <FacebookShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <FacebookIcon size={20} round />
                                  </FacebookShareButton>
                                  <TwitterShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <TwitterIcon size={20} round />
                                  </TwitterShareButton>
                                  <CopyToClipboard
                                    text={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                    onCopy={() => {
                                      toast.success(
                                        getTranslationForKeys(
                                          "link_os_message",
                                          translateKeys,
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
                                {getTranslationForKeys(
                                  "share",
                                  translateKeys,
                                  defaultLang.value,
                                  "Share"
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="right-box">
                            <button
                              className={`app-btn-clear action-btn bookmark-btn ${
                                a.isBookmarked ? "active" : ""
                              }`}
                              onClick={() => bookmark(a)}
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
                  );
                } else {
                  return (
                    <div
                      className="col-xl-4 col-lg-6 article-list-col"
                      key={a.id}
                    >
                      <div
                        className={`card article-card listing-card ${
                          a.mediaType === "video" ? "video-card" : "audio-card"
                        }`}
                      >
                        <div className="disp-img-box">
                          <div
                            className="video-wrapper"
                            // onClick={() => changeSelected(a)}
                            style={
                              a.mediaType === "audio"
                                ? {
                                    backgroundImage: `url(${a.thumbnailImage})`,
                                  }
                                : {}
                            }
                          >
                            {a.mediaType === "video" ||
                            a.mediaType === "audio" ? (
                              <New2Player
                                url={`${a.mediaURL}`}
                                height="100%"
                                className=""
                                playing={selected.id === a.id && loggedInUser}
                                light={a.thumbnailImage ? a.thumbnailImage : ""}
                                onReady={() => {
                                  changeSelected(a);
                                }}
                                onPlay={() => {
                                  changeSelected(a);
                                }}
                                style={null}
                              />
                            ) : (
                              <></>
                            )}

                            {(a.mediaType !== "audio" ||
                              a.mediaType === "video") &&
                            selected.id !== a.id ? (
                              a.mediaDuration !== "" && (
                                <span className="video-time-lbl">
                                  {a.mediaDuration}
                                </span>
                              )
                            ) : (
                              <></>
                            )}
                          </div>
                        </div>
                        <div className="card-description">
                          <p className="date-text">
                            <img
                              src="/assets/images/icon-calender-blue.svg"
                              alt="Date"
                            />
                            <span>
                              {moment(a.publishDate).format("DD MMM YYYY")}
                            </span>
                          </p>
                          <h3
                            className="card-title"
                            onClick={() =>
                              handleLink(
                                `/${space}/${a.slug.length ? a.slug : a.id}`
                              )
                            }
                            style={{ cursor: "pointer" }}
                          >
                            {/* <Link
                              href={`/${space}/${
                                a.slug.length ? a.slug : a.id
                              }`}
                              title={`${a.articleName}`}
                            > */}
                            {a.articleDisplayTitle}
                            {/* </Link> */}
                          </h3>
                          <p
                            class="card-desc"
                            onClick={() =>
                              handleLink(
                                `/${space}/${a.slug.length ? a.slug : a.id}`
                              )
                            }
                          >
                            {" "}
                            {a.shortSummary
                              ? a.shortSummary.substring(0, 75)
                              : ""}
                            {a.shortSummary && a.shortSummary.length > 75
                              ? "..."
                              : ""}
                            {/* <Link
                              href={`/${space}/${
                                a.slug.length ? a.slug : a.id
                              }`}
                            > */}
                            <span className="card-link">
                              {getTranslationForKeys(
                                "read more",
                                translateKeys,
                                defaultLang.value,
                                "Read more"
                              )}
                              {/* </Link> */}
                            </span>
                          </p>
                          <div className="card-tags">
                            {a.keywords.map((k, index) => {
                              return (
                                <a href="#" className="card-tag" key={index}>
                                  {k}
                                </a>
                              );
                            })}
                          </div>
                        </div>
                        <div className="card-footer d-flex justify-content-between align-items-center">
                          <div className="left-box d-flex align-items-center">
                            <div className="inner-wrapper">
                              <button
                                className={`app-btn-clear action-btn like-btn ${
                                  a.isLiked ? "active" : ""
                                }`}
                                onClick={() => like(a)}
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
                              <span>{a.noOfLikes > 0 ? a.noOfLikes : 0}</span>
                            </div>
                            <div
                              className="inner-wrapper sharetooltip-wrapper"
                              // onClick={() => share(a)}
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
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <EmailIcon size={20} round />
                                  </EmailShareButton>
                                  <WhatsappShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <WhatsappIcon size={20} round />
                                  </WhatsappShareButton>
                                  <LinkedinShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <LinkedinIcon size={20} round />
                                  </LinkedinShareButton>
                                  <FacebookShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <FacebookIcon size={20} round />
                                  </FacebookShareButton>
                                  <TwitterShareButton
                                    url={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                  >
                                    <TwitterIcon size={20} round />
                                  </TwitterShareButton>
                                  <CopyToClipboard
                                    text={`${config.mainURL}${space}/${
                                      a.slug.length ? a.slug : a.id
                                    }`}
                                    onCopy={() => {
                                      toast.success(
                                        getTranslationForKeys(
                                          "link_os_message",
                                          translateKeys,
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
                                {getTranslationForKeys(
                                  "share",
                                  translateKeys,
                                  defaultLang.value,
                                  "Share"
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="right-box">
                            <button
                              className={`app-btn-clear action-btn bookmark-btn ${
                                a.isBookmarked ? "active" : ""
                              }`}
                              onClick={() => bookmark(a)}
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
                  );
                }
              })
            ) : (
              <div className="list-nodata-text">
                <img src="/assets/images/nodata-img.svg" alt="No Data Image" />
                <h4>
                  {getTranslationForKeys(
                    "sorry",
                    translateKeys,
                    defaultLang.value,
                    "Sorry"
                  )}
                </h4>
                <p>
                  {space === "audios"
                    ? getTranslationForKeys(
                        "sorry message audios",
                        translateKeys,
                        defaultLang.value,
                        "No audios found for this category."
                      )
                    : getTranslationForKeys(
                        "sorry message videos",
                        translateKeys,
                        defaultLang.value,
                        "No videos found for this category."
                      )}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
