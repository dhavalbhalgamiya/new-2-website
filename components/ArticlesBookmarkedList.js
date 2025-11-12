import React, { useState, useEffect } from 'react';

import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';
import New2Player from '../components/New2Player';
import moment from 'moment';
import { useSelector, useDispatch } from 'react-redux';
import { sortingOptions } from '../constants/sortingOptions';
import loaderAnim from '../assets/data/loader-anim';
import Lottie from 'react-lottie';
import { getBookmarks } from '../redux/actions/bookmark/index';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { toast, Slide } from 'react-toastify';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import {
  getTranslationForKeys,
  getTranslationForSorting,
} from '../constants/util';
import {
  addMediaCount,
  addRemoveLike,
  addRemoveBookmark,
} from '../redux/actions/counts/index';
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
import Pagination from '../components/Pagination';
import config from '../constants/config';

export default function ArticlesBookmarkedList({ translateKeys }) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dispatch = useDispatch();
  const likeAction = useSelector((state) => state.countsReducer.like);
  const bookmarkAction = useSelector((state) => state.countsReducer.bookmark);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const bookmarks = useSelector((state) => state.bookmarkReducer.bookmarksList);
  const [selected, setSelected] = useState({ id: 0 });
  const changeSelected = (value) => {
    setSelected(value);
  };
  const toggleFilter = () => setDropdownOpen((prevState) => !prevState);
  const [lastClicked, setLastClicked] = useState({
    label: 'Newest First',
    value: 'NewestFirst',
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const handleLink = async (link) => {
    await dispatch({ type: 'SET_SELECTED_ARTICLE', data: {} });

    router.push(link);
  };
  const loggedInUser = useSelector((state) => state.homeReducer.login);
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

      let likedIndex = bookmarks.articles.findIndex((a) => a.id === value.id);

      if (action === 'add') {
        bookmarks.articles[likedIndex].isLiked = true;
        let count = bookmarks.articles[likedIndex].noOfLikes;
        bookmarks.articles[likedIndex].noOfLikes = count + 1;
      } else {
        bookmarks.articles[likedIndex].isLiked = false;
        let count = bookmarks.articles[likedIndex].noOfLikes;
        bookmarks.articles[likedIndex].noOfLikes = count - 1;
      }
      dispatch({ type: 'SET_BOOKMARKS_LIST', data: bookmarks });
      dispatch(addRemoveLike({ articleId: articleId, action: action }));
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

      let likedIndex = bookmarks.articles.findIndex((a) => a.id === value.id);

      if (action === 'add') {
        bookmarks.articles[likedIndex].isBookmarked = true;
      } else {
        bookmarks.articles[likedIndex].isBookmarked = false;
      }
      dispatch({ type: 'SET_BOOKMARKS_LIST', data: bookmarks });
      dispatch(addRemoveBookmark({ articleId: articleId, action: action }));
    } else {
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    }
  };
  const setSorting = (s) => {
    setLastClicked(s);
    setLoading(true);
    if (defaultCoun.isoCode && defaultLang.value) {
      let data = {
        page: page,
        limit: limit,
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        sort: s.value,
      };
      dispatch(getBookmarks(data));
    }
    setLoading(false);
  };
  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };
  const pagination = async (page) => {
    setPage(page);
    setLoading(true);

    let data = {
      lang: defaultLang.value,
      country: defaultCoun.isoCode,
      page: page,
      limit: limit,
      sort: lastClicked.value,
    };

    await dispatch(getBookmarks(data));

    setLoading(false);
  };
  const backNext = async (action) => {
    if (action === 'm' && page > 1) {
      setLoading(true);

      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        page: page - 1,
        limit: limit,
        sort: lastClicked.value,
      };

      await dispatch(getBookmarks(data));
      setPage(page - 1);

      setLoading(false);
    } else if (action === 'p' && page * 1 < total) {
      setLoading(true);

      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        page: page + 1,
        limit: limit,
        sort: lastClicked.value,
      };

      await dispatch(getBookmarks(data));

      setPage(page + 1);
      setLoading(false);
    }
  };
  const share = (data) => {
    navigator
      .share({
        // text: this.props.currentUser.firstName +' invites you to join eFamo by clicking this link:\n',
        url: `${window.location.origin}/${data.spaceCode}/${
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
            'link_os_message',
            translateKeys,
            defaultLang.value,
            'Link copied! Your OS does not support other app sharing.'
          )
        );
      });
  };
  useEffect(() => {
    if (bookmarks.articles) {
      setTotal(bookmarks.totalArticles);
    }
  }, [bookmarks]);
  useEffect(() => {
    setLoading(true);
    if (defaultCoun.isoCode && defaultLang.value) {
      let data = {
        page: page,
        limit: limit,
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        sort: lastClicked.value,
      };
      dispatch(getBookmarks(data));
    }
    setLoading(false);
  }, [defaultLang, defaultCoun]);

  return loading || !bookmarks.articles ? (
    <div className='section-app-loader'>
      <Lottie
        options={loaderAnimOptions}
        height={200}
        width={200}
        isClickToPauseDisabled={true}
      />
    </div>
  ) : (
    <>
      <div className='d-flex mb-4 flex-wrap unselectable'>
        <h2 className='common-header left-aligned medium-header mb-4'>
          {getTranslationForKeys(
            'bookmarked',
            translateKeys,
            defaultLang.value,
            'Bookmarked'
          )}
        </h2>
        {bookmarks && bookmarks.articles && bookmarks.articles.length ? (
          <div className='filter-dropdown ml-auto mb-4'>
            <Dropdown isOpen={dropdownOpen} toggle={toggleFilter}>
              <DropdownToggle>
                <label>
                  {getTranslationForKeys(
                    'sorting',
                    translateKeys,
                    defaultLang.value,
                    'Sorting'
                  )}
                  :
                </label>
                <span>
                  {getTranslationForSorting(
                    lastClicked.label,
                    translateKeys,
                    defaultLang.value,
                    lastClicked.label
                  )}
                </span>
              </DropdownToggle>
              <DropdownMenu persist={true}>
                {sortingOptions.map((o, index) => {
                  return (
                    <DropdownItem onClick={() => setSorting(o)} key={o.value}>
                      {getTranslationForSorting(
                        o.label,
                        translateKeys,
                        defaultLang.value,
                        o.label
                      )}
                    </DropdownItem>
                  );
                })}
              </DropdownMenu>
            </Dropdown>
          </div>
        ) : (
          <></>
        )}
      </div>
      <div className='articles-listing'>
        <div className='row article-list-row'>
          {bookmarks && bookmarks.articles && bookmarks.articles.length ? (
            bookmarks.articles.map((b) => {
              return (
                <div
                  className='col-xl-4 col-lg-6 col-md-6 col-sm-12 article-list-col'
                  key={b.id}
                >
                  <div
                    className={`card article-card bookmarked-card ${
                      b.spaceCode === 'videos'
                        ? 'video-card'
                        : b.spaceCode === 'audios'
                        ? 'audio-card'
                        : ''
                    }`}
                  >
                    <div
                      className='disp-img-box'
                      style={{
                        backgroundImage: `url(${
                          b.thumbnailImage ? b.thumbnailImage : ''
                        })`,
                      }}
                    >
                      <span className='bookmark-label'>
                        {b.spaceCode === 'videos'
                          ? 'Video'
                          : b.spaceCode === 'audios'
                          ? 'Audio'
                          : 'InfoGuide'}
                      </span>
                      {b.spaceCode === 'audios' || b.spaceCode === 'videos' ? (
                        <div className='video-wrapper'>
                          <New2Player
                            url={`${b.mediaURL}`}
                            height='100%'
                            className=''
                            playing={selected.id === b.id ? true : false}
                            light={b.thumbnailImage ? b.thumbnailImage : ''}
                            onReady={() => {
                              changeSelected(b);
                            }}
                            onPlay={() => {
                              changeSelected(b);
                            }}
                            style={null}
                          />

                          {(b.mediaType !== 'audio' ||
                            b.mediaType === 'video') &&
                          selected.id !== b.id ? (
                            <span className='video-time-lbl'>
                              {b.mediaDuration}
                            </span>
                          ) : (
                            <></>
                          )}
                        </div>
                      ) : (
                        <></>
                      )}
                    </div>
                    <div className='card-description'>
                      <p className='date-text'>
                        <img
                          src='/assets/images/icon-calender-blue.svg'
                          alt='Date'
                        />
                        <span>
                          {moment(b.publishDate).format('DD MMM YYYY')}
                        </span>
                      </p>
                      <h3
                        className='card-title'
                        onClick={() =>
                          handleLink(
                            `/${b.spaceCode}/${b.slug.length ? b.slug : b.id}`
                          )
                        }
                      >
                        <Link
                          href={`/${b.spaceCode}/${
                            b.slug.length ? b.slug : b.id
                          }`}
                          title={`${b.articleDisplayTitle}`}
                        >
                          {b.articleDisplayTitle}
                        </Link>
                      </h3>
                      <p class='card-desc'>
                        {b.shortSummary ? b.shortSummary.substring(0, 75) : ''}
                        {b.shortSummary && b.shortSummary.length > 75
                          ? '...'
                          : ''}
                        <Link
                          href={`/${b.spaceCode}/${
                            b.slug.length ? b.slug : b.id
                          }`}
                          title={`${b.articleDisplayTitle}`}
                        >
                          {getTranslationForKeys(
                            'read more',
                            translateKeys,
                            defaultLang.value,
                            'Read More'
                          )}
                        </Link>
                      </p>
                      <div className='card-tags'>
                        {b.keywords.map((k) => {
                          return (
                            <a href='#' className='card-tag' key={k}>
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
                              b.isLiked ? 'active' : ''
                            }`}
                            onClick={() => like(b)}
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
                          <span>{b.noOfLikes > 0 ? b.noOfLikes : 0}</span>
                        </div>
                        <div
                          className='inner-wrapper sharetooltip-wrapper'
                          // onClick={() => share(b)}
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
                                url={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
                                }`}
                              >
                                <EmailIcon size={20} round />
                              </EmailShareButton>
                              <WhatsappShareButton
                                url={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
                                }`}
                              >
                                <WhatsappIcon size={20} round />
                              </WhatsappShareButton>
                              <LinkedinShareButton
                                url={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
                                }`}
                              >
                                <LinkedinIcon size={20} round />
                              </LinkedinShareButton>
                              <FacebookShareButton
                                url={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
                                }`}
                              >
                                <FacebookIcon size={20} round />
                              </FacebookShareButton>
                              <TwitterShareButton
                                url={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
                                }`}
                              >
                                <TwitterIcon size={20} round />
                              </TwitterShareButton>
                              <CopyToClipboard
                                text={`${config.mainURL}${b.spaceCode}/${
                                  b.slug.length ? b.slug : b.id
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
                      <div className='right-box'>
                        <button
                          className={`app-btn-clear action-btn bookmark-btn ${
                            b.isBookmarked ? 'active' : ''
                          }`}
                          onClick={() => bookmark(b)}
                        >
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 20 24'
                          >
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
            })
          ) : (
            <div className='list-nodata-text'>
              <img src='/assets/images/nodata-img.svg' alt='No Data Image' />
              <h4>
                {getTranslationForKeys(
                  'sorry',
                  translateKeys,
                  defaultLang.value,
                  'Sorry'
                )}
              </h4>
              <p>
                {getTranslationForKeys(
                  'sorry message',
                  translateKeys,
                  defaultLang.value,
                  'No bookmarks found'
                )}
              </p>
            </div>
          )}
        </div>
      </div>
      <Pagination
        total={total}
        currentPage={page}
        pagination={pagination}
        backNext={backNext}
        translateKeys={translateKeys}
      />
    </>
  );
}
