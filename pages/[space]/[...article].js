/** @format */
import React, { useState, useEffect } from "react";
import MainHeader from "../../components/MainHeader";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import moment from "moment";
import MainFooter from "../../components/MainFooter";
import Capsual from "../../components/CapsualComponent";
import TrendingView from "../../components/TrendingComponent";
import AttachmentView from "../../components/AttachmentComponent";
import Head from "next/head";
import configs from "../../constants/config";
const mainUrl = configs.mainURL;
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
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import {
  getArticleBySlug,
  getServerArticleBySlug,
} from "../../redux/actions/category";
import parse from "html-react-parser";
import Tags from "../../constants/tags";
import loaderAnim from "../../assets/data/loader-anim";
import Lottie from "react-lottie";
import { getCountryById } from "../../redux/actions/country/index";
import { getSpaces } from "../../redux/actions/spaces/index";
import Link from "next/link";
import { getTrendingArticles } from "../../redux/actions/home/index";
import { toast, Slide } from "react-toastify";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { getCurrentSpace } from "../../redux/actions/spaces";
import {
  addMediaCount,
  addRemoveLike,
  addRemoveBookmark,
} from "../../redux/actions/counts/index";
import { getTranslations } from "../../redux/actions/translations/index";
import New2Player from "../../components/New2Player";
import { getTranslationForKeys } from "../../constants/util";
import config from "../../constants/config";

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

export default function article({ translateKeys, seoArticle }) {
  const [selected, setSelected] = useState({ id: 0 });
  const [seoArticleLocal, setSeoArticleLocal] = useState(null);
  useEffect(() => {
    setSeoArticleLocal(seoArticle);
  }, [seoArticle]);
  const changeSelected = (value) => {
    if (value.id !== selectedArticle.id) {
      setPlay(false);
    } else {
      setPlay(true);
    }
    setSelected(value);
  };
  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const [showCommentView, setShowCommentView] = useState(true);
  const [loading, setLoading] = useState(true);
  const [play, setPlay] = useState(false);
  const router = useRouter();

  const dispatch = useDispatch();
  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const countries = useSelector((state) => state.countryReducer.countryList);
  const languages = useSelector((state) => state.countryReducer.allLanguages);
  const l1List = useSelector((store) => store.categoriesReducer.l1List);
  const l2List = useSelector((store) => store.categoriesReducer.l2List);
  const [apiCalled, setApiCalled] = useState(true);
  const [currentArticle, setCurrentArticle] = useState("");
  const [trending, setTrending] = useState([]);
  const [lang, setLang] = useState(null);
  const [coun, setCoun] = useState(null);
  const selectedArticle = useSelector(
    (state) => state.categoriesReducer.selectedArticle
  );

  const { article } = router.query;
  const { space } = router.query;
  const articles = useSelector((state) => state.homeReducer.articles);
  const videos = useSelector((state) => state.homeReducer.videos);
  const audios = useSelector((state) => state.homeReducer.audios);
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const defaultCategory = useSelector(
    (state) => state.categoriesReducer.defaultCategory
  );
  const categoryId = useSelector((state) => state.categoriesReducer.categoryId);

  const handleLink = async (link) => {
    await dispatch({ type: "SET_SELECTED_ARTICLE", data: {} });

    router.replace(link);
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
          `${window.location.origin}/${data.spaceCode}/${
            data.slug.length ? data.slug : data.id
          }`
        );
        toast.success(
          getTranslationForKeys(
            "link_os_message",
            translateKeys,
            defaultLang.value,
            "Link copied!"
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

      if (action === "add") {
        selectedArticle.isLiked = true;
        let count = selectedArticle.noOfLikes;
        selectedArticle.noOfLikes = count + 1;
      } else {
        selectedArticle.isLiked = false;
        let count = selectedArticle.noOfLikes;
        selectedArticle.noOfLikes = count - 1;
      }
      dispatch({ type: "SET_SELECTED_ARTICLE", data: { ...selectedArticle } });
      dispatch(addRemoveLike({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: "SET_SIGNIN_MODAL", data: true });
    }
  };
  const likeTrending = async (value) => {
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

      if (space === "info-guide") {
        let likedIndex = articles.findIndex((a) => a.id === value.id);
        if (action === "add") {
          articles[likedIndex].isLiked = true;
          let count = articles[likedIndex].noOfLikes;
          articles[likedIndex].noOfLikes = count + 1;
        } else {
          articles[likedIndex].isLiked = false;
          let count = articles[likedIndex].noOfLikes;
          articles[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === "info-guide") {
          dispatch({ type: "SET_TRENDING_ARTICLES", data: [...articles] });
        }
      }
      if (space === "videos") {
        let likedIndex = videos.findIndex((a) => a.id === value.id);
        if (action === "add") {
          videos[likedIndex].isLiked = true;
          let count = videos[likedIndex].noOfLikes;
          videos[likedIndex].noOfLikes = count + 1;
        } else {
          videos[likedIndex].isLiked = false;
          let count = videos[likedIndex].noOfLikes;
          videos[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === "videos") {
          dispatch({ type: "SET_TRENDING_VIDEOS", data: [...videos] });
        }
      }
      if (space === "audios") {
        let likedIndex = audios.findIndex((a) => a.id === value.id);
        if (action === "add") {
          audios[likedIndex].isLiked = true;
          let count = audios[likedIndex].noOfLikes;
          audios[likedIndex].noOfLikes = count + 1;
        } else {
          audios[likedIndex].isLiked = false;
          let count = audios[likedIndex].noOfLikes;
          audios[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === "audios") {
          dispatch({ type: "SET_TRENDING_AUDIOS", data: [...audios] });
        }
      }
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

      if (action === "add") {
        selectedArticle.isBookmarked = true;
      } else {
        selectedArticle.isBookmarked = false;
      }
      dispatch({ type: "SET_SELECTED_ARTICLE", data: { ...selectedArticle } });
      dispatch(addRemoveBookmark({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: "SET_SIGNIN_MODAL", data: true });
    }
  };
  const getCategory = async (data) => {
    dispatch({ type: "SET_CATEGORY_ID", data: data.id });
    dispatch({ type: "SET_DEFAULT_CATEGORY", data: data });

    dispatch({ type: "SET_L1_LIST", data: data.child });
    dispatch({ type: "SET_L1", data: { all: true } });
    let filteredL2 = [];
    data.child.map((c) => {
      if (c.child.length) {
        for (let i = 0; i < c.child.length; i++) {
          filteredL2.push(c.child[i]);
        }
      }
    });
    dispatch({ type: "SET_L2_LIST", data: filteredL2 });
    dispatch({ type: "SET_L2", data: { all: true } });
  };
  useEffect(() => {
    let { space } = router.query;
    if (space === "info-guide") {
      setTrending(articles);
    }
    if (space === "videos") {
      setTrending(videos);
    }
    if (space === "audios") {
      setTrending(audios);
    }
  }, [articles, audios, videos]);
  useEffect(async () => {
    // document.addEventListener('contextmenu', (e) => {
    //   e.preventDefault();
    // });
    let { space } = router.query;

    let country = JSON.parse(localStorage.getItem("countryData"));
    let language = JSON.parse(localStorage.getItem("languageData"));
    if (country && language && country.isoCode && language.value) {
      dispatch(getTrendingArticles(country.isoCode, language.value));
      if (space === "info-guide") {
        setTrending(articles);
      }
      if (space === "videos") {
        setTrending(videos);
      }
      if (space === "audios") {
        setTrending(audios);
      }
    }
    let response = {};

    if (
      article &&
      !apiCalled &&
      currentArticle !== article[article.length - 1]
    ) {
      response = await dispatch(
        getArticleBySlug({
          slug: article[article.length - 1],
        })
      );
      if (response && response.status === 200) {
        setCurrentArticle(article[article.length - 1]);
        router.replace(`/${space}/${response.data.slug}`);

        for (let c of countries) {
          if (c.isoCode === response.data.countryCode) {
            localStorage.setItem("countryData", JSON.stringify(c));
            dispatch({ type: "SET_CATEGORY_INDEX", data: 0 });
            dispatch(getCountryById(c.id, "initial"));
            dispatch(getSpaces(c.isoCode));

            for (let i = 0; i < languages.length; i++) {
              if (languages[i].value === response.data.langCode) {
                localStorage.setItem(
                  "languageData",
                  JSON.stringify(languages[i])
                );
                dispatch({
                  type: "SET_DEFAULT_LANGUAGE",
                  data: languages[i],
                });
              }
            }
          }
        }
      }
      if (response && response.status === 400 && response.error) {
        router.replace(`/${space}`);
      }
    }
    if (defaultLang.value) {
      if (
        !apiCalled &&
        selectedArticle.articleDisplayTitle &&
        language &&
        country &&
        (language.value !== selectedArticle.langCode ||
          country.isoCode !== selectedArticle.countryCode)
      ) {
        setCurrentArticle(article[article.length - 1]);
        response = await dispatch(
          getArticleBySlug({
            country: defaultCoun.isoCode,
            lang: language.value,
            slug: article[article.length - 1],
            parentId: selectedArticle.parentId
              ? selectedArticle.parentId
              : selectedArticle.id,
          })
        );

        if (response && response.status === 200) {
          setLang(response.data.langCode);
          setCoun(response.data.countryCode);
          setSeoArticleLocal(response.data);

          router.push(`/${space}/${response.data.slug}`);
        }
        if (response && response.status === 400 && response.error) {
          router.replace(`/${space}`);
        }
      }
    }
  }, [article, defaultLang, defaultCoun]);
  useEffect(() => {
    let { space } = router.query;

    async function getSpace() {
      if (!defaultSpace.category) {
        dispatch(
          getCurrentSpace(space, defaultCoun.isoCode, defaultLang.value)
        );
      } else {
        if (selectedArticle && selectedArticle.categoryList) {
          defaultSpace.category.map((c, index) => {
            if (
              selectedArticle &&
              selectedArticle.categoryList[1] &&
              c.name === selectedArticle.categoryList[1]
            ) {
              getCategory(c);
            }
            if (
              selectedArticle &&
              selectedArticle.categoryList[2] &&
              l1List.length
            ) {
              l1List.map(async (c) => {
                if (selectedArticle.categoryList[2] === c.name) {
                  dispatch({ type: "SET_L1", data: c });
                  dispatch({ type: "SET_CATEGORY_ID", data: c.id });
                  await dispatch({ type: "SET_L2", data: { all: true } });
                }
              });
            }
            if (
              selectedArticle &&
              selectedArticle.categoryList[3] &&
              l2List.length
            ) {
              l2List.map((c) => {
                if (selectedArticle.categoryList[3] === c.name) {
                  dispatch({ type: "SET_L2", data: c });
                  dispatch({ type: "SET_CATEGORY_ID", data: c.id });
                }
              });
            }
          });
        }
      }
    }
    getSpace();
  }, [defaultSpace, article, defaultCategory]);
  useEffect(async () => {
    let { space } = router.query;

    async function detail() {
      if (article && countries.length && languages.length && apiCalled) {
        setApiCalled(false);
        setLoading(true);
        setCurrentArticle(article[article.length - 1]);

        const response = await dispatch(
          getArticleBySlug({
            slug: article[article.length - 1],
          })
        );

        if (response && response.status === 200) {
          router.replace(`/${space}/${response.data.slug}`);

          for (let c of countries) {
            if (c.isoCode === response.data.countryCode) {
              localStorage.setItem("countryData", JSON.stringify(c));
              dispatch({ type: "SET_CATEGORY_INDEX", data: 0 });
              dispatch(getCountryById(c.id, "initial"));
              dispatch(getSpaces(c.isoCode));

              for (let i = 0; i < languages.length; i++) {
                if (languages[i].langCode === response.data.langCode) {
                  localStorage.setItem(
                    "languageData",
                    JSON.stringify(languages[i])
                  );
                  dispatch({
                    type: "SET_DEFAULT_LANGUAGE",
                    data: languages[i],
                  });
                }
              }
            }
          }
        }
        setLoading(false);

        if (response && response.status === 400 && response.error) {
          router.replace(`/${space}`);
        }
        dispatch({ type: "SET_INITIAL", data: false });
      }
    }
    await detail();
  }, [languages, countries]);

  const changeRoute = async (index, value) => {
    let { space } = router.query;

    if (index === 0) {
      if (defaultSpace && defaultSpace.category) {
        defaultSpace.category.map(async (c, index) => {
          if (index === 0) {
            await getCategory(c);
            router.replace(`/${space}`);
          }
        });
      }
    }
    if (index === 1) {
      if (defaultCategory) {
        await dispatch({ type: "SET_CATEGORY_ID", data: defaultCategory.id });
        await dispatch({ type: "SET_L1", data: { all: true } });

        await dispatch({ type: "SET_L2", data: { all: true } });
        router.replace(`/${space}`);
      }
    }
    if (index === 2) {
      if (l1List) {
        l1List.map(async (c) => {
          if (value === c.name) {
            dispatch({ type: "SET_CATEGORY_ID", data: c.id });
            await dispatch({ type: "SET_L1", data: c });
            await dispatch({ type: "SET_L2", data: { all: true } });
            router.replace(`/${space}`);
          }
        });
      }
    }
    if (index === 3) {
      if (l2List) {
        l2List.map((c) => {
          if (value === c.name) {
            dispatch({ type: "SET_L2", data: c });
            dispatch({ type: "SET_CATEGORY_ID", data: c.id });
            router.replace(`/${space}`);
          }
        });
      }
    }
  };
  const handlePodcast = (value) => {
    if (value.mediaSource === "podcastlink") {
      window.open(value.mediaURL, "_blank");
    }
  };

  return (
    <>
      <Head>
        <title>
          {seoArticleLocal
            ? seoArticleLocal.articleDisplayTitle
            : seoArticle
            ? seoArticle.articleDisplayTitle
            : ""}{" "}
          - New2 App
        </title>
        <meta
          name="description"
          content={
            seoArticleLocal
              ? seoArticleLocal.description
                ? seoArticleLocal.description.substring(0, 150)
                : ""
              : seoArticle.description
              ? seoArticle.description.substring(0, 150)
              : ""
          }
          key="metadescription"
        />
        <meta property="og:type" content="website" />
        <meta
          name="og:title"
          property="og:title"
          content={`${
            seoArticleLocal
              ? seoArticleLocal.articleDisplayTitle
              : seoArticle
              ? seoArticle.articleDisplayTitle
              : ""
          } - New2 App`}
          key="ogtitle"
        />
        <meta
          name="og:description"
          property="og:description"
          content={
            seoArticleLocal
              ? seoArticleLocal.description
                ? seoArticleLocal.description.substring(0, 150)
                : ""
              : seoArticle.description
              ? seoArticle.description.substring(0, 150)
              : ""
          }
          key="ogdescription"
        />
        <meta property="og:site_name" content="New2 App" key="ogsitename" />
        <meta
          property="og:image"
          content={
            seoArticleLocal
              ? seoArticleLocal.thumbnailImage
              : seoArticle
              ? seoArticle.thumbnailImage
              : ""
          }
          key="ogimage"
        />
        <meta
          property="og:url"
          content={
            mainUrl +
            (seoArticleLocal
              ? seoArticleLocal.spaceCode
              : seoArticle
              ? seoArticle.spaceCode
              : "") +
            "/" +
            (seoArticleLocal
              ? seoArticleLocal.slug
              : seoArticle
              ? seoArticle.slug
              : "")
          }
          key="ogurl"
        />
      </Head>
      <div className="main-wrapper artical-details">
        <MainHeader translateKeys={translateKeys} />
        {loading || !selectedArticle.articleDisplayTitle ? (
          <div className="section-app-loader">
            <Lottie
              options={loaderAnimOptions}
              height={200}
              width={200}
              isClickToPauseDisabled={true}
            />
          </div>
        ) : (
          <div className="content-body unselectable">
            <div className="">
              <ul className="breadcum-list">
                {selectedArticle && selectedArticle.categoryList ? (
                  selectedArticle.categoryList.map((a, index) => {
                    if (space === "info-guide") {
                      return (
                        <li
                          className="breadcum"
                          key={index}
                          onClick={() => changeRoute(index, a)}
                        >
                          <span className="tx-cl1 mb-0">{a}</span>
                        </li>
                      );
                    } else {
                      if (selectedArticle.categoryList.length <= 3) {
                        return (
                          <li
                            className="breadcum"
                            key={index}
                            onClick={() => changeRoute(index, a)}
                          >
                            <span className="tx-cl1 mb-0">{a}</span>
                          </li>
                        );
                      } else {
                        if (index !== selectedArticle.categoryList.length - 1) {
                          return (
                            <li
                              className="breadcum"
                              key={index}
                              onClick={() => changeRoute(index, a)}
                            >
                              <span className="tx-cl1 mb-0">{a}</span>
                            </li>
                          );
                        }
                      }
                    }
                    // }
                  })
                ) : (
                  <li className="breadcum active">
                    <span className=" mb-0">Article</span>
                  </li>
                )}
              </ul>
            </div>
            {selectedArticle && selectedArticle.articleDisplayTitle ? (
              <>
                <div className="mat-title common-structure ">
                  <div className="left-portion">
                    <h1 className="mattitle-header">
                      {selectedArticle.articleDisplayTitle}
                    </h1>
                  </div>
                  <div className="right-portion">
                    <div className="artical-list-action">
                      <div className="inner-wrapper">
                        <button
                          className={`app-btn-clear action-btn like-btn ${
                            selectedArticle.isLiked ? "active" : ""
                          }`}
                          onClick={() => like(selectedArticle)}
                        >
                          {/* <img src='/assets/images/heart.svg' alt='Like' /> */}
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
                        <span>
                          {selectedArticle.noOfLikes > 0
                            ? selectedArticle.noOfLikes
                            : 0}
                        </span>
                      </div>
                      <div
                        className="inner-wrapper sharetooltip-wrapper"
                        // onClick={() => share(selectedArticle)}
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
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <EmailIcon size={20} round />
                            </EmailShareButton>
                            <WhatsappShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <WhatsappIcon size={20} round />
                            </WhatsappShareButton>
                            <LinkedinShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <LinkedinIcon size={20} round />
                            </LinkedinShareButton>
                            <FacebookShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <FacebookIcon size={20} round />
                            </FacebookShareButton>
                            <TwitterShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <TwitterIcon size={20} round />
                            </TwitterShareButton>
                            <CopyToClipboard
                              text={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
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
                          {" "}
                          {getTranslationForKeys(
                            "share",
                            translateKeys,
                            defaultLang.value,
                            "Share"
                          )}
                        </span>
                      </div>

                      <div className="inner-wrapper">
                        {selectedArticle.isBookmarked ? (
                          <button
                            className="app-btn-clear action-btn bookmark-btn active"
                            onClick={() => bookmark(selectedArticle)}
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
                        ) : (
                          <button
                            className="app-btn-clear action-btn bookmark-btn"
                            onClick={() => bookmark(selectedArticle)}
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
                        )}
                        <span>
                          {getTranslationForKeys(
                            "bookmark",
                            translateKeys,
                            defaultLang.value,
                            "Bookmark"
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="date-pic">
                  <div class="inner-wrapper">
                    <p class="date-text mb-0">
                      <img
                        src="/assets/images/icon-calender-blue.svg"
                        alt="Date"
                      />
                      <span>
                        {moment(selectedArticle.publishDate).format(
                          "DD MMM YYYY"
                        )}
                      </span>
                    </p>
                  </div>
                  <div className="d-xl-none d-inline-flex">
                    <div className="artical-list-action">
                      <div className="inner-wrapper">
                        <button
                          className={`app-btn-clear action-btn like-btn ${
                            selectedArticle.isLiked ? "active" : ""
                          }`}
                          onClick={() => like(selectedArticle)}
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
                        <span>
                          {selectedArticle.noOfLikes > 0
                            ? selectedArticle.noOfLikes
                            : 0}
                        </span>
                      </div>
                      <div
                        className="inner-wrapper sharetooltip-wrapper"
                        // onClick={() => share(selectedArticle)}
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
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <EmailIcon size={20} round />
                            </EmailShareButton>
                            <WhatsappShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <WhatsappIcon size={20} round />
                            </WhatsappShareButton>
                            <LinkedinShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <LinkedinIcon size={20} round />
                            </LinkedinShareButton>
                            <FacebookShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <FacebookIcon size={20} round />
                            </FacebookShareButton>
                            <TwitterShareButton
                              url={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
                              }`}
                            >
                              <TwitterIcon size={20} round />
                            </TwitterShareButton>
                            <CopyToClipboard
                              text={`${config.mainURL}${space}/${
                                selectedArticle.slug.length
                                  ? selectedArticle.slug
                                  : selectedArticle.id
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
                          {" "}
                          {getTranslationForKeys(
                            "share",
                            translateKeys,
                            defaultLang.value,
                            "Share"
                          )}
                        </span>
                      </div>

                      <div className="inner-wrapper">
                        <button
                          className={`app-btn-clear action-btn bookmark-btn ${
                            selectedArticle.isBookmarked ? "active" : ""
                          }`}
                          onClick={() => bookmark(selectedArticle)}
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
                        <span>
                          {getTranslationForKeys(
                            "bookmark",
                            translateKeys,
                            defaultLang.value,
                            "Bookmark"
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {selectedArticle.mediaType === "" ? (
                  <div
                    className="banner-image-wrapper main-banner-image"
                    style={{
                      backgroundImage: `url(${
                        selectedArticle.bannerImage
                          ? selectedArticle.bannerImage
                          : selectedArticle.thumbnailImage
                      })`,
                    }}
                    onClick={() => handlePodcast(selectedArticle)}
                  ></div>
                ) : (
                  <div
                    onClick={() => {
                      setPlay(!play);
                    }}
                    className={`banner-image-wrapper main-banner-image ${
                      selectedArticle.mediaType === "video"
                        ? "video-main-banner"
                        : "audio-main-banner"
                    }`}
                  >
                    <New2Player
                      url={`${selectedArticle.mediaURL}`}
                      height="350px"
                      className="audio-detail-player"
                      playing={selected.id === selectedArticle.id && play}
                      style={
                        selectedArticle.mediaType === "audio"
                          ? {
                              backgroundImage: `url(${
                                selectedArticle.bannerImage
                                  ? selectedArticle.bannerImage
                                  : selectedArticle.thumbnailImage
                              })`,
                              backgroundRepeat: "no-repeat",
                              backgroundSize: "cover",
                            }
                          : {}
                      }
                      light={
                        selectedArticle.mediaType === "video" ||
                        selectedArticle.mediaType === "audio"
                          ? selectedArticle.bannerImage
                            ? selectedArticle.bannerImage
                            : selectedArticle.thumbnailImage
                          : false
                      }
                      onReady={() => changeSelected(selectedArticle)}
                      onPlay={() => changeSelected(selectedArticle)}
                    />
                    {!play ? (
                      <span className="video-time-lbl">
                        {selectedArticle.mediaDuration}
                      </span>
                    ) : (
                      <></>
                    )}
                  </div>
                )}
                <div className="main-content-block common-structure align-items-start my-5">
                  <div className="left-portion">
                    <p className="text-ct">
                      {selectedArticle.content
                        ? selectedArticle.content.blocks.map((t) => {
                            return (
                              <Tags
                                tag={t}
                                key={t.id}
                                selectedArt={selected}
                                changeSelected={changeSelected}
                                play={play}
                              />
                            );
                          })
                        : parse(selectedArticle.description)}
                    </p>

                    <Capsual keywords={selectedArticle.keywords} />
                    <div className="hr"></div>
                    <AttachmentView
                      attachments={selectedArticle.articleAttechments}
                      translateKeys={translateKeys}
                    />
                    {/* trending ipad and mobile view start  */}

                    {trending && trending.length ? (
                      space === "info-guide" ? (
                        <div className="trending-block-wrapper  d-xl-none ">
                          <div className="trending-artical-title-block">
                            <h3 className="trending-title">
                              {getTranslationForKeys(
                                "trending articles",
                                translateKeys,
                                defaultLang.value,
                                "Trending Articles"
                              )}
                            </h3>
                          </div>

                          <div className="app-slider">
                            <Carousel
                              additionalTransfrom={0}
                              arrows={false}
                              autoPlaySpeed={3000}
                              centerMode={false}
                              className=""
                              containerClass="container-padding-bottom"
                              // customButtonGroup={<SliderCustomButtonGroup />}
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
                              {articles.map((t, index) => {
                                if (t.id !== selectedArticle.id) {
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
                                            <Link
                                              href={`/${space}/${
                                                t.slug.length ? t.slug : t.id
                                              }`}
                                              title={`${t.articleName}`}
                                            >
                                              <h3
                                                className="card-title"
                                                onClick={() =>
                                                  handleLink(
                                                    `/${space}/${
                                                      t.slug.length
                                                        ? t.slug
                                                        : t.id
                                                    }`
                                                  )
                                                }
                                              >
                                                {t.articleDisplayTitle}
                                              </h3>
                                            </Link>
                                          </div>
                                          <div className="card-footer d-flex justify-content-between align-items-center">
                                            <div className="left-box d-flex align-items-center">
                                              <div className="inner-wrapper">
                                                <p className="date-text mb-0">
                                                  <img
                                                    src="/assets/images/icon-calender-blue.svg"
                                                    alt="Date"
                                                  />
                                                  <span>
                                                    {moment(
                                                      t.publishDate
                                                    ).format("DD MMM YYYY")}
                                                  </span>
                                                </p>
                                              </div>
                                              <div className="inner-wrapper">
                                                <button
                                                  className={`app-btn-clear action-btn like-btn ${
                                                    t.isLiked ? "active" : ""
                                                  }`}
                                                  onClick={() =>
                                                    likeTrending(t)
                                                  }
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
                                                <span>
                                                  {t.noOfLikes > 0
                                                    ? t.noOfLikes
                                                    : 0}
                                                </span>
                                              </div>

                                              <div
                                                className="inner-wrapper sharetooltip-wrapper"
                                                // onClick={() => share(selectedArticle)}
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
                                                      url={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`}
                                                    >
                                                      <EmailIcon
                                                        size={20}
                                                        round
                                                      />
                                                    </EmailShareButton>
                                                    <WhatsappShareButton
                                                      url={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`}
                                                    >
                                                      <WhatsappIcon
                                                        size={20}
                                                        round
                                                      />
                                                    </WhatsappShareButton>
                                                    <LinkedinShareButton
                                                      url={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`}
                                                    >
                                                      <LinkedinIcon
                                                        size={20}
                                                        round
                                                      />
                                                    </LinkedinShareButton>
                                                    <FacebookShareButton
                                                      url={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`}
                                                    >
                                                      <FacebookIcon
                                                        size={20}
                                                        round
                                                      />
                                                    </FacebookShareButton>
                                                    <TwitterShareButton
                                                      url={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`}
                                                    >
                                                      <TwitterIcon
                                                        size={20}
                                                        round
                                                      />
                                                    </TwitterShareButton>
                                                    <CopyToClipboard
                                                      text={`${
                                                        config.mainURL
                                                      }${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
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
                                                          <path
                                                            fill="none"
                                                            d="M0 0h24v24H0z"
                                                          />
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
                                                    translateKeys,
                                                    defaultLang.value,
                                                    "Share"
                                                  )}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                }
                              })}
                            </Carousel>
                          </div>
                        </div>
                      ) : space === "audios" ? (
                        <div className="trending-block-wrapper  d-xl-none ">
                          <div className="trending-block-wrapper videotrending">
                            <div className="trending-artical-title-block">
                              <h3 className="trending-title">
                                {getTranslationForKeys(
                                  "trending audios",
                                  translateKeys,
                                  defaultLang.value,
                                  "Trending Audios"
                                )}
                              </h3>
                            </div>

                            <div className="app-slider">
                              <Carousel
                                additionalTransfrom={0}
                                arrows={false}
                                autoPlaySpeed={3000}
                                centerMode={false}
                                className=""
                                containerClass="container-padding-bottom"
                                // customButtonGroup={<SliderCustomButtonGroup />}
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
                                {articles.map((t, index) => {
                                  if (t.id !== selectedArticle.id) {
                                    return (
                                      <div className="slider-item" key={t.id}>
                                        <div className="slider-wrapper pb-4">
                                          <div className="card article-card audio-card">
                                            <div className="disp-img-box">
                                              <div
                                                className="video-wrapper"
                                                style={
                                                  t.mediaType === "audio"
                                                    ? {
                                                        backgroundImage: `url(${t.thumbnailImage})`,
                                                      }
                                                    : {}
                                                }
                                                onClick={() => setPlay(false)}
                                              >
                                                <New2Player
                                                  url={`${t.mediaURL}`}
                                                  height="100%"
                                                  className="audio-detail-player"
                                                  playing={
                                                    selected.id === t.id &&
                                                    !play
                                                  }
                                                  style={
                                                    t.mediaType === "audio"
                                                      ? {
                                                          backgroundImage: `url(${
                                                            t.bannerImage
                                                              ? t.bannerImage
                                                              : t.thumbnailImage
                                                          })`,
                                                          backgroundRepeat:
                                                            "no-repeat",
                                                          backgroundSize:
                                                            "cover",
                                                        }
                                                      : {}
                                                  }
                                                  light={
                                                    t.mediaType === "video" ||
                                                    t.mediaType === "audio"
                                                      ? t.bannerImage
                                                        ? t.bannerImage
                                                        : t.thumbnailImage
                                                      : false
                                                  }
                                                  onReady={() =>
                                                    changeSelected(t)
                                                  }
                                                  onPlay={() =>
                                                    changeSelected(t)
                                                  }
                                                />
                                                {selected.id != t.id ? (
                                                  <span className="video-time-lbl">
                                                    {t.mediaDuration}
                                                  </span>
                                                ) : (
                                                  <></>
                                                )}
                                              </div>
                                            </div>
                                            <div className="card-description">
                                              <Link
                                                href={`/${space}/${
                                                  t.slug.length ? t.slug : t.id
                                                }`}
                                                title={`${t.articleName}`}
                                              >
                                                <h3
                                                  className="card-title"
                                                  onClick={() =>
                                                    handleLink(
                                                      `/${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`
                                                    )
                                                  }
                                                >
                                                  {t.articleDisplayTitle}
                                                </h3>
                                              </Link>
                                            </div>
                                            <div className="card-footer d-flex justify-content-between align-items-center">
                                              <div className="left-box d-flex align-items-center">
                                                <div className="inner-wrapper">
                                                  <p className="date-text mb-0">
                                                    <img
                                                      src="/assets/images/icon-calender-blue.svg"
                                                      alt="Date"
                                                    />
                                                    <span>
                                                      {moment(
                                                        t.publishDate
                                                      ).format("DD MMM YYYY")}
                                                    </span>
                                                  </p>
                                                </div>
                                                <div className="inner-wrapper">
                                                  <button
                                                    className={`app-btn-clear action-btn like-btn ${
                                                      t.isLiked ? "active" : ""
                                                    }`}
                                                    onClick={() =>
                                                      likeTrending(t)
                                                    }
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
                                                  <span>
                                                    {t.noOfLikes > 0
                                                      ? t.noOfLikes
                                                      : 0}
                                                  </span>
                                                </div>
                                                <div
                                                  className="inner-wrapper sharetooltip-wrapper"
                                                  // onClick={() => share(selectedArticle)}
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
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <EmailIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </EmailShareButton>
                                                      <WhatsappShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <WhatsappIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </WhatsappShareButton>
                                                      <LinkedinShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <LinkedinIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </LinkedinShareButton>
                                                      <FacebookShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <FacebookIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </FacebookShareButton>
                                                      <TwitterShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <TwitterIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </TwitterShareButton>
                                                      <CopyToClipboard
                                                        text={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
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
                                                            <path
                                                              fill="none"
                                                              d="M0 0h24v24H0z"
                                                            />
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
                                                      translateKeys,
                                                      defaultLang.value,
                                                      "Share"
                                                    )}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  }
                                })}
                              </Carousel>
                            </div>
                          </div>
                        </div>
                      ) : space === "videos" ? (
                        <div className="trending-block-wrapper  d-xl-none ">
                          <div className="trending-block-wrapper videotrending">
                            <div className="trending-artical-title-block">
                              <h3 className="trending-title">
                                {getTranslationForKeys(
                                  "trending videos",
                                  translateKeys,
                                  defaultLang.value,
                                  "Trending Videos"
                                )}
                              </h3>
                            </div>

                            <div className="app-slider">
                              <Carousel
                                additionalTransfrom={0}
                                arrows={false}
                                autoPlaySpeed={3000}
                                centerMode={false}
                                className=""
                                containerClass="container-padding-bottom"
                                // customButtonGroup={<SliderCustomButtonGroup />}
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
                                {videos.map((t, index) => {
                                  if (t.id !== selectedArticle.id) {
                                    return (
                                      <div className="slider-item" key={t.id}>
                                        <div className="slider-wrapper pb-4">
                                          <div className="card article-card video-card">
                                            <div className="disp-img-box">
                                              <div
                                                className="video-wrapper"
                                                style={
                                                  t.mediaType === "audio"
                                                    ? {
                                                        backgroundImage: `url(${t.thumbnailImage})`,
                                                      }
                                                    : {}
                                                }
                                                onClick={() => setPlay(false)}
                                              >
                                                <New2Player
                                                  url={`${t.mediaURL}`}
                                                  height="100%"
                                                  className="audio-detail-player"
                                                  playing={
                                                    selected.id === t.id &&
                                                    !play
                                                  }
                                                  style={
                                                    t.mediaType === "audio"
                                                      ? {
                                                          backgroundImage: `url(${
                                                            t.bannerImage
                                                              ? t.bannerImage
                                                              : t.thumbnailImage
                                                          })`,
                                                          backgroundRepeat:
                                                            "no-repeat",
                                                          backgroundSize:
                                                            "cover",
                                                        }
                                                      : {}
                                                  }
                                                  light={
                                                    t.mediaType === "video" ||
                                                    t.mediaType === "audio"
                                                      ? t.bannerImage
                                                        ? t.bannerImage
                                                        : t.thumbnailImage
                                                      : false
                                                  }
                                                  onReady={() =>
                                                    changeSelected(t)
                                                  }
                                                  onPlay={() =>
                                                    changeSelected(t)
                                                  }
                                                />
                                                {selected.id != t.id ? (
                                                  <span className="video-time-lbl">
                                                    {t.mediaDuration}
                                                  </span>
                                                ) : (
                                                  <></>
                                                )}
                                              </div>
                                            </div>
                                            <div className="card-description">
                                              <Link
                                                href={`/${space}/${
                                                  t.slug.length ? t.slug : t.id
                                                }`}
                                                title={`${t.articleName}`}
                                              >
                                                <h3
                                                  className="card-title"
                                                  onClick={() =>
                                                    handleLink(
                                                      `/${space}/${
                                                        t.slug.length
                                                          ? t.slug
                                                          : t.id
                                                      }`
                                                    )
                                                  }
                                                >
                                                  {t.articleDisplayTitle}
                                                </h3>
                                              </Link>
                                            </div>
                                            <div className="card-footer d-flex justify-content-between align-items-center">
                                              <div className="left-box d-flex align-items-center">
                                                <div className="inner-wrapper">
                                                  <p className="date-text mb-0">
                                                    <img
                                                      src="/assets/images/icon-calender-blue.svg"
                                                      alt="Date"
                                                    />
                                                    <span>
                                                      {moment(
                                                        t.publishDate
                                                      ).format("DD MMM YYYY")}
                                                    </span>
                                                  </p>
                                                </div>
                                                <div className="inner-wrapper">
                                                  <button
                                                    className={`app-btn-clear action-btn like-btn ${
                                                      t.isLiked ? "active" : ""
                                                    }`}
                                                    onClick={() =>
                                                      likeTrending(t)
                                                    }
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
                                                  <span>
                                                    {t.noOfLikes > 0
                                                      ? t.noOfLikes
                                                      : 0}
                                                  </span>
                                                </div>
                                                <div
                                                  className="inner-wrapper sharetooltip-wrapper"
                                                  // onClick={() => share(selectedArticle)}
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
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <EmailIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </EmailShareButton>
                                                      <WhatsappShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <WhatsappIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </WhatsappShareButton>
                                                      <LinkedinShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <LinkedinIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </LinkedinShareButton>
                                                      <FacebookShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <FacebookIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </FacebookShareButton>
                                                      <TwitterShareButton
                                                        url={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
                                                        }`}
                                                      >
                                                        <TwitterIcon
                                                          size={20}
                                                          round
                                                        />
                                                      </TwitterShareButton>
                                                      <CopyToClipboard
                                                        text={`${
                                                          config.mainURL
                                                        }${space}/${
                                                          t.slug.length
                                                            ? t.slug
                                                            : t.id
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
                                                            <path
                                                              fill="none"
                                                              d="M0 0h24v24H0z"
                                                            />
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
                                                      translateKeys,
                                                      defaultLang.value,
                                                      "Share"
                                                    )}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  }
                                })}
                              </Carousel>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <></>
                      )
                    ) : (
                      <></>
                    )}
                  </div>
                  <div className="right-portion">
                    <div className="advt-1">
                      <img
                        src="/assets/images/advt.png"
                        className="img-fluid"
                        alt="advt-1"
                      />
                    </div>

                    <TrendingView
                      translateKeys={translateKeys}
                      play={play}
                      selectedArt={selected}
                      changeSelected={changeSelected}
                    />
                  </div>
                </div>
              </>
            ) : (
              <h1 style={{ marginBottom: "300px" }}>
                {getTranslationForKeys(
                  "sorry message",
                  translateKeys,
                  defaultLang.value,
                  "No data found for this article"
                )}
              </h1>
            )}
          </div>
        )}
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps(context) {
  let articleSlug = context.query.article;
  const seoArticle = await getServerArticleBySlug({
    slug: articleSlug[articleSlug.length - 1],
  });
  // Fetch data from external API
  const translateKeys = await getTranslations("article-detail-page");

  // Pass data to the page via props
  return { props: { translateKeys, seoArticle } };
}
