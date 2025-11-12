/** @format */

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import React, { useState, useRef, useEffect } from 'react';
import firebase from '../constants/firebase';
import loaderAnim from '../assets/data/loader-anim';
import SignUpModal from '../components/Modals/SignupModal';
import SignIn from '../components/Modals/SigninModal';
import ResetModal from '../components/Modals/ResetModal';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalBody,
} from 'reactstrap';
import * as Icon from 'react-feather';
import Select, { components } from 'react-select';
import { getTranslationForKeys } from '../constants/util';
import ModalCountry from '../components/Modals/CountryModal';
import {
  getAllCountries,
  getCountryById,
  getAllLanguages,
} from '../redux/actions/country';
import { getSpaces } from '../redux/actions/spaces';
import { logoutApi } from '../redux/actions/home/index';
import Lottie from 'react-lottie';
import Headroom from 'react-headroom';
import { api } from '../api/api';
import { getSpaceNameFromSpaces } from '../constants/util';
import MyProfileModal from './Modals/MyProfileModal';
import ChangePasswordModal from './Modals/ChangePassword';
import Highlighter from 'react-highlight-words';

const DropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props}>
      <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 11 11'>
        <g clipPath='url(#clip0)'>
          <path
            fill='#231F20'
            d='M5.5 8.635a.768.768 0 01-.545-.225L.225 3.68a.77.77 0 111.09-1.09L5.5 6.776 9.685 2.59a.77.77 0 011.089 1.09l-4.73 4.73a.768.768 0 01-.544.225z'
          />
        </g>
        <defs>
          <clipPath id='clip0'>
            <path fill='#fff' d='M0 0h11v11H0z' />
          </clipPath>
        </defs>
      </svg>
    </components.DropdownIndicator>
  );
};

export default function MainHeader(props) {
  const dispatch = useDispatch();
  const router = useRouter();
  const countries = useSelector((store) => store.countryReducer.countryList);

  const languages = useSelector((store) => store.countryReducer.languageList);
  const spaces = useSelector((store) => store.spacesReducer.spacesList);

  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const categoryIndex = useSelector(
    (state) => state.categoriesReducer.categoryIndex
  );

  const user = useSelector((state) => state.homeReducer.user);
  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const searchBoxRef = useRef(null);
  const mainRef = useRef(null);

  const togglepop = () => {
    dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
  };

  const togglesignuppop = () => {
    dispatch({ type: 'SET_SIGNUP_MODAL', data: true });
  };

  const [changePassmodal, setchangePassmodal] = useState(false);
  const toggleChangePassmodal = () => {
    setchangePassmodal(!changePassmodal);
    dispatch({ type: 'SET_CHANGEPASSWORD_MODAL', data: true });
  };
  // const [myProfileModel, setmyProfileModel] = useState(false);
  const togglemyProfileModel = () => {
    dispatch({ type: 'SET_MYPROFILE_MODAL', data: true });
  };

  const [searchmodal, setSearchModal] = useState(false);
  const searchtoggle = () => setSearchModal(!searchmodal);

  const [contLanModal, setcontLanModel] = useState(false);
  const contLanModaltoggle = () => setcontLanModel(!contLanModal);

  const [UserMenumodal, setUserMenuModal] = useState(false);
  const UserMenuModeltoggle = () => setUserMenuModal(!UserMenumodal);

  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [searchText, setSearchText] = useState(props.searchText || '');
  useEffect(() => {
    setSearchText(props.searchText || '');
  }, [props.searchText]);
  const [searchTimer, setSearchTimer] = useState(null);
  const [searchResult, setSearchResult] = useState([]);

  const [isSearchBoxOpen, setIsSearchBoxOpen] = useState(false);

  const [dropdownOpen1, setDropdownOpen] = useState(false);
  const toggle1 = () => setDropdownOpen((prevState) => !prevState);

  const toggle2 = () => setDropdownOpen2((prevState) => !prevState);
  const [translatedKeys, setTranslatedKeys] = useState(props.translateKeys);
  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };
  const routeToBookmark = () => {
    if (loggedInUser) {
      router.push('/bookmarked');
    } else {
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    }
  };
  //deletct mouse click on outside of search box
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setIsSearchBoxOpen(false);
      }
    }

    // Bind the event listener
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchBoxRef]);

  const formatOptionLabel = ({ imagePath, isComingSoon }) => (
    <div className='d-flex country-option'>
      <img src={imagePath} className='item-logo-img' />
      <span className='comming-soon-text'>
        {isComingSoon ? 'Coming Soon' : ''}
      </span>
    </div>
  );
  const formatOptionLabelLanguage = ({ label, imagePath, isComingSoon }) => (
    <>
      <div className='d-flex country-option'>
        <img
          src={imagePath}
          className='item-logo-img'
          style={isComingSoon ? { opacity: '0.5' } : {}}
        />
        <span className='comming-soon-text'>{label ? label : ''}</span>
      </div>
      {isComingSoon ? <span className='lang-info-lbl'>Coming Soon</span> : ''}
    </>
  );
  const signOut = async () => {
    let token = await firebase.auth().currentUser.getIdToken();
    await firebase
      .auth()
      .signOut()
      .then(
        function () {
          dispatch(logoutApi(token, props.translateKeys));
          setUserMenuModal(false);
        },
        function (error) {
          // console.error('Sign Out Error', error);
        }
      );
  };
  const [defaultCountry, setDefaultCountry] = useState(defaultCoun);

  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);

  const [storedCountry, setStoredCountry] = useState(true);
  const resetModal = useSelector((state) => state.homeReducer.resetModal);
  const myPorifleModal = useSelector(
    (state) => state.homeReducer.myPorifleModal
  );
  const changePasswordModal = useSelector(
    (state) => state.homeReducer.changePasswordModal
  );
  const signUpModal = useSelector((state) => state.homeReducer.signUpModal);
  const signInModal = useSelector((state) => state.homeReducer.signInModal);
  const handleDocumentClick = (e) => {
    if (mainRef.current && !mainRef.current.contains(e.target)) {
      setIsOpenMobileMenu(false);
    }
  };

  const toggle = () => {
    // alert(isOpenMobileMenu)
    if (!isOpenMobileMenu) {
      document.addEventListener('click', handleDocumentClick, true);
    } else {
      document.removeEventListener('click', handleDocumentClick, true);
    }
    setIsOpenMobileMenu(!isOpenMobileMenu);
  };

  const { article } = router.query;

  const changeCountry = async (e) => {
    setLoading(true);
    await localStorage.setItem('countryData', JSON.stringify(e));

    await dispatch({ type: 'SET_CATEGORY_INDEX', data: 0 });
    await dispatch(getCountryById(e.id, 'fromDropdown'));
    await dispatch(getSpaces(e.isoCode));
    setDefaultCountry(e);
    setLoading(false);
  };
  const changeLanguage = async (e) => {
    setLoading(true);
    localStorage.setItem('languageData', JSON.stringify(e));
    dispatch({ type: 'SET_DEFAULT_LANGUAGE', data: e });

    dispatch({ type: 'SET_CATEGORY_INDEX', data: categoryIndex });

    setLoading(false);
  };
  useEffect(() => {}, [user, loggedInUser]);
  useEffect(() => {}, [article]);
  useEffect(() => {
    async function fetchCountries() {
      await dispatch(getAllCountries());
      await dispatch(getAllLanguages());
      setDefaultCountry(countries[0]);

      const country = JSON.parse(localStorage.getItem('countryData'));

      if (country) {
        setStoredCountry(true);
        await dispatch(getCountryById(country.id, 'initial'));
        await dispatch(getSpaces(country.isoCode));
        setDefaultCountry(country);
        const language = JSON.parse(localStorage.getItem('languageData'));
        if (language) {
          await dispatch({ type: 'SET_DEFAULT_LANGUAGE', data: language });
        }
      } else {
        if (countries.length) {
          await dispatch(getCountryById(countries[0].id, 'initial'));
          await dispatch(getSpaces(countries[0].isoCode));
          setDefaultCountry(countries[0]);
        }
      }
      setLoading(false);
    }
    fetchCountries();
  }, []);
  useEffect(() => {
    const country = JSON.parse(localStorage.getItem('countryData'));

    if (country) {
      setStoredCountry(true);
    } else {
      if (article) {
        setStoredCountry(true);
      } else {
        setStoredCountry(false);
      }
    }
  }, [defaultLang, countries, defaultCoun, article]);

  const onSearchkeyChange = async (e) => {
    setSearchText(e.target.value);
    if (e.target.value === '') {
      setSearchResult([]);
    }
  };
  const onKeyUpSearch = async (e) => {
    clearTimeout(searchTimer);
    let timer = setTimeout(async () => {
      if (searchText.length > 2) {
        setIsSearchLoading(true);
        let url = `content/v1/article/search-find?search=${e.target.value}&country=${defaultCoun.isoCode}&language=${defaultLang.value}`;
        const result = await api(url, {}, 'get');
        setSearchResult(result.data.data);
        setIsSearchLoading(false);
      }
    }, 200);
    setSearchTimer(timer);
  };

  const clearSearch = () => {
    setSearchResult([]);
    setSearchText('');
  };

  return (
    <Headroom>
      <header className='app-header-main' ref={mainRef}>
        {storedCountry ? null : (
          <ModalCountry translateKeys={props.translateKeys} />
        )}
        <Navbar className='header-first'>
          <Nav className='ml-auto flex-row' navbar>
            <div className='language-dropdown mr-0 mr-xl-2 d-flex align-items-center desktopView-dropdown'>
              <Select
                options={languages}
                blurInputOnSelect
                className='flex-fill'
                components={{ DropdownIndicator }}
                isSearchable={false}
                value={
                  defaultLang.value
                    ? defaultLang
                    : {
                        value: 'DE',
                        label: 'Germany',
                        imagePath:
                          'https://new2-test.s3.eu-central-1.amazonaws.com/CountryImages/1624619288278-small-7l3nyuz27uqm3o12tc951o.png',
                      }
                }
                onChange={(e) => {
                  changeLanguage(e);
                }}
                formatOptionLabel={formatOptionLabelLanguage}
                isOptionDisabled={(option) => option.isComingSoon === true}
              />
            </div>
            <div className='country-dropdown desktopView-dropdown'>
              <Select
                isSearchable={false}
                value={
                  defaultCoun.value
                    ? defaultCoun
                    : {
                        value: 'Germany',
                        imagePath: '/assets/images/logo-hori-germany.svg',
                        id: '60abb57856e33605140aafc0',
                        isoCode: 'DE',
                        languages: ['EN', 'DE'],
                        defaultLang: 'en',
                        isComingSoon: false,
                      }
                }
                formatOptionLabel={formatOptionLabel}
                options={countries}
                components={{ DropdownIndicator }}
                onChange={(e) => {
                  changeCountry(e);
                }}
                isOptionDisabled={(option) => option.isComingSoon === true}
              />
            </div>
          </Nav>
        </Navbar>
        <Navbar className='header-second' expand='lg'>
          <NavbarBrand href='/'>
            {defaultCoun && defaultCoun.horizontalImage ? (
              <img src={defaultCoun.horizontalImage} alt='Logo main' />
            ) : (
              <img src='/assets/images/new2only-logo.svg' />
            )}
          </NavbarBrand>
          <NavbarToggler onClick={toggle} />

          <Collapse isOpen={isOpenMobileMenu} navbar>
            <button
              className='btn menu-close-btn mobileView-element'
              onClick={toggle}
            >
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 311 311.077'>
                <path d='M16.035 311.078c-4.097 0-8.195-1.558-11.308-4.695-6.25-6.25-6.25-16.383 0-22.633L283.789 4.687c6.25-6.25 16.383-6.25 22.633 0s6.25 16.383 0 22.637L27.363 306.383a16.045 16.045 0 01-11.328 4.695zm0 0' />
                <path d='M295.117 311.078a15.879 15.879 0 01-11.308-4.695L4.727 27.324c-6.25-6.254-6.25-16.386 0-22.636s16.382-6.25 22.636 0L306.422 283.75c6.25 6.25 6.25 16.383 0 22.633-3.137 3.117-7.23 4.695-11.305 4.695zm0 0' />
              </svg>
            </button>
            <Nav className='overflow-auto ml-auto' navbar>
              <NavItem>
                <NavLink
                  className='appNav-link'
                  onClick={() => router.push('/')}
                  style={{ cursor: 'pointer' }}
                >
                  {getTranslationForKeys(
                    'home',
                    props.translateKeys,
                    defaultLang.value,
                    'Home'
                  )}
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink className='appNav-link' href='/aboutus'>
                  {getTranslationForKeys(
                    'about us',
                    props.translateKeys,
                    defaultLang.value,
                    'About us'
                  )}
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className='appNav-link'
                  style={{ cursor: 'pointer' }}
                  onClick={() => router.push('/#explore')}
                >
                  {getTranslationForKeys(
                    'explore',
                    props.translateKeys,
                    defaultLang.value,
                    'Explore'
                  )}
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink className='appNav-link' href='/helpcenter'>
                  {getTranslationForKeys(
                    'help center',
                    props.translateKeys,
                    defaultLang.value,
                    'Help center'
                  )}
                </NavLink>
              </NavItem>
              {loggedInUser && user ? (
                <></>
              ) : (
                <>
                  <NavItem className='auth-btn-wrapper  mobileView-element'>
                    <button
                      className='btn auth-btn btn-signin'
                      onClick={togglepop}
                    >
                      {getTranslationForKeys(
                        'sign in',
                        props.translateKeys,
                        defaultLang.value,
                        'Sign in'
                      )}
                    </button>
                  </NavItem>
                  <NavItem className='auth-btn-wrapper  mobileView-element'>
                    <button
                      className='btn auth-btn btn-signup'
                      onClick={togglesignuppop}
                    >
                      {getTranslationForKeys(
                        'sign up',
                        props.translateKeys,
                        defaultLang.value,
                        'Sign up'
                      )}
                    </button>
                  </NavItem>
                </>
              )}
            </Nav>
          </Collapse>
          <Nav className='main-actions-nav' navbar>
            <NavItem className='search-wrapper separater-right'>
              <button
                type='button'
                className={`navbar-toggler ${
                  isOpenMobileMenu ? 'menu-active' : ''
                }`}
                onClick={toggle}
              >
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 16'>
                  <path
                    fill='#F58634'
                    d='M0 1c0-.552.364-1 .813-1h24.375c.448 0 .812.448.812 1s-.364 1-.813 1H.813C.364 2 0 1.552 0 1zm25.188 5.781H.813c-.449 0-.813.448-.813 1s.364 1 .813 1h24.375c.448 0 .813-.448.813-1s-.365-1-.813-1zm-8.125 6.782H.813c-.449 0-.813.448-.813 1s.364 1 .813 1h16.25c.448 0 .813-.448.813-1s-.365-1-.813-1z'
                  />
                </svg>
              </button>
              <div className='site-search'>
                <div className='desktop-view-site-search'>
                  <input
                    type='text'
                    className='form-control serch-input'
                    placeholder={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    title={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    value={searchText}
                    onClick={() => {
                      setIsSearchBoxOpen(true);
                    }}
                    onFocus={onSearchkeyChange}
                    onChange={onSearchkeyChange}
                    onKeyUp={onKeyUpSearch}
                    // onClick={() => searchtoggle()}
                  />
                  {searchText && (
                    <button
                      className='btn serch-clear-btn'
                      onClick={() => clearSearch()}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 14 14'
                      >
                        <path
                          fill='#F58634'
                          d='M8.283 7l5.45 5.451a.906.906 0 11-1.282 1.283L7 8.282l-5.451 5.452a.906.906 0 11-1.283-1.283L5.717 7 .267 1.548A.906.906 0 111.548.266l5.45 5.451L12.452.266a.905.905 0 011.283 0 .906.906 0 010 1.282L8.283 7z'
                        />
                      </svg>
                    </button>
                  )}
                </div>
                <div className='mobile-view-site-search'>
                  <input
                    type='text'
                    className='form-control serch-input'
                    placeholder={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    title={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    value={searchText}
                    onClick={() => searchtoggle()}
                  />
                  {searchText && (
                    <button
                      className='btn serch-clear-btn'
                      onClick={() => clearSearch()}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 14 14'
                      >
                        <path
                          fill='#F58634'
                          d='M8.283 7l5.45 5.451a.906.906 0 11-1.282 1.283L7 8.282l-5.451 5.452a.906.906 0 11-1.283-1.283L5.717 7 .267 1.548A.906.906 0 111.548.266l5.45 5.451L12.452.266a.905.905 0 011.283 0 .906.906 0 010 1.282L8.283 7z'
                        />
                      </svg>
                    </button>
                  )}
                </div>
                {isSearchBoxOpen && searchText && (
                  <div ref={searchBoxRef} className='search-result-list-menu'>
                    {searchText.length > 2 ? (
                      <>
                        {isSearchLoading ? (
                          <Lottie
                            options={loaderAnimOptions}
                            height={100}
                            width={100}
                            isClickToPauseDisabled={true}
                          />
                        ) : searchResult.length > 0 ? (
                          <>
                            <h4 className='search-header'>
                              {getTranslationForKeys(
                                'search results',
                                props.translateKeys,
                                defaultLang.value,
                                'Search results'
                              )}
                            </h4>
                            <div className='search-result-list'>
                              {searchResult.map((article) => {
                                let badgeClass = '';
                                if (article.spaceCode === 'info-guide') {
                                  badgeClass = 'article-item';
                                } else if (article.spaceCode === 'videos') {
                                  badgeClass = 'video-item';
                                } else if (article.spaceCode === 'audios') {
                                  badgeClass = 'audio-item';
                                }
                                return (
                                  <div
                                    className={`slist-item ${badgeClass}`}
                                    onClick={() => {
                                      setIsSearchBoxOpen(false);
                                      router.push(
                                        `/${article.spaceCode}/${article.slug}`
                                      );
                                    }}
                                    key={article.slug}
                                  >
                                    <label className='item-lbl'>
                                      <span>
                                        {getSpaceNameFromSpaces(
                                          spaces,
                                          article.spaceCode,
                                          defaultLang.value,
                                          defaultCoun.isoCode
                                        )}
                                      </span>
                                    </label>
                                    <div className='item-data'>
                                      <h4 style={{ cursor: 'pointer' }}>
                                        <Highlighter
                                          highlightClassName='text-shighlight'
                                          searchWords={searchText.split(' ')}
                                          autoEscape={true}
                                          textToHighlight={
                                            article.articleDisplayTitle
                                          }
                                        />
                                      </h4>
                                      <p>
                                        {article.keywords.map((keyword) => {
                                          return (
                                            <a href='#' key={keyword}>
                                              <Highlighter
                                                highlightClassName='text-shighlight'
                                                searchWords={searchText.split(
                                                  ' '
                                                )}
                                                autoEscape={true}
                                                textToHighlight={keyword}
                                              />
                                            </a>
                                          );
                                        })}
                                      </p>
                                    </div>
                                    <span className='item-select'>
                                      {getTranslationForKeys(
                                        'select',
                                        props.translateKeys,
                                        defaultLang.value,
                                        'Select'
                                      )}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                            {searchResult.length === 4 && (
                              <div className='search-footer'>
                                <a href={`/search?q=${searchText}`}>
                                  {getTranslationForKeys(
                                    'see all results',
                                    props.translateKeys,
                                    defaultLang.value,
                                    'See all results'
                                  )}
                                </a>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className='search-nodata'>
                            <img
                              src='/assets/images/headerSearch-nodata-img.svg'
                              alt='Nodata Image'
                            />
                            <p>
                              {getTranslationForKeys(
                                'sorry no matching',
                                props.translateKeys,
                                defaultLang.value,
                                'Sorry, no matching data found for your Search'
                              )}
                            </p>
                            {/* <p>Sorry, no matching data found for your Search</p> */}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className='search-nodata'>
                        <img
                          src='/assets/images/headerSearch-nodata-img.svg'
                          alt='Nodata Image'
                        />
                        <p>
                          {getTranslationForKeys(
                            'search placeholder',
                            props.translateKeys,
                            defaultLang.value,
                            'Enter few words to Search'
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              {loggedInUser && user ? (
                <>
                  <div className='usermenu-dropdown mobileView-element'>
                    <button
                      className='auth-btn btn-signup btn btn-secondary'
                      style={
                        user.image.length
                          ? {
                              backgroundImage: `url(${user.image})`,
                            }
                          : {
                              backgroundImage:
                                "url('/assets/images/user_icon.png')",
                            }
                      }
                      onClick={() => UserMenuModeltoggle()}
                    ></button>
                  </div>
                </>
              ) : (
                <></>
              )}
            </NavItem>
            <NavItem className='bookmark-wrapper separater-right'>
              <NavLink
                className='btn app-btn-clear bookmark-btn'
                onClick={() => routeToBookmark()}
              >
                <img
                  src='/assets/images/icon-bookmark-blue.svg'
                  alt='Bookmark Icon'
                />
              </NavLink>
            </NavItem>
            <UncontrolledDropdown
              nav
              inNavbar
              className='alert-wrapper separater-right'
            >
              <DropdownToggle
                nav
                caret
                className='btn app-btn-clear alert-btn has-alert'
                disabled
              >
                <img
                  src='/assets/images/icon-alert-black.svg'
                  alt='Alert Icon'
                />
              </DropdownToggle>
              <DropdownMenu right>
                <DropdownItem>
                  {getTranslationForKeys(
                    'notification 1',
                    props.translateKeys,
                    defaultLang.value,
                    'Notification 1'
                  )}
                </DropdownItem>
                <DropdownItem>
                  {getTranslationForKeys(
                    'notification 2',
                    props.translateKeys,
                    defaultLang.value,
                    'Notification 2'
                  )}
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
            <NavItem className='mobileView-dropdown action-dropdowns contLan-dropdown'>
              <a
                onClick={() => contLanModaltoggle()}
                className='conLan-popup-btn'
              >
                <Icon.Globe size={25} />
              </a>
            </NavItem>
            <NavItem className='auth-btn-wrapper pl-0 desktopView-element'>
              {user && loggedInUser ? (
                <>
                  <div className='usermenu-dropdown'>
                    <Dropdown isOpen={dropdownOpen1} toggle={toggle1}>
                      <DropdownToggle className='auth-btn btn-signup'>
                        <h4 className='user-name'>
                          {user && user.firstName ? (
                            <>
                              <p>{user.firstName}</p>
                              <p>{user.lastName}</p>
                            </>
                          ) : (
                            ''
                          )}
                        </h4>
                        <div
                          className='user-img'
                          style={
                            user.image.length
                              ? {
                                  backgroundImage: `url(${user.image})`,
                                }
                              : {
                                  backgroundImage:
                                    "url('/assets/images/user_icon.png')",
                                }
                          }
                        ></div>
                      </DropdownToggle>
                      <DropdownMenu persist={true}>
                        <DropdownItem
                          onClick={() => togglemyProfileModel()}
                          title='View Profile'
                        >
                          {getTranslationForKeys(
                            'my profile',
                            props.translateKeys,
                            defaultLang.value,
                            'My Profile'
                          )}
                        </DropdownItem>
                        <DropdownItem onClick={() => toggleChangePassmodal()}>
                          {getTranslationForKeys(
                            'change password',
                            props.translateKeys,
                            defaultLang.value,
                            'Change Password'
                          )}
                        </DropdownItem>
                        {/* <DropdownItem>
                          {getTranslationForKeys(
                            'invite friends',
                            props.translateKeys,
                            defaultLang.value,
                            'Invite Friends'
                          )}
                        </DropdownItem> */}
                        <DropdownItem>
                          <a href='/helpcenter'>
                            {getTranslationForKeys(
                              'help center',
                              props.translateKeys,
                              defaultLang.value,
                              'Help Center'
                            )}
                          </a>
                        </DropdownItem>
                        <DropdownItem>
                          <a href='/termsconditions'>
                            {getTranslationForKeys(
                              'terms & conditions',
                              props.translateKeys,
                              defaultLang.value,
                              'Terms and Conditions'
                            )}
                          </a>
                        </DropdownItem>
                        <DropdownItem>
                          <a href='/imprintdetails'>
                            {getTranslationForKeys(
                              'imprint',
                              props.translateKeys,
                              defaultLang.value,
                              'Imprint'
                            )}
                          </a>
                        </DropdownItem>
                        <DropdownItem>
                          <a href='/privacypolicy'>
                            {getTranslationForKeys(
                              'privacy policy',
                              props.translateKeys,
                              defaultLang.value,
                              'Privacy Policy'
                            )}
                          </a>
                        </DropdownItem>
                        <DropdownItem onClick={() => signOut()}>
                          {getTranslationForKeys(
                            'sign out',
                            props.translateKeys,
                            defaultLang.value,
                            'Sign Out'
                          )}
                        </DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>
                </>
              ) : (
                <>
                  <button
                    className='btn auth-btn btn-signin'
                    onClick={togglepop}
                  >
                    {getTranslationForKeys(
                      'sign in',
                      props.translateKeys,
                      defaultLang.value,
                      'Sign in'
                    )}
                  </button>
                  <button
                    className='btn auth-btn btn-signup'
                    onClick={togglesignuppop}
                  >
                    {getTranslationForKeys(
                      'sign up',
                      props.translateKeys,
                      defaultLang.value,
                      'Sign up'
                    )}
                  </button>
                </>
              )}
            </NavItem>
          </Nav>
        </Navbar>
        {/* sign in modal start */}
        {signInModal ? (
          <SignIn toggle={signInModal} translateKeys={props.translateKeys} />
        ) : (
          <></>
        )}
        {/* sign in modal End */}
        {signUpModal ? (
          <SignUpModal
            toggle={signUpModal}
            translateKeys={props.translateKeys}
          />
        ) : (
          <></>
        )}{' '}
        {/* sign up modal End */}
        {/* change pass modal start */}
        {changePasswordModal && (
          <ChangePasswordModal
            toggle={changePasswordModal}
            translateKeys={props.translateKeys}
          />
        )}
        {/*change pass modal End */}
        {/* my profile modal start */}
        {myPorifleModal && (
          <MyProfileModal
            toggle={myPorifleModal}
            translateKeys={props.translateKeys}
          />
        )}
        {/*my profile modal End */}
        {/* reset pass modal start */}
        {resetModal ? (
          <ResetModal toggle={resetModal} translateKeys={props.translateKeys} />
        ) : (
          <></>
        )}
        {/* reset pass modal End */}
        {/* site search model*/}
        <Modal
          className='ct-popup-blk site-seMain-popup'
          isOpen={searchmodal}
          toggle={searchtoggle}
        >
          <ModalBody>
            <div className='site-search'>
              <div className='d-flex align-items-center main-site-search-app-wrap'>
                <div className='block-1'>
                  <button
                    className='btn back-btn d-flex align-items-center back-btn-main'
                    onClick={searchtoggle}
                  >
                    <Icon.ArrowLeft size='16' className='mr-25' />
                    <div className='ml-25'>
                      {' '}
                      {getTranslationForKeys(
                        'back',
                        props.translateKeys,
                        defaultLang.value,
                        'Back'
                      )}
                    </div>
                  </button>
                </div>
                <div className='block-2'>
                  <input
                    type='text'
                    className='form-control serch-input w-100'
                    placeholder={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    title={getTranslationForKeys(
                      'search placeholder',
                      props.translateKeys,
                      defaultLang.value,
                      'Enter few words to Search'
                    )}
                    value={searchText}
                    onClick={() => {
                      setIsSearchBoxOpen(true);
                    }}
                    onChange={onSearchkeyChange}
                    onKeyUp={onKeyUpSearch}
                    // onClick={() => searchtoggle()}
                  />
                  {searchText && (
                    <button
                      className='btn serch-clear-btn'
                      onClick={() => clearSearch()}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 14 14'
                      >
                        <path
                          fill='#F58634'
                          d='M8.283 7l5.45 5.451a.906.906 0 11-1.282 1.283L7 8.282l-5.451 5.452a.906.906 0 11-1.283-1.283L5.717 7 .267 1.548A.906.906 0 111.548.266l5.45 5.451L12.452.266a.905.905 0 011.283 0 .906.906 0 010 1.282L8.283 7z'
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              <div ref={searchBoxRef} className='search-result-list-menu'>
                {searchText.length > 2 ? (
                  <>
                    {isSearchLoading ? (
                      <Lottie
                        options={loaderAnimOptions}
                        height={100}
                        width={100}
                        isClickToPauseDisabled={true}
                      />
                    ) : searchResult.length > 0 ? (
                      <>
                        <h4 className='search-header'>
                          {getTranslationForKeys(
                            'search results',
                            props.translateKeys,
                            defaultLang.value,
                            'Search results'
                          )}
                        </h4>
                        <div className='search-result-list'>
                          {searchResult.map((article) => {
                            let badgeClass = '';
                            if (article.spaceCode === 'info-guide') {
                              badgeClass = 'article-item';
                            } else if (article.spaceCode === 'videos') {
                              badgeClass = 'video-item';
                            } else if (article.spaceCode === 'audios') {
                              badgeClass = 'audio-item';
                            }
                            return (
                              <div
                                className={`slist-item ${badgeClass}`}
                                onClick={() => {
                                  router.push(
                                    `/${article.spaceCode}/${article.slug}`
                                  );
                                }}
                                key={article.slug}
                              >
                                <label className='item-lbl'>
                                  <span>
                                    {getSpaceNameFromSpaces(
                                      spaces,
                                      article.spaceCode,
                                      defaultLang.value,
                                      defaultCoun.isoCode
                                    )}
                                  </span>
                                </label>
                                <div className='item-data'>
                                  <h4 style={{ cursor: 'pointer' }}>
                                    <Highlighter
                                      highlightClassName='text-shighlight'
                                      searchWords={searchText.split(' ')}
                                      autoEscape={true}
                                      textToHighlight={
                                        article.articleDisplayTitle
                                      }
                                    />
                                  </h4>
                                  <p>
                                    {article.keywords.map((keyword) => {
                                      return (
                                        <a href='#' key={keyword}>
                                          <Highlighter
                                            highlightClassName='text-shighlight'
                                            searchWords={searchText.split(' ')}
                                            autoEscape={true}
                                            textToHighlight={keyword}
                                          />
                                        </a>
                                      );
                                    })}
                                  </p>
                                </div>
                                <span className='item-select'>
                                  {getTranslationForKeys(
                                    'select',
                                    props.translateKeys,
                                    defaultLang.value,
                                    'Select'
                                  )}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        {searchResult.length === 4 && (
                          <div className='search-footer'>
                            <a href={`/search?q=${searchText}`}>
                              {getTranslationForKeys(
                                'see all results',
                                props.translateKeys,
                                defaultLang.value,
                                'See all results'
                              )}
                            </a>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className='search-nodata'>
                        <img
                          src='/assets/images/headerSearch-nodata-img.svg'
                          alt='Nodata Image'
                        />
                        <p>
                          {getTranslationForKeys(
                            'sorry no matching',
                            props.translateKeys,
                            defaultLang.value,
                            'Sorry, no matching data found for your Search'
                          )}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className='search-nodata'>
                    <img
                      src='/assets/images/headerSearch-nodata-img.svg'
                      alt='Nodata Image'
                    />
                    <p>
                      {getTranslationForKeys(
                        'search placeholder',
                        props.translateKeys,
                        defaultLang.value,
                        'Enter few words to Search'
                      )}
                    </p>
                  </div>
                )}
              </div>
              <div className='footer-btn-box'>
                <button
                  className='btn back-btn d-flex align-items-center btn-block w-100 save-btn'
                  onClick={searchtoggle}
                >
                  {getTranslationForKeys(
                    'save',
                    props.translateKeys,
                    defaultLang.value,
                    'Save'
                  )}
                </button>
              </div>
            </div>
          </ModalBody>
        </Modal>
        {/* site search model*/}
        {/* contry language model*/}
        <Modal
          className='ct-popup-blk select-contLan-popup'
          isOpen={contLanModal}
          toggle={contLanModaltoggle}
        >
          <ModalBody>
            <div className='site-search'>
              <div className='d-flex align-items-center main-site-search-app-wrap'>
                <div className='block-1'>
                  <button
                    className='btn back-btn d-flex align-items-center back-btn-main'
                    onClick={contLanModaltoggle}
                  >
                    <Icon.ArrowLeft size='16' className='mr-25' />
                    <div className='ml-25'>
                      {' '}
                      {getTranslationForKeys(
                        'back',
                        props.translateKeys,
                        defaultLang.value,
                        'Back'
                      )}
                    </div>
                  </button>
                </div>
              </div>
              <div className='form-group'>
                <h5 className='ctrl-title'>
                  {getTranslationForKeys(
                    'select country',
                    props.translateKeys,
                    defaultLang.value,
                    'Select Country'
                  )}
                </h5>
                <div className='country-dropdown'>
                  <Select
                    formatOptionLabel={formatOptionLabel}
                    options={countries}
                    components={{ DropdownIndicator }}
                    onChange={(e) => changeCountry(e)}
                    isSearchable={false}
                    value={
                      defaultCoun.value
                        ? defaultCoun
                        : {
                            value: 'Germany',
                            imagePath:
                              'https://new2-test.s3.eu-central-1.amazonaws.com/CountryImages/1622813173910-hydilq3b9m5hw2jahxre8.png',
                            id: '60abb57856e33605140aafc0',
                            isoCode: 'DE',
                            languages: ['EN', 'DE'],
                            defaultLang: 'en',
                          }
                    }
                    isOptionDisabled={(option) => option.isComingSoon === true}
                  />
                </div>
              </div>
              <div className='form-group'>
                <h5 className='ctrl-title'>
                  {getTranslationForKeys(
                    'select language',
                    props.translateKeys,
                    defaultLang.value,
                    'Select Language'
                  )}
                </h5>
                <div className='language-dropdown mr-0 d-flex align-items-center'>
                  <Select
                    options={languages}
                    blurInputOnSelect
                    className='flex-fill'
                    components={{ DropdownIndicator }}
                    isSearchable={false}
                    value={
                      defaultLang.value
                        ? defaultLang
                        : {
                            value: 'DE',
                            label: 'Germany',
                            imagePath:
                              'https://new2-test.s3.eu-central-1.amazonaws.com/CountryImages/1624619288278-small-7l3nyuz27uqm3o12tc951o.png',
                          }
                    }
                    onChange={(e) => {
                      changeLanguage(e);
                    }}
                    formatOptionLabel={formatOptionLabelLanguage}
                    isOptionDisabled={(option) => option.isComingSoon === true}
                  />
                </div>
              </div>

              <div className='footer-btn-box'>
                <button
                  className='btn back-btn d-flex align-items-center btn-block w-100 save-btn'
                  onClick={contLanModaltoggle}
                >
                  {getTranslationForKeys(
                    'save',
                    props.translateKeys,
                    defaultLang.value,
                    'Save'
                  )}
                </button>
              </div>
            </div>
          </ModalBody>
        </Modal>
        {/* contry language model*/}
        {/* site search model*/}
        <Modal
          className='ct-popup-blk usermenu-popup'
          isOpen={UserMenumodal}
          toggle={UserMenuModeltoggle}
        >
          <ModalBody>
            <div className='site-search'>
              <div className='d-flex align-items-center main-site-search-app-wrap'>
                <div className='block-1'>
                  <button
                    className='btn back-btn d-flex align-items-center back-btn-main'
                    onClick={UserMenuModeltoggle}
                  >
                    <Icon.ArrowLeft size='16' className='mr-25' />
                    <div className='ml-25'>
                      {' '}
                      {getTranslationForKeys(
                        'back',
                        props.translateKeys,
                        defaultLang.value,
                        'Back'
                      )}
                    </div>
                  </button>
                </div>
              </div>

              <div className='user-info-block'>
                <div
                  className='user-img'
                  style={
                    user && user.image.length
                      ? {
                          backgroundImage: `url(${user.image})`,
                        }
                      : {
                          backgroundImage:
                            "url('/assets/images/user_icon.png')",
                        }
                  }
                ></div>
                <h4 className='user-name'>
                  {user && user.firstName
                    ? user.firstName + ' ' + user.lastName
                    : ''}
                </h4>
              </div>
              <nav className='user-nav'>
                <a
                  href='#'
                  onClick={() => togglemyProfileModel()}
                  title='View Profile'
                >
                  {getTranslationForKeys(
                    'my profile',
                    props.translateKeys,
                    defaultLang.value,
                    'My Profile'
                  )}
                </a>
                <a href='#' onClick={() => toggleChangePassmodal()}>
                  {getTranslationForKeys(
                    'change password',
                    props.translateKeys,
                    defaultLang.value,
                    'Change Password'
                  )}
                </a>
                {/* <a href='#'>
                  {' '}
                  {getTranslationForKeys(
                    'invite friends',
                    props.translateKeys,
                    defaultLang.value,
                    'Invite Friends'
                  )}
                </a> */}
                <a href='/helpcenter'>
                  {getTranslationForKeys(
                    'help center',
                    props.translateKeys,
                    defaultLang.value,
                    'Help Center'
                  )}
                </a>
                <a href='/termsconditions'>
                  {getTranslationForKeys(
                    'terms & conditions',
                    props.translateKeys,
                    defaultLang.value,
                    'Terms and Conditions'
                  )}
                </a>
                <a href='/imprintdetails'>
                  {getTranslationForKeys(
                    'imprint',
                    props.translateKeys,
                    defaultLang.value,
                    'Imprint'
                  )}
                </a>
                <a href='/privacypolicy'>
                  {getTranslationForKeys(
                    'privacy policy',
                    props.translateKeys,
                    defaultLang.value,
                    'Privacy Policy'
                  )}
                </a>
                <a href='#' onClick={() => signOut()}>
                  {' '}
                  {getTranslationForKeys(
                    'sign out',
                    props.translateKeys,
                    defaultLang.value,
                    'Sign Out'
                  )}{' '}
                </a>
              </nav>
            </div>
          </ModalBody>
        </Modal>
        {/* site search model*/}
      </header>
    </Headroom>
  );
}
