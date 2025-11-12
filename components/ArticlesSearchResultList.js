import React, { useState } from 'react';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import classnames from 'classnames';
import { toast, Slide } from 'react-toastify';
import AddContainer3 from './AddContainer3';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { api } from '../api/api';
import { getSpaceNameFromSpaces } from '../constants/util';
import moment from 'moment';
import Link from 'next/link';
import Lottie from 'react-lottie';
import loaderAnim from '../assets/data/loader-anim';
import SVG from '../components/Svg';
import New2Player from '../components/New2Player';
import { getTranslationForKeys } from '../constants/util';
import config from '../constants/config';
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
import {
  addRemoveBookmark,
  addRemoveLike,
} from '../redux/actions/counts/index';
export default function ArticlesSearchResultList(props) {
  const dispatch = useDispatch();
  const [activeTabArticle, setActiveTabArticle] = useState('all');
  const [isSearchLoading, setIsSearchLoading] = useState(false);

  const [searchResult, setSearchResult] = useState([]);
  const [filterSearchResult, setFilterSearchResult] = useState([]);
  const spaces = useSelector((store) => store.spacesReducer.spacesList);

  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const likeAction = useSelector((state) => state.countsReducer.like);
  const bookmarkAction = useSelector((state) => state.countsReducer.bookmark);
  const [selected, setSelected] = useState({ id: 0 });
  const [hideThumbnail, setHideThumbnail] = useState(false);
  const [searchSpaces, setSearchSpaces] = useState([]);

  const changeSelected = (value) => {
    setSelected(value);
    setHideThumbnail(!hideThumbnail);
  };
  const getSpacesList = (articles) => {
    let searchSpacesarr = [];
    for (let space of spaces) {
      let found = articles.find((a) => space.code === a.spaceCode);
      if (found) {
        searchSpacesarr.push(space);
      }
    }
    setSearchSpaces(searchSpacesarr);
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
      let likedIndex = searchResult.findIndex((a) => a.id === value.id);

      if (action === 'add') {
        searchResult[likedIndex].isLiked = true;
        let count = searchResult[likedIndex].noOfLikes;
        searchResult[likedIndex].noOfLikes = count + 1;
      } else {
        searchResult[likedIndex].isLiked = false;
        let count = searchResult[likedIndex].noOfLikes;
        searchResult[likedIndex].noOfLikes = count - 1;
      }
      setSearchResult([...searchResult]);
      getSpacesList([...searchResult]);
      setFilterSearchResult([...searchResult]);
      await dispatch(addRemoveLike({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    }
  };
  const bookmark = async (value) => {
    if (loggedInUser) {
      let articleId = '';
      let action = '';
      if (value.parentId) {
        articleId = value.parentId;
      } else {
        articleId = value.id;
      }
      if (!value.isBookmarked) {
        action = 'add';
      } else {
        action = 'remove';
      }
      let likedIndex = searchResult.findIndex((a) => a.id === value.id);

      if (action === 'add') {
        searchResult[likedIndex].isBookmarked = true;
      } else {
        searchResult[likedIndex].isBookmarked = false;
      }
      setSearchResult([...searchResult]);
      getSpacesList([...searchResult]);
      setFilterSearchResult([...searchResult]);
      await dispatch(
        addRemoveBookmark({ articleId: articleId, action: action })
      );
    } else {
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    }
  };
  useEffect(() => {
    setIsSearchLoading(true);
  }, []);
  useEffect(() => {
    const getSearchResult = async (country, language) => {
      let url = `content/v1/article/search-find?search=${props.search}&country=${defaultCoun.isoCode}&language=${defaultLang.value}&more=true`;
      const result = await api(url, {}, 'get');
      setSearchResult(result.data.data);
      getSpacesList(result.data.data);
      setFilterSearchResult(result.data.data);
      setIsSearchLoading(false);
    };
    if (defaultCoun.isoCode && defaultLang.value) {
      getSearchResult(defaultCoun.isoCode, defaultLang.value);
    }
  }, [defaultLang, defaultCoun]);

  const toggle = (tab) => {
    if (activeTabArticle !== tab) {
      if (tab === 'all') {
        setFilterSearchResult(searchResult);
      } else {
        let filter = searchResult.filter((a) => a.spaceCode === tab);
        setFilterSearchResult(filter);
      }
      setActiveTabArticle(tab);
    }
  };
  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleFilter = () => setDropdownOpen((prevState) => !prevState);
  const [lastClicked, setLastClicked] = useState('All');

  const getResult = () => {
    return filterSearchResult.map((article) => {
      return (
        <div
          key={article.id}
          className='col-xl-4 col-lg-6 col-md-6 col-sm-12 article-list-col'
        >
          <div
            className={`card article-card bookmarked-card ${
              article.mediaType !== ''
                ? article.mediaType === 'video'
                  ? 'video-card'
                  : 'audio-card'
                : ''
            }`}
          >
            <div
              className='disp-img-box'
              style={{ backgroundImage: `url(${article.thumbnailImage})` }}
            >
              {!(selected.id && selected.id === article.id) && (
                <span className='bookmark-label'>
                  {getSpaceNameFromSpaces(
                    spaces,
                    article.spaceCode,
                    defaultLang.value,
                    defaultCoun.isoCode
                  )}
                </span>
              )}
              {(article.spaceCode === 'videos' ||
                article.spaceCode === 'audios') && (
                <div className='video-wrapper'>
                  <New2Player
                    url={`${article.mediaURL}`}
                    height='100%'
                    playing={selected.id === article.id}
                    light={article.thumbnailImage}
                    onReady={() => {
                      changeSelected(article);
                    }}
                    onPlay={() => {
                      changeSelected(article);
                    }}
                  />
                  {selected.id !== article.id && article.mediaDuration && (
                    <span className='video-time-lbl'>
                      {article.mediaDuration}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className='card-description'>
              <p className='date-text'>
                <img src='/assets/images/icon-calender-blue.svg' alt='Date' />
                <span>{moment(article.publishDate).format('DD MMM YYYY')}</span>
              </p>
              <h3 className='card-title'>
                <Link
                  href={`/${article.spaceCode}/${
                    article.slug.length ? article.slug : article.id
                  }`}
                  title={`${article.articleDisplayTitle}`}
                >
                  {article.articleDisplayTitle}
                </Link>
              </h3>
              <p className='card-desc'>
                {' '}
                {article.shortSummary
                  ? article.shortSummary.substring(0, 75)
                  : ''}
                {article.shortSummary && article.shortSummary.length > 75
                  ? '...'
                  : ''}
                <Link
                  href={`/${article.spaceCode}/${
                    article.slug.length ? article.slug : article.id
                  }`}
                >
                  {getTranslationForKeys(
                    'read more',
                    props.translateKeys,
                    defaultLang.value,
                    'Read more'
                  )}
                </Link>
              </p>
              <div className='card-tags'>
                {article.keywords.map((k, index) => {
                  return (
                    <a href='#' className='card-tag' key={index}>
                      {k}
                    </a>
                  );
                })}
              </div>
            </div>
            <div className='card-footer d-flex justify-content-between align-items-center'>
              <div className='left-box d-flex align-items-center'>
                <div className='inner-wrapper'>
                  <button
                    className={`app-btn-clear action-btn like-btn ${
                      article.isLiked ? 'active' : ''
                    }`}
                    onClick={() => like(article)}
                  >
                    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 21 19'>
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
                  <span>{article.noOfLikes > 0 ? article.noOfLikes : 0}</span>
                </div>
                <div
                  className='inner-wrapper sharetooltip-wrapper'
                  // onClick={() => share(a)}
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
                        url={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                      >
                        <EmailIcon size={20} round />
                      </EmailShareButton>
                      <WhatsappShareButton
                        url={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                      >
                        <WhatsappIcon size={20} round />
                      </WhatsappShareButton>
                      <LinkedinShareButton
                        url={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                      >
                        <LinkedinIcon size={20} round />
                      </LinkedinShareButton>
                      <FacebookShareButton
                        url={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                      >
                        <FacebookIcon size={20} round />
                      </FacebookShareButton>
                      <TwitterShareButton
                        url={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                      >
                        <TwitterIcon size={20} round />
                      </TwitterShareButton>
                      <CopyToClipboard
                        text={`${config.mainURL}${article.spaceCode}/${
                          article.slug.length ? article.slug : article.id
                        }`}
                        onCopy={() => {
                          toast.success(
                            getTranslationForKeys(
                              'link_os_message',
                              props.translateKeys,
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
                      props.translateKeys,
                      defaultLang.value,
                      'Share'
                    )}
                  </span>
                </div>
              </div>
              <div className='right-box'>
                <button
                  className={`app-btn-clear action-btn bookmark-btn ${
                    article.isBookmarked ? 'active' : ''
                  }`}
                  onClick={() => bookmark(article)}
                >
                  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 24'>
                    <g fill='#FFF'>
                      <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                      <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                    </g>
                    <path
                      fill='#0095DA'
                      d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    });
  };

  return (
    <>
      <div className='d-flex '>
        <h2 className='common-header left-aligned medium-header mb-4'>
          {getTranslationForKeys(
            'search results for',
            props.translateKeys,
            defaultLang.value,
            'Search Results for'
          )}{' '}
          ({props.search})
        </h2>
      </div>
      {isSearchLoading ? (
        <Lottie
          options={loaderAnimOptions}
          height={200}
          width={200}
          isClickToPauseDisabled={true}
        />
      ) : searchResult.length > 0 ? (
        <>
          <div className='tab-res-wrapppr'>
            <Nav tabs className='app-tabh-nav '>
              <NavItem>
                <NavLink
                  className={classnames({ active: activeTabArticle === 'all' })}
                  onClick={() => {
                    toggle('all');
                  }}
                >
                  <div className='inner-wrapper'>
                    <div className='icon-box'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 30 30'
                      >
                        <path
                          fill='#F58634'
                          d='M10.994 0H2.56A2.564 2.564 0 000 2.561v8.433a2.564 2.564 0 002.561 2.56h8.433a2.564 2.564 0 002.56-2.56V2.56A2.564 2.564 0 0010.995 0zM27.44 0h-8.434a2.564 2.564 0 00-2.56 2.561v8.433a2.564 2.564 0 002.56 2.56h8.433A2.564 2.564 0 0030 10.995V2.56A2.564 2.564 0 0027.44 0zM10.994 16.445H2.56A2.564 2.564 0 000 19.006v8.433A2.564 2.564 0 002.561 30h8.433a2.564 2.564 0 002.56-2.56v-8.434a2.564 2.564 0 00-2.56-2.56zM27.44 16.445h-8.434a2.564 2.564 0 00-2.56 2.561v8.433A2.564 2.564 0 0019.005 30h8.433A2.564 2.564 0 0030 27.44v-8.434a2.564 2.564 0 00-2.56-2.56z'
                        />
                      </svg>
                    </div>
                    <span>
                      {getTranslationForKeys(
                        'all',
                        props.translateKeys,
                        defaultLang.value,
                        'All'
                      )}
                    </span>
                  </div>
                </NavLink>
              </NavItem>
              {searchSpaces.map((space) => {
                return (
                  <NavItem key={space.code}>
                    <NavLink
                      className={classnames({
                        active: activeTabArticle === space.code,
                      })}
                      onClick={() => {
                        toggle(space.code);
                      }}
                    >
                      <div className='inner-wrapper'>
                        <div className='icon-box'>
                          <SVG url={space.iconImage} />
                        </div>
                        <span>
                          {getSpaceNameFromSpaces(
                            spaces,
                            space.code,
                            defaultLang.value,
                            defaultCoun.isoCode
                          )}
                        </span>
                      </div>
                    </NavLink>
                  </NavItem>
                );
              })}
            </Nav>
          </div>
          <TabContent activeTab={activeTabArticle}>
            <TabPane tabId='all'>
              <div className='articles-listing'>
                <div className='row article-list-row'>{getResult()}</div>
              </div>
              <div className='mb-4'>
                <AddContainer3 />
              </div>
            </TabPane>
            {searchSpaces.map((space) => {
              return (
                <TabPane tabId={space.code} key={space.code}>
                  <div className='articles-listing'>
                    <div className='row article-list-row'>{getResult()}</div>
                  </div>
                  <div className='mb-4'>
                    <AddContainer3 />
                  </div>
                </TabPane>
              );
            })}
          </TabContent>
        </>
      ) : (
        <div className='list-nodata-text'>
          <img src='/assets/images/nodata-img.svg' alt='No Data Image' />
          <h4>
            {getTranslationForKeys(
              'sorry',
              props.translateKeys,
              defaultLang.value,
              'Sorry'
            )}
          </h4>
          <p>
            {getTranslationForKeys(
              'sorry message',
              props.translateKeys,
              defaultLang.value,
              'No matching data found for your search'
            )}
          </p>
        </div>
      )}
    </>
  );
}
