/** @format */

import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import Link from 'next/link';
import moment from 'moment';
import { getTrendingArticles } from '../redux/actions/home/index';
import {
  addRemoveBookmark,
  addRemoveLike,
} from '../redux/actions/counts/index';
import New2Player from '../components/New2Player';
import { toast, Slide } from 'react-toastify';
import { CopyToClipboard } from 'react-copy-to-clipboard';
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
} from 'react-share';
import config from '../constants/config';
import { getTranslationForKeys } from '../constants/util';
import { Scrollbars } from 'react-custom-scrollbars';
import * as Icon from 'react-feather';

export default function TrendingView({
  translateKeys,
  play,
  selectedArt,
  changeSelected,
}) {
  const [playing, setPlaying] = useState(play);
  const [loading, setLoading] = useState(false);
  const [trending, setTrending] = useState([]);
  const dispatch = useDispatch();
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const loggedInUser = useSelector((state) => state.homeReducer.login);

  const articles = useSelector((state) => state.homeReducer.articles);
  const videos = useSelector((state) => state.homeReducer.videos);
  const audios = useSelector((state) => state.homeReducer.audios);
  const selectedArticle = useSelector(
    (state) => state.categoriesReducer.selectedArticle
  );

  const router = useRouter();
  const { space } = router.query;

  useEffect(() => {
    if (space === 'info-guide') {
      let trend = articles.filter((a) => a.id !== selectedArticle.id);
      setTrending(trend);
      console.log(trend, 'trend');
    }
    if (space === 'videos') {
      let trend = videos.filter((a) => a.id !== selectedArticle.id);
      setTrending(trend);
      console.log(trend, 'trend');
    }
    if (space === 'audios') {
      let trend = audios.filter((a) => a.id !== selectedArticle.id);
      setTrending(trend);
      console.log(trend, 'trend');
    }
  }, [articles, audios, videos]);
  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      let country = JSON.parse(localStorage.getItem('countryData'));
      let language = JSON.parse(localStorage.getItem('languageData'));
      if (country.isoCode && language.value) {
        await dispatch(getTrendingArticles(country.isoCode, language.value));
      }

      setLoading(false);
    };
    getData();
  }, [defaultLang]);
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
            'link_os_message',
            translateKeys,
            defaultLang.value,
            'Link copied!'
          )
        );
      });
  };
  const getData = async () => {
    setLoading(true);
    let country = JSON.parse(localStorage.getItem('countryData'));
    let language = JSON.parse(localStorage.getItem('languageData'));
    if (country && language && country.isoCode && language.value) {
      await dispatch(getTrendingArticles(country.isoCode, language.value));
      if (space === 'info-guide') {
        setTrending(articles);
      }
      if (space === 'videos') {
        setTrending(videos);
      }
      if (space === 'audios') {
        setTrending(audios);
      }
    }

    setLoading(false);
  };

  const handleLink = async (link) => {
    await dispatch({ type: 'SET_SELECTED_ARTICLE', data: {} });

    router.push(link);
  };
  const like = async (value) => {
    if (loggedInUser) {
      let articleId = '';
      let action = '';
      if (value.parentId) {
        articleId = value.parentId;
      } else {
        articleId = value.id;
      }
      if (!value.isLiked) {
        action = 'add';
      } else {
        action = 'remove';
      }

      if (space === 'info-guide') {
        let likedIndex = articles.findIndex((a) => a.id === value.id);
        if (action === 'add') {
          articles[likedIndex].isLiked = true;
          let count = articles[likedIndex].noOfLikes;
          articles[likedIndex].noOfLikes = count + 1;
        } else {
          articles[likedIndex].isLiked = false;
          let count = articles[likedIndex].noOfLikes;
          articles[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === 'info-guide') {
          dispatch({ type: 'SET_TRENDING_ARTICLES', data: [...articles] });
        }
      }
      if (space === 'videos') {
        let likedIndex = videos.findIndex((a) => a.id === value.id);
        if (action === 'add') {
          videos[likedIndex].isLiked = true;
          let count = videos[likedIndex].noOfLikes;
          videos[likedIndex].noOfLikes = count + 1;
        } else {
          videos[likedIndex].isLiked = false;
          let count = videos[likedIndex].noOfLikes;
          videos[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === 'videos') {
          dispatch({ type: 'SET_TRENDING_VIDEOS', data: [...videos] });
        }
      }
      if (space === 'audios') {
        let likedIndex = audios.findIndex((a) => a.id === value.id);
        if (action === 'add') {
          audios[likedIndex].isLiked = true;
          let count = audios[likedIndex].noOfLikes;
          audios[likedIndex].noOfLikes = count + 1;
        } else {
          audios[likedIndex].isLiked = false;
          let count = audios[likedIndex].noOfLikes;
          audios[likedIndex].noOfLikes = count - 1;
        }
        if (value.spaceCode === 'audios') {
          dispatch({ type: 'SET_TRENDING_AUDIOS', data: [...audios] });
        }
      }
      await dispatch(addRemoveLike({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    }
  };
  // const bookmark = async (value) => {
  //   if (loggedInUser) {
  //     let articleId = '';
  //     let action = '';
  //     if (value.parentId) {
  //       articleId = value.parentId;
  //     } else {
  //       articleId = value.id;
  //     }
  //     if (!value.isBookmarked) {
  //       action = 'add';
  //     } else {
  //       action = 'remove';
  //     }

  //     await dispatch(
  //       addRemoveBookmark({ articleId: articleId, action: action })
  //     );
  //   } else {
  //     dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
  //   }
  // };
  const scrollEle = useRef();
  function handleClick(scrollDir) {
    var scrollDestPos = 50;
    var scrollAmt = 2;
    var scrollSpeed = 5;
    if (
      scrollDir === 'up-scroll' &&
      scrollEle.current.getScrollTop() > scrollDestPos
    ) {
      var currntScroll = scrollEle.current.getScrollTop();
      var scrollInterval = setInterval(function () {
        scrollEle.current.scrollTop(
          scrollEle.current.getScrollTop() - scrollAmt
        );
        if (scrollEle.current.getScrollTop() < currntScroll - scrollDestPos) {
          clearInterval(scrollInterval);
        }
      }, scrollSpeed);
    }
    if (
      scrollDir === 'down-scroll' &&
      scrollEle.current.getValues().clientHeight <
        scrollEle.current.getScrollHeight() -
          scrollEle.current.getScrollTop() -
          scrollDestPos
    ) {
      var currntScroll = scrollEle.current.getScrollTop();
      var scrollInterval = setInterval(function () {
        scrollEle.current.scrollTop(
          scrollEle.current.getScrollTop() + scrollAmt
        );
        if (scrollEle.current.getScrollTop() > currntScroll + scrollDestPos) {
          clearInterval(scrollInterval);
        }
      }, scrollSpeed);
    }
  }
  return space === 'info-guide' ? (
    articles.length > 1 ||
    (articles.length === 1 && selectedArticle.id !== articles[0].id) ? (
      <div className='trending-block-wrapper'>
        <div className='trending-artical-title-block'>
          <h3 className='trending-title'>
            {getTranslationForKeys(
              'trending articles',
              translateKeys,
              defaultLang.value,
              'Trending Articles'
            )}
          </h3>
        </div>
        <div className='trending-artical-list-wrapper'>
          {trending.length > 3 && (
            <>
              <button
                className='btn custscrollbtn up-scroll-btn'
                onClick={() => handleClick('up-scroll')}
                title='Scroll Up'
              >
                <Icon.ArrowUp size={20} />
              </button>
              <button
                className='btn custscrollbtn down-scroll-btn'
                onClick={() => handleClick('down-scroll')}
                title='Scroll Down'
              >
                <Icon.ArrowDown size={20} />
              </button>
            </>
          )}
          <Scrollbars
            ref={scrollEle}
            autoHeight
            autoHeightMin={250}
            autoHeightMax={890}
            autoHide
            autoHideTimeout={500}
            autoHideDuration={200}
            renderTrackVertical={(props) => (
              <div {...props} className='track-vertical' />
            )}
            renderThumbVertical={(props) => (
              <div {...props} className='thumb-vertical' />
            )}
            universal={true}
          >
            {space === 'info-guide' &&
              articles.map((t, index) => {
                if (selectedArticle.id !== t.id) {
                  return (
                    <div className='card article-card' key={t.id}>
                      <div
                        className='disp-img-box'
                        style={{
                          backgroundImage: `url(${t.thumbnailImage})`,
                        }}
                      ></div>
                      <div className='card-description'>
                        <Link
                          href={`/${space}/${t.slug.length ? t.slug : t.id}`}
                          title={`${t.articleName}`}
                        >
                          <h3
                            className='card-title'
                            onClick={() =>
                              handleLink(
                                `/${space}/${t.slug.length ? t.slug : t.id}`
                              )
                            }
                          >
                            {t.articleDisplayTitle}
                          </h3>
                        </Link>
                      </div>
                      <div className='card-footer d-flex justify-content-between align-items-center'>
                        <div className='left-box d-flex align-items-center'>
                          <div className='inner-wrapper'>
                            <p className='date-text mb-0'>
                              <img
                                src='/assets/images/icon-calender-blue.svg'
                                alt='Date'
                              />
                              <span>
                                {moment(t.publishDate).format('DD MMM YYYY')}
                              </span>
                            </p>
                          </div>
                          <div className='inner-wrapper'>
                            <button
                              className={`app-btn-clear action-btn like-btn ${
                                t.isLiked ? 'active' : ''
                              }`}
                              onClick={() => like(t)}
                            >
                              <svg
                                xmlns='http://www.w3.org/2000/svg'
                                viewBox='0 0 21 19'
                              >
                                <path
                                  fill='#FFF'
                                  d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                />
                                <path
                                  fill='#E3261A'
                                  d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                />
                              </svg>
                            </button>
                            <span>{t.noOfLikes > 0 ? t.noOfLikes : 0}</span>
                          </div>
                          <div
                            className='inner-wrapper sharetooltip-wrapper'
                            // onClick={() => share(t)}
                          >
                            <button className='app-btn-clear action-btn'>
                              <img
                                src='/assets/images/icon-share-orange.svg'
                                alt='Share'
                              />
                            </button>
                            <div className='share-tooltip'>
                              <div className='tooltip-inner-wrapper'>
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
                                        'link_os_message',
                                        translateKeys,
                                        defaultLang.value,
                                        'Link copied!'
                                      )
                                    );
                                  }}
                                >
                                  <a className='copy-link-btn'>
                                    <svg
                                      xmlns='http://www.w3.org/2000/svg'
                                      viewBox='0 0 24 24'
                                    >
                                      <path fill='none' d='M0 0h24v24H0z' />
                                      <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                    </svg>
                                  </a>
                                </CopyToClipboard>
                              </div>
                            </div>
                            <span>
                              {' '}
                              {getTranslationForKeys(
                                'share',
                                translateKeys,
                                defaultLang.value,
                                'Share'
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
          </Scrollbars>
        </div>
      </div>
    ) : (
      <></>
    )
  ) : space === 'audios' ? (
    audios &&
    (audios.length > 1 ||
      (audios.length === 1 && selectedArticle.id !== audios[0].id)) ? (
      <div className='trending-block-wrapper videotrending'>
        <div className='trending-artical-title-block'>
          <h3 className='trending-title'>
            {getTranslationForKeys(
              'trending audios',
              translateKeys,
              defaultLang.value,
              'Trending Audios'
            )}
          </h3>
        </div>
        <div className='trending-artical-list-wrapper vedio-artical-list-wrapper'>
          {trending.length > 3 && (
            <>
              <button
                className='btn custscrollbtn up-scroll-btn'
                onClick={() => handleClick('up-scroll')}
                title='Scroll Up'
              >
                <Icon.ArrowUp size={20} />
              </button>
              <button
                className='btn custscrollbtn down-scroll-btn'
                onClick={() => handleClick('down-scroll')}
                title='Scroll Down'
              >
                <Icon.ArrowDown size={20} />
              </button>
            </>
          )}
          <Scrollbars
            ref={scrollEle}
            autoHeight
            autoHeightMin={250}
            autoHeightMax={890}
            autoHide
            autoHideTimeout={500}
            autoHideDuration={200}
            renderTrackVertical={(props) => (
              <div {...props} className='track-vertical' />
            )}
            renderThumbVertical={(props) => (
              <div {...props} className='thumb-vertical' />
            )}
            universal={true}
          >
            {audios.map((t, index) => {
              if (selectedArticle.id !== t.id) {
                return (
                  <div
                    className='card article-card listing-card audio-card'
                    key={t.id}
                  >
                    <div className='disp-img-box'>
                      <div
                        className='video-wrapper'
                        style={
                          t.mediaType === 'audio'
                            ? {
                                backgroundImage: `url(${t.thumbnailImage})`,
                              }
                            : {}
                        }
                        onClick={() => setPlaying(false)}
                      >
                        <New2Player
                          url={`${t.mediaURL}`}
                          height='100%'
                          className='audio-detail-player'
                          playing={selectedArt.id === t.id && !playing}
                          style={
                            t.mediaType === 'audio'
                              ? {
                                  backgroundImage: `url(${
                                    t.bannerImage
                                      ? t.bannerImage
                                      : t.thumbnailImage
                                  })`,
                                  backgroundRepeat: 'no-repeat',
                                  backgroundSize: 'cover',
                                }
                              : {}
                          }
                          light={
                            t.mediaType === 'video' || t.mediaType === 'audio'
                              ? t.bannerImage
                                ? t.bannerImage
                                : t.thumbnailImage
                              : false
                          }
                          onReady={() => changeSelected(t)}
                          onPlay={() => changeSelected(t)}
                        />
                        {selectedArt.id != t.id ? (
                          <span className='video-time-lbl'>
                            {t.mediaDuration}
                          </span>
                        ) : (
                          <></>
                        )}
                      </div>
                    </div>
                    <div className='card-description'>
                      <Link
                        href={`/${space}/${t.slug.length ? t.slug : t.id}`}
                        title={`${t.articleName}`}
                      >
                        <h3
                          className='card-title'
                          onClick={() =>
                            handleLink(
                              `/${space}/${t.slug.length ? t.slug : t.id}`
                            )
                          }
                        >
                          {t.articleDisplayTitle}
                        </h3>
                      </Link>
                    </div>
                    <div className='card-footer d-flex justify-content-between align-items-center'>
                      <div className='left-box d-flex align-items-center'>
                        <div className='inner-wrapper'>
                          <p className='date-text mb-0'>
                            <img
                              src='/assets/images/icon-calender-blue.svg'
                              alt='Date'
                            />
                            <span>
                              {moment(t.publishDate).format('DD MMM YYYY')}
                            </span>
                          </p>
                        </div>
                        <div className='inner-wrapper'>
                          <button
                            className={`app-btn-clear action-btn like-btn ${
                              t.isLiked ? 'active' : ''
                            }`}
                            onClick={() => like(t)}
                          >
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              viewBox='0 0 21 19'
                            >
                              <path
                                fill='#FFF'
                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                              />
                              <path
                                fill='#E3261A'
                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                              />
                            </svg>
                          </button>
                          <span>{t.noOfLikes > 0 ? t.noOfLikes : 0}</span>
                        </div>
                        <div className='inner-wrapper'>
                          <button className='app-btn-clear action-btn'>
                            <img
                              src='/assets/images/icon-share-orange.svg'
                              alt='Share'
                            />
                          </button>
                          <span>
                            {getTranslationForKeys(
                              'share',
                              translateKeys,
                              defaultLang.value,
                              'Share'
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </Scrollbars>
        </div>
      </div>
    ) : (
      <></>
    )
  ) : space === 'videos' ? (
    videos.length > 1 ||
    (videos.length === 1 && selectedArticle.id !== videos[0].id) ? (
      <div className='trending-block-wrapper videotrending'>
        <div className='trending-artical-title-block'>
          <h3 className='trending-title'>
            {getTranslationForKeys(
              'trending videos',
              translateKeys,
              defaultLang.value,
              'Trending Videos'
            )}
          </h3>
        </div>
        <div className='trending-artical-list-wrapper vedio-artical-list-wrapper'>
          {trending.length > 3 && (
            <>
              <button
                className='btn custscrollbtn up-scroll-btn'
                onClick={() => handleClick('up-scroll')}
                title='Scroll Up'
              >
                <Icon.ArrowUp size={20} />
              </button>
              <button
                className='btn custscrollbtn down-scroll-btn'
                onClick={() => handleClick('down-scroll')}
                title='Scroll Down'
              >
                <Icon.ArrowDown size={20} />
              </button>
            </>
          )}
          <Scrollbars
            ref={scrollEle}
            autoHeight
            autoHeightMin={300}
            autoHeightMax={1093}
            autoHide
            autoHideTimeout={500}
            autoHideDuration={200}
            renderTrackVertical={(props) => (
              <div {...props} className='track-vertical' />
            )}
            renderThumbVertical={(props) => (
              <div {...props} className='thumb-vertical' />
            )}
            universal={true}
          >
            {space === 'videos' &&
              videos.map((t, index) => {
                if (selectedArticle.id !== t.id) {
                  return (
                    <div
                      className='card article-card listing-card video-card'
                      key={t.id}
                    >
                      <div className='disp-img-box'>
                        <div
                          className='video-wrapper'
                          style={
                            t.mediaType === 'audio'
                              ? {
                                  backgroundImage: `url(${t.thumbnailImage})`,
                                }
                              : {}
                          }
                          onClick={() => setPlaying(false)}
                        >
                          <New2Player
                            url={`${t.mediaURL}`}
                            height='100%'
                            playing={selectedArt.id === t.id && !playing}
                            style={null}
                            light={
                              t.mediaType === 'video' || t.mediaType === 'audio'
                                ? t.bannerImage
                                  ? t.bannerImage
                                  : t.thumbnailImage
                                : false
                            }
                            onReady={() => changeSelected(t)}
                            onPlay={() => changeSelected(t)}
                          />
                          {selectedArt.id != t.id ? (
                            <span className='video-time-lbl'>
                              {t.mediaDuration}
                            </span>
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>
                      <div className='card-description'>
                        <Link
                          href={`/${space}/${t.slug.length ? t.slug : t.id}`}
                          title={`${t.articleName}`}
                        >
                          <h3
                            className='card-title'
                            onClick={() =>
                              handleLink(
                                `/${space}/${t.slug.length ? t.slug : t.id}`
                              )
                            }
                          >
                            {t.articleDisplayTitle}
                          </h3>
                        </Link>
                      </div>
                      <div className='card-footer d-flex justify-content-between align-items-center'>
                        <div className='left-box d-flex align-items-center'>
                          <div className='inner-wrapper'>
                            <p className='date-text mb-0'>
                              <img
                                src='/assets/images/icon-calender-blue.svg'
                                alt='Date'
                              />
                              <span>
                                {moment(t.publishDate).format('DD MMM YYYY')}
                              </span>
                            </p>
                          </div>
                          <div className='inner-wrapper'>
                            <button
                              className={`app-btn-clear action-btn like-btn ${
                                t.isLiked ? 'active' : ''
                              }`}
                              onClick={() => like(t)}
                            >
                              <svg
                                xmlns='http://www.w3.org/2000/svg'
                                viewBox='0 0 21 19'
                              >
                                <path
                                  fill='#FFF'
                                  d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                />
                                <path
                                  fill='#E3261A'
                                  d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                />
                              </svg>
                            </button>
                            <span>{t.noOfLikes > 0 ? t.noOfLikes : 0}</span>
                          </div>
                          <div className='inner-wrapper'>
                            <button className='app-btn-clear action-btn'>
                              <img
                                src='/assets/images/icon-share-orange.svg'
                                alt='Share'
                              />
                            </button>
                            <span>
                              {getTranslationForKeys(
                                'share',
                                translateKeys,
                                defaultLang.value,
                                'Share'
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
          </Scrollbars>
        </div>
      </div>
    ) : (
      <></>
    )
  ) : (
    <></>
  );
}
