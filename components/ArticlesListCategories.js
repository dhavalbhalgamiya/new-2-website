import React, { useState, useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import Lottie from 'react-lottie';
import loaderAnim from '../assets/data/loader-anim';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import SVG from '../components/Svg';
import classnames from 'classnames';
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Collapse,
  Card,
  CardBody,
} from 'reactstrap';
import Slider from 'react-slick';
import * as Icon from 'react-feather';
import { useRouter } from 'next/router';

import 'react-light-accordion/demo/css/index.css';

import { sortingOptions } from '../constants/sortingOptions';
import { getArticles } from '../redux/actions/category/index';
import ArticlesListCategoriesInnerList from './ArticlesListCategoriesInnerList';
import Pagination from '../components/Pagination';
import {
  getTranslationForKeys,
  getTranslationForSorting,
} from '../constants/util';
function SliderNextArrow(props) {
  const { className, style, onClick, index, subCategories } = props;

  if (index + 2 !== subCategories.length && subCategories.length > 3) {
    return (
      <button onClick={onClick} className='cust-slider-btn next-btn'>
        <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 14 24'>
          <path
            fill='#fff'
            d='M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z'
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
      <button onClick={onClick} className='cust-slider-btn prev-btn'>
        <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 14 24'>
          <path
            fill='#fff'
            d='M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z'
          />
        </svg>
      </button>
    );
  } else {
    return <></>;
  }
}

export default function ArticlesListCategories({ translateKeys }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const defaultCategory = useSelector(
    (state) => state.categoriesReducer.defaultCategory
  );
  const articlesRes = useSelector((state) => state.categoriesReducer.articles);

  const [loading, setLoading] = useState(true);
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const l1List = useSelector((store) => store.categoriesReducer.l1List);
  const selectedL1 = useSelector((store) => store.categoriesReducer.selectedL1);
  const l2List = useSelector((store) => store.categoriesReducer.l2List);
  const selectedL2 = useSelector((store) => store.categoriesReducer.selectedL2);
  const categoryIndex = useSelector(
    (state) => state.categoriesReducer.categoryIndex
  );
  const likeAction = useSelector((state) => state.countsReducer.like);
  const bookmarkAction = useSelector((state) => state.countsReducer.bookmark);
  const categoryId = useSelector((state) => state.categoriesReducer.categoryId);
  const dispatch = useDispatch();
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [total, setTotal] = useState(0);

  const [activeTabArticle, setActiveTabArticle] = useState('articleTab0');
  const [selectedAllL1, setSelectedAllL1] = useState(false);
  const [selectedAllL2, setSelectedAllL2] = useState(false);
  const [currentL2, setCurrentL2] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleFilter = () => setDropdownOpen((prevState) => !prevState);
  const [lastClicked, setLastClicked] = useState({
    label: 'Newest First',
    value: 'NewestFirst',
  });

  const [mobileSortingModel, setmobileSortingModel] = useState(false);
  const toggleMobileSortingModel = () =>
    setmobileSortingModel(!mobileSortingModel);

  const [activeTabArticleMobile, setActiveTabArticleMobile] = useState(
    'articleTabMobile0'
  );

  const toggleTabMobile = (tab) => {
    if (activeTabArticleMobile !== tab) setActiveTabArticleMobile(tab);
  };

  const [isOpenMobileNavAcc, setIsOpenMobileNavAcc] = useState(false);
  const [statusMobileNavAcc, setStatusMobileNavAcc] = useState('Closed');
  const [currentL1, setCurrentL1] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [listLoading, setListLoading] = useState(false);
  const [category, setCategory] = useState(null);
  const onExited = (l) => {
    setStatusMobileNavAcc('Closed');
  };
  const onEntered = (l) => {
    setStatusMobileNavAcc('Opened');
    setCurrentL1(l);
  };

  const toggle = (tab, value) => {
    setPage(1);
    setListLoading(true);

    if (activeTabArticle !== tab) setActiveTabArticle(tab);
    setCurrentL1(value);
    if (value.id) {
      setSelectedAllL1(false);
    }
    dispatch({ type: 'SET_CATEGORY_ID', data: value.id });

    dispatch({ type: 'SET_L1', data: value });

    dispatch({ type: 'SET_L2_LIST', data: value.child });

    let filteredCategories = value.child.map((c) => {
      let name = c.name;

      for (let i = 0; i < c.translation.length; i++) {
        if (
          defaultLang.value === c.translation[i].lang &&
          c.translation[i].value.length > 0
        ) {
          name = c.translation[i].value;
        }
      }
      return { ...c, name: name };
    });

    setSubCategories(filteredCategories);
    setActiveTabArticleSub('articleTabsub0');
    dispatch({ type: 'SET_L2', data: { all: true } });
    setListLoading(false);
  };

  const toggleToAll = async (tab) => {
    setPage(1);
    setListLoading(true);
    if (activeTabArticle !== tab) setActiveTabArticle(tab);
    setSelectedAllL1(true);
    setSelectedAllL2(true);
    dispatch({ type: 'SET_CATEGORY_ID', data: defaultCategory.id });

    dispatch({ type: 'SET_L1', data: { all: true } });
    let filteredL2 = [];

    defaultCategory.child.map((c) => {
      if (c.child.length) {
        for (let i = 0; i < c.child.length; i++) {
          filteredL2.push(c.child[i]);
        }
      }
    });
    let filteredCategories = filteredL2.map((c) => {
      let name = c.name;

      for (let i = 0; i < c.translation.length; i++) {
        if (
          defaultLang.value === c.translation[i].lang &&
          c.translation[i].value.length > 0
        ) {
          name = c.translation[i].value;
        }
      }
      return { ...c, name: name };
    });

    setSubCategories(filteredCategories);
    dispatch({ type: 'SET_L2_LIST', data: filteredL2 });
    dispatch({ type: 'SET_L2', data: { all: true } });
    setListLoading(false);
  };
  const mobileToggleAll = async () => {
    setPage(1);
    setListLoading(true);
    toggleTabMobile('articleTabMobile0');
    dispatch({ type: 'SET_CATEGORY_ID', data: defaultCategory.id });
    setSelectedAllL1(true);
    setCurrentL1({ all: true });
    dispatch({ type: 'SET_L1', data: { all: true } });
    setMobileviewSideNav(!mobileviewSideNav);
    let filteredL2 = [];

    defaultCategory.child.map((c) => {
      if (c.child.length) {
        for (let i = 0; i < c.child.length; i++) {
          filteredL2.push(c.child[i]);
        }
      }
    });
    let filteredCategories = filteredL2.map((c) => {
      let name = c.name;

      for (let i = 0; i < c.translation.length; i++) {
        if (
          defaultLang.value === c.translation[i].lang &&
          c.translation[i].value.length > 0
        ) {
          name = c.translation[i].value;
        }
      }
      return { ...c, name: name };
    });

    setSubCategories(filteredCategories);
    dispatch({ type: 'SET_L2_LIST', data: filteredL2 });
    dispatch({ type: 'SET_L2', data: { all: true } });
    setListLoading(false);
  };
  const mobileSubAll = async () => {
    setPage(1);
    setListLoading(true);
    setSelectedAllL2(!selectedAllL2);
    toggleTabMobile('articleTabMobileAll');
    dispatch({ type: 'SET_L2', data: { all: true } });

    dispatch({ type: 'SET_CATEGORY_ID', data: currentL1.id });

    setMobileviewSideNav(!mobileviewSideNav);
    setListLoading(false);
  };
  const [activeTabArticleSub, setActiveTabArticleSub] = useState(
    'articleTabsub0'
  );
  const [mobileviewSideNav, setMobileviewSideNav] = useState(false);
  const [lang, setLang] = useState(null);
  const [mobileviewListSortSideNav, setMobileviewListSortSideNav] = useState(
    false
  );

  const toggleSub = async (tab, value) => {
    setPage(1);
    setListLoading(true);
    if (activeTabArticleSub !== tab) setActiveTabArticleSub(tab);

    setSelectedAllL1(false);
    dispatch({ type: 'SET_L2', data: value });
    if (value.id) {
      dispatch({ type: 'SET_CATEGORY_ID', data: value.id });
    } else {
      dispatch({ type: 'SET_CATEGORY_ID', data: currentL1.id });
    }
    setListLoading(false);
  };

  const mobileToggle = (value, index) => {
    setPage(1);
    setLoading(true);
    setSelectedAllL2(false);
    dispatch({ type: 'SET_CATEGORY_ID', data: value.id });

    toggleTabMobile(`articleTabMobile${index + 1}`);
    setCurrentL2(value);
    dispatch({ type: 'SET_L2', data: value });
    setMobileviewSideNav(!mobileviewSideNav);
    setLoading(false);
  };
  const toggleNavAcc = (value) => {
    if (currentL1) {
      if (currentL1.id === value.id) {
        setIsOpenMobileNavAcc(false);
      } else {
        setIsOpenMobileNavAcc(true);
      }
    } else {
      setIsOpenMobileNavAcc(true);
    }

    toggleTabMobile(`articleTabMobileAll`);

    setLoading(true);
    dispatch({ type: 'SET_CATEGORY_ID', data: value.id });

    dispatch({ type: 'SET_L1', data: value });

    dispatch({ type: 'SET_L2_LIST', data: value.child });
    if (value.child.length == 0) {
      setMobileviewSideNav(!mobileviewSideNav);
    }
    let filteredCategories = value.child.map((c) => {
      let name = c.name;

      for (let i = 0; i < c.translation.length; i++) {
        if (
          defaultLang.value === c.translation[i].lang &&
          c.translation[i].value.length > 0
        ) {
          name = c.translation[i].value;
        }
      }
      return { ...c, name: name };
    });

    setSubCategories(filteredCategories);
    dispatch({ type: 'SET_L2', data: { all: true } });
    setSelectedAllL1(false);
    setLoading(false);
  };
  const setSorting = (e) => {
    setListLoading(true);
    setLastClicked({ label: e.label, value: e.value });
    if (defaultLang.value) {
      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        space: 'info-guide',
        categoryId: categoryId,
        allFlag: true,
        web: true,
        page: page,
        limit: limit,
        sort: e.value,
      };
      dispatch(getArticles(data));
    }
    toggleFilter();
    setListLoading(false);
  };
  useEffect(() => {
    if (articlesRes.all) {
      setTotal(articlesRes.all.count);
    }
  }, [articlesRes]);

  useEffect(() => {
    setLoading(true);

    async function fetchCategories() {
      setCurrentL1(selectedL1);

      if (selectedL1 && selectedL1.all) {
        setSelectedAllL1(true);
        setActiveTabArticle('articleTab0');
        setActiveTabArticleMobile('articleTabMobile0');
        setActiveTabArticleSub('articleTabsub0');
      }
      // if (selectedL2 && selectedL2.all) {
      //   setActiveTabArticleMobile('articleTabMobile0');
      //   setActiveTabArticleSub('articleTabsub0');
      // }
      if (l1List) {
        let filteredCategories = await l1List.map((c, index) => {
          let name = c.name;
          if (selectedL1.id && selectedL1.id === c.id) {
            setCurrentL1(c);
            setActiveTabArticle(`articleTab${index + 1}`);
          }
          for (let i = 0; i < c.translation.length; i++) {
            if (
              defaultLang.value === c.translation[i].lang &&
              c.translation[i].value.length > 0
            ) {
              name = c.translation[i].value;
            }
          }
          let filteredSubCategories = c.child.map((c) => {
            let name = c.name;

            for (let i = 0; i < c.translation.length; i++) {
              if (
                defaultLang.value === c.translation[i].lang &&
                c.translation[i].value.length > 0
              ) {
                name = c.translation[i].value;
              }
            }

            return { ...c, name: name };
          });

          return { ...c, name: name, child: filteredSubCategories };
        });

        setCategories(filteredCategories);
      }
      if (l2List) {
        let filteredCategories = await l2List.map((c, index) => {
          let name = c.name;
          if (selectedL2.id && selectedL2.id === c.id) {
            setCurrentL2(c);
            setActiveTabArticleMobile(`articleTabMobile${index + 1}`);
            setActiveTabArticleSub(`articleTabsub${index + 1}`);
          }
          for (let i = 0; i < c.translation.length; i++) {
            if (
              defaultLang.value === c.translation[i].lang &&
              c.translation[i].value.length > 0
            ) {
              name = c.translation[i].value;
            }
          }
          return { ...c, name: name };
        });

        setSubCategories(filteredCategories);
      }
    }
    fetchCategories();

    setLoading(false);
  }, [
    defaultCategory,
    defaultLang,
    defaultCoun,
    // categoryIndex,
    // defaultSpace,
    categoryId,
    l1List,
    selectedL1,
    selectedL2,
  ]);

  const apiCall = async () => {
    async function fetchArticles() {
      let language = JSON.parse(localStorage.getItem('languageData'));

      if (
        defaultLang.value &&
        categoryId &&
        language.value &&
        (category !== categoryId || language.value !== lang) &&
        !loading &&
        !listLoading
      ) {
        let pageToSend = page;
        if (category !== categoryId) {
          setPage(1);
          pageToSend = 1;
        }

        setListLoading(true);
        setCategory(categoryId);
        setLang(defaultLang.value);
        let data = {
          lang: defaultLang.value,
          country: defaultCoun.isoCode,
          space: 'info-guide',
          categoryId: categoryId,
          allFlag: true,
          web: true,
          page: pageToSend,
          limit: limit,
          sort: lastClicked.value,
        };

        await dispatch(getArticles(data));

        setListLoading(false);
      }
    }
    await fetchArticles();
  };

  useEffect(() => {
    apiCall();
  }, [defaultLang, selectedL1, selectedL2, categoryId]);
  const pagination = async (page) => {
    setPage(page);
    setListLoading(true);

    let data = {
      lang: defaultLang.value,
      country: defaultCoun.isoCode,
      space: 'info-guide',
      categoryId: categoryId,
      allFlag: true,
      web: true,
      page: page,
      limit: limit,
      sort: lastClicked.value,
    };

    await dispatch(getArticles(data));

    setListLoading(false);
  };
  const backNext = async (action) => {
    if (action === 'm' && page > 1) {
      setListLoading(true);

      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        space: 'info-guide',
        categoryId: categoryId,
        allFlag: true,
        web: true,
        page: page - 1,
        limit: limit,
        sort: lastClicked.value,
      };

      await dispatch(getArticles(data));
      setPage(page - 1);

      setListLoading(false);
    } else if (action === 'p' && page * 1 < total) {
      setListLoading(true);

      let data = {
        lang: defaultLang.value,
        country: defaultCoun.isoCode,
        space: 'info-guide',
        categoryId: categoryId,
        allFlag: true,
        web: true,
        page: page + 1,
        limit: limit,
        sort: lastClicked.value,
      };

      await dispatch(getArticles(data));

      setPage(page + 1);
      setListLoading(false);
    }
  };

  var settings = {
    className: 'center',
    centerMode: false,
    infinite: false,
    centerPadding: '0px',
    slidesToShow: 1,
    slidesToScroll: 1,
    speed: 500,
    variableWidth: true,
    dots: false,
    nextArrow: <SliderNextArrow index={index} subCategories={subCategories} />,
    prevArrow: <SliderPrevArrow index={index} />,
    beforeChange: (index, newIndex) => {
      setIndex(newIndex);
    },
  };

  const loaderAnimOptions = {
    loop: true,
    autoplay: true,
    animationData: loaderAnim,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return (
    <>
      <section className='ArticlesListCate-section common-pad position-relative'>
        {loading ? (
          <div className='section-app-loader' style={{ top: '200px' }}>
            <Lottie
              options={loaderAnimOptions}
              height={200}
              width={200}
              isClickToPauseDisabled={true}
            />
          </div>
        ) : (
          <div className='ArticlesListCate-container unselectable'>
            <div className='inner-wrapper-listing d-flex desktopView-listing'>
              <div className='side-nav'>
                <Nav tabs className='app-tabv-nav flex-column'>
                  {categories.length > 0 ? (
                    <NavItem>
                      <NavLink
                        className={`${
                          activeTabArticle === 'articleTab0' && selectedAllL1
                            ? 'active'
                            : ''
                        }`}
                        onClick={() => {
                          toggleToAll('articleTab0');
                        }}
                      >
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
                            translateKeys,
                            defaultLang.value,
                            'All'
                          )}
                        </span>
                      </NavLink>
                    </NavItem>
                  ) : null}

                  {categories.map((c, index) => {
                    return (
                      <NavItem key={c.id}>
                        <NavLink
                          className={classnames({
                            active:
                              activeTabArticle === `articleTab${index + 1}`,
                          })}
                          onClick={() => {
                            toggle(`articleTab${index + 1}`, c);
                          }}
                        >
                          <div className='icon-box'>
                            <SVG url={c.iconImage} />
                          </div>
                          <span>{c.name}</span>
                        </NavLink>
                      </NavItem>
                    );
                  })}
                </Nav>
                <div className='app-download-link-box '>
                  <h2 className='common-header'>
                    {getTranslationForKeys(
                      'new2 apps',
                      translateKeys,
                      defaultLang.value,
                      'New2 Apps'
                    )}
                  </h2>
                  <div className='btn-box'>
                    <a className='app-btn-clear app-download-btn appstore-btn'></a>
                    <a className='app-btn-clear app-download-btn playstore-btn'></a>
                  </div>
                </div>
                <div className='adds-vcontainer desktop-view'>
                  <img
                    src='/assets/images/add-img1.png'
                    alt='vertical add'
                    className='mobileView-img'
                  />
                  <img
                    src='/assets/images/add-vertical.png'
                    alt='vertical add'
                    className='desktopView-img'
                  />
                </div>
              </div>
              <div className='sideNav-content flex-fill'>
                <TabContent activeTab={activeTabArticle}>
                  <TabPane tabId='articleTab0'>
                    <div className='slider-tabs app-tabh-nav'>
                      {subCategories.length > 0 && !selectedAllL1 ? (
                        <Slider {...settings}>
                          <div className='slider-item'>
                            <NavItem>
                              <NavLink
                                className={`${
                                  activeTabArticleSub === 'articleTabsub0' &&
                                  selectedL2 &&
                                  selectedL2.all
                                    ? 'active'
                                    : ''
                                }`}
                                onClick={() => {
                                  toggleSub('articleTabsub0', { all: true });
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
                                      translateKeys,
                                      defaultLang.value,
                                      'All'
                                    )}
                                  </span>
                                </div>
                              </NavLink>
                            </NavItem>
                          </div>

                          {subCategories.map((s, index) => {
                            return (
                              <div className='slider-item' key={s.id}>
                                <NavItem>
                                  <NavLink
                                    className={classnames({
                                      active:
                                        activeTabArticleSub ===
                                        `articleTabsub${index + 1}`,
                                    })}
                                    onClick={() => {
                                      toggleSub(`articleTabsub${index + 1}`, s);
                                    }}
                                  >
                                    <div className='inner-wrapper'>
                                      <div className='icon-box'>
                                        <SVG url={s.iconImage} />
                                      </div>
                                      <span>{s.name}</span>
                                    </div>
                                  </NavLink>
                                </NavItem>
                              </div>
                            );
                          })}
                        </Slider>
                      ) : null}
                    </div>

                    <TabContent activeTab={activeTabArticleSub}>
                      <TabPane tabId='articleTabsub0'>
                        <div className='d-flex'>
                          <div className='filter-dropdown ml-auto mb-4'>
                            <Dropdown
                              isOpen={dropdownOpen}
                              toggle={toggleFilter}
                            >
                              <DropdownToggle className='mt-2'>
                                <label>
                                  {getTranslationForKeys(
                                    'sorting',
                                    translateKeys,
                                    defaultLang.value,
                                    'Sorting'
                                  )}{' '}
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
                                    <DropdownItem
                                      onClick={() => setSorting(o)}
                                      key={o.value}
                                    >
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
                        </div>

                        <ArticlesListCategoriesInnerList
                          sorting={lastClicked}
                          loading={listLoading || loading ? true : false}
                          translateKeys={translateKeys}
                        />

                        <Pagination
                          total={total}
                          currentPage={page}
                          pagination={pagination}
                          backNext={backNext}
                          translateKeys={translateKeys}
                        />
                      </TabPane>
                      {subCategories.map((s, index) => {
                        return (
                          <TabPane
                            tabId={`articleTabsub${index + 1}`}
                            key={s.id}
                          >
                            <div className='d-flex'>
                              <div className='filter-dropdown ml-auto mb-4'>
                                <Dropdown
                                  isOpen={dropdownOpen}
                                  toggle={toggleFilter}
                                >
                                  <DropdownToggle className='mt-2'>
                                    <label>
                                      {getTranslationForKeys(
                                        'sorting',
                                        translateKeys,
                                        defaultLang.value,
                                        'Sorting'
                                      )}{' '}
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
                                        <DropdownItem
                                          onClick={() => setSorting(o)}
                                          key={o.value}
                                        >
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
                            </div>

                            <ArticlesListCategoriesInnerList
                              sorting={lastClicked}
                              loading={listLoading || loading ? true : false}
                              translateKeys={translateKeys}
                            />

                            <Pagination
                              total={total}
                              currentPage={page}
                              pagination={pagination}
                              backNext={backNext}
                              translateKeys={translateKeys}
                            />
                          </TabPane>
                        );
                      })}
                    </TabContent>
                  </TabPane>
                  {categories.map((c, index) => {
                    return (
                      <TabPane tabId={`articleTab${index + 1}`} key={c.id}>
                        <div className='slider-tabs app-tabh-nav'>
                          {subCategories.length > 0 && !selectedAllL1 ? (
                            <Slider {...settings}>
                              <div className='slider-item'>
                                <NavItem>
                                  <NavLink
                                    className={`${
                                      activeTabArticleSub ===
                                        'articleTabsub0' &&
                                      selectedL2 &&
                                      selectedL2.all
                                        ? 'active'
                                        : ''
                                    }`}
                                    onClick={() => {
                                      toggleSub('articleTabsub0', {
                                        all: true,
                                      });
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
                                          translateKeys,
                                          defaultLang.value,
                                          'All'
                                        )}
                                      </span>
                                    </div>
                                  </NavLink>
                                </NavItem>
                              </div>

                              {subCategories.map((s, index) => {
                                return (
                                  <div className='slider-item' key={s.id}>
                                    <NavItem>
                                      <NavLink
                                        className={classnames({
                                          active:
                                            activeTabArticleSub ===
                                            `articleTabsub${index + 1}`,
                                        })}
                                        onClick={() => {
                                          toggleSub(
                                            `articleTabsub${index + 1}`,
                                            s
                                          );
                                        }}
                                      >
                                        <div className='inner-wrapper'>
                                          <div className='icon-box'>
                                            <SVG url={s.iconImage} />
                                          </div>
                                          <span>{s.name}</span>
                                        </div>
                                      </NavLink>
                                    </NavItem>
                                  </div>
                                );
                              })}
                            </Slider>
                          ) : null}
                        </div>

                        <TabContent activeTab={activeTabArticleSub}>
                          <TabPane tabId='articleTabsub0'>
                            <div className='d-flex'>
                              <div className='filter-dropdown ml-auto mb-4'>
                                <Dropdown
                                  isOpen={dropdownOpen}
                                  toggle={toggleFilter}
                                >
                                  <DropdownToggle className='mt-2'>
                                    <label>
                                      {getTranslationForKeys(
                                        'sorting',
                                        translateKeys,
                                        defaultLang.value,
                                        'Sorting'
                                      )}{' '}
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
                                        <DropdownItem
                                          onClick={() => setSorting(o)}
                                          key={o.value}
                                        >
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
                            </div>

                            <ArticlesListCategoriesInnerList
                              sorting={lastClicked}
                              loading={listLoading || loading ? true : false}
                              translateKeys={translateKeys}
                            />
                            {/* )} */}
                            <Pagination
                              total={total}
                              currentPage={page}
                              pagination={pagination}
                              backNext={backNext}
                              translateKeys={translateKeys}
                            />
                          </TabPane>
                          {subCategories.length ? (
                            subCategories.map((s, index) => {
                              return (
                                <TabPane
                                  tabId={`articleTabsub${index + 1}`}
                                  key={s.id}
                                >
                                  <div className='d-flex'>
                                    <div className='filter-dropdown ml-auto mb-4'>
                                      <Dropdown
                                        isOpen={dropdownOpen}
                                        toggle={toggleFilter}
                                      >
                                        <DropdownToggle className='mt-2'>
                                          <label>
                                            {getTranslationForKeys(
                                              'sorting',
                                              translateKeys,
                                              defaultLang.value,
                                              'Sorting'
                                            )}{' '}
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
                                              <DropdownItem
                                                onClick={() => setSorting(o)}
                                                key={o.value}
                                              >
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
                                  </div>

                                  <ArticlesListCategoriesInnerList
                                    sorting={lastClicked}
                                    loading={
                                      listLoading || loading ? true : false
                                    }
                                    translateKeys={translateKeys}
                                  />

                                  <Pagination
                                    total={total}
                                    currentPage={page}
                                    pagination={pagination}
                                    backNext={backNext}
                                    translateKeys={translateKeys}
                                  />
                                </TabPane>
                              );
                            })
                          ) : (
                            <></>
                          )}
                        </TabContent>
                      </TabPane>
                    );
                  })}
                </TabContent>
              </div>
            </div>
            <div className='mobileView-listing'>
              <div className='d-flex'>
                <button
                  className='btn selected-tab flex-fill'
                  onClick={() => setMobileviewSideNav(!mobileviewSideNav)}
                >
                  <div className='tab-icon'>
                    {currentL1 && currentL1.iconImage ? (
                      <SVG url={currentL1.iconImage} />
                    ) : (
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 30 30'
                      >
                        <defs>
                          <path id='a' d='M0 0h30v30H0z' />
                        </defs>
                        <path
                          fill='#F58634'
                          d='M28.882 14.042H1.118A1.12 1.12 0 000 15.161v8.578a1.12 1.12 0 001.118 1.119h1.657l-.741 2.717a.686.686 0 001.323.361l.839-3.078h21.607l.839 3.078a.686.686 0 001.323-.361l-.741-2.717h1.657a1.12 1.12 0 001.118-1.119v-8.578a1.119 1.119 0 00-1.117-1.119zm-12.851 6.094h-2.062a.687.687 0 010-1.373h2.062a.686.686 0 010 1.373zM28.882 1.56H1.118C.501 1.56 0 2.061 0 2.678v8.578a1.12 1.12 0 001.118 1.118h27.764A1.12 1.12 0 0030 11.256V2.678a1.12 1.12 0 00-1.118-1.118zM16.031 7.652h-2.062a.686.686 0 010-1.372h2.062a.686.686 0 010 1.372z'
                        />
                      </svg>
                    )}
                  </div>
                  <span className='tab-text'>
                    {currentL1 && currentL1.name
                      ? currentL1.name
                      : getTranslationForKeys(
                          'all',
                          translateKeys,
                          defaultLang.value,
                          'All'
                        )}
                  </span>
                </button>
                <button
                  className='sorting-btn btn'
                  onClick={() =>
                    setMobileviewListSortSideNav(!mobileviewListSortSideNav)
                  }
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 29 26'
                  >
                    <path
                      fill='#F58634'
                      d='M9.118 6.943l1.685-1.685L5.545 0 .287 5.258 1.97 6.943 4.354 4.56v16.878L1.97 19.057.287 20.742 5.545 26l5.258-5.258-1.685-1.685-2.382 2.382V4.561l2.382 2.382zM28.77 2.903H13.288v2.382H28.77V2.903zM28.77 14.814H13.288v2.382H28.77v-2.382zM24.006 8.859h-10.72v2.382h10.72V8.859zM24.006 20.77h-10.72v2.382h10.72v-2.383z'
                    />
                  </svg>
                </button>
              </div>
              <div
                className={`cate-sideNav ${
                  mobileviewSideNav ? 'active-nav' : ''
                }`}
              >
                <div className='nav-header'>
                  <button
                    className='btn sideNav-closeBtn'
                    onClick={() => setMobileviewSideNav(!mobileviewSideNav)}
                  >
                    <Icon.X size={30} />
                  </button>
                  <span className='title-text'>
                    {getTranslationForKeys(
                      'categories',
                      translateKeys,
                      defaultLang.value,
                      'Categories'
                    )}
                  </span>
                </div>
                <div className='cate-nav-list'>
                  <div className=' cate-nav-item'>
                    <NavLink
                      className={classnames({
                        active: selectedAllL1,
                      })}
                      onClick={() => {
                        mobileToggleAll();
                      }}
                    >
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
                          translateKeys,
                          defaultLang.value,
                          'All'
                        )}
                      </span>
                    </NavLink>
                  </div>

                  {categories.map((c, index) => {
                    return (
                      <div className='cate-nav-item' key={c.id}>
                        <div className='with-icon'>
                          <div
                            className={`collapse-header ${
                              isOpenMobileNavAcc &&
                              currentL1 &&
                              currentL1.id === c.id
                                ? 'Opened'
                                : ''
                            }`}
                            onClick={() => toggleNavAcc(c)}
                          >
                            <div className={`header-icon-box`}>
                              <SVG url={c.iconImage} />
                            </div>
                            <div className='title'>{c.name}</div>
                          </div>

                          {c.child.length ? (
                            <Collapse
                              onEntered={() => onEntered(c)}
                              onExited={() => onExited(c)}
                              className='panel'
                              isOpen={
                                isOpenMobileNavAcc &&
                                currentL1 &&
                                currentL1.id === c.id
                              }
                            >
                              <div className='cate-nav-item'>
                                <NavLink
                                  className={classnames({
                                    active: selectedAllL2,
                                  })}
                                  onClick={() => {
                                    mobileSubAll();
                                  }}
                                >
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
                                      translateKeys,
                                      defaultLang.value,
                                      'All'
                                    )}
                                  </span>
                                </NavLink>
                              </div>

                              {c.child.map((s, index) => {
                                return (
                                  <div className='cate-nav-item' key={s.id}>
                                    <NavLink
                                      className={classnames({
                                        active:
                                          activeTabArticleMobile ===
                                          `articleTabMobile${index + 1}`,
                                      })}
                                      onClick={() => {
                                        mobileToggle(s, index);
                                      }}
                                    >
                                      <div className='icon-box'>
                                        <svg
                                          xmlns='http://www.w3.org/2000/svg'
                                          fill='none'
                                          viewBox='0 0 40 19'
                                        >
                                          <path
                                            fill='#F58634'
                                            d='M9.063 10.625a4.062 4.062 0 100 8.125 4.062 4.062 0 000-8.125zm0 5.938a1.874 1.874 0 110-3.75 1.874 1.874 0 010 3.75zM31.563 10.625a4.063 4.063 0 100 8.125 4.063 4.063 0 000-8.125zm0 5.938a1.875 1.875 0 110-3.75 1.875 1.875 0 010 3.75z'
                                          />
                                          <path
                                            fill='#F58634'
                                            d='M36.984 7.269l-7.297-1.331L23.476.783A3.446 3.446 0 0021.291 0H12.14a3.421 3.421 0 00-2.684 1.29L5.487 5.938H2.812A2.816 2.816 0 000 8.75v3.438a3.441 3.441 0 003.438 3.437h.714a5 5 0 119.821 0h12.679a5 5 0 119.821 0h.09a2.815 2.815 0 002.812-2.813V10.05a2.796 2.796 0 00-2.39-2.78zM13.75 5a.938.938 0 01-.938.938H8.691a.469.469 0 01-.356-.774l2.727-3.195a.938.938 0 01.713-.328h1.037a.938.938 0 01.938.937V5zm4.688 4.375h-1.25a.937.937 0 010-1.875h1.25a.937.937 0 010 1.875zm7.38-3.415l-8.945-.02a.938.938 0 01-.936-.938V2.578a.938.938 0 01.938-.937h4.496c.21 0 .415.07.58.201l4.16 3.281a.47.47 0 01-.292.837z'
                                          />
                                        </svg>
                                      </div>
                                      <span>{s.name}</span>
                                    </NavLink>
                                  </div>
                                );
                              })}
                            </Collapse>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div
                className={`cate-sideNav ${
                  mobileviewListSortSideNav ? 'active-nav' : ''
                }`}
              >
                <div className='nav-header'>
                  <button
                    className='btn sideNav-closeBtn'
                    onClick={() =>
                      setMobileviewListSortSideNav(!mobileviewListSortSideNav)
                    }
                  >
                    <Icon.X size={30} />
                  </button>
                  <span className='title-text'>
                    {getTranslationForKeys(
                      'sorting',
                      translateKeys,
                      defaultLang.value,
                      'Sorting'
                    )}
                  </span>
                </div>
                <ul className='list-unstyled select-list p-0'>
                  {sortingOptions.map((o) => {
                    return (
                      <li key={o.value}>
                        <label>
                          <input
                            type='radio'
                            name='filterRadio'
                            checked={lastClicked.value === o.value}
                            onChange={() => setSorting(o)}
                          />
                          <span>
                            {' '}
                            {getTranslationForSorting(
                              o.label,
                              translateKeys,
                              defaultLang.value,
                              o.label
                            )}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className='menu-footer'>
                  <button
                    className='btn btn-block'
                    onClick={() =>
                      setMobileviewListSortSideNav(!mobileviewListSortSideNav)
                    }
                  >
                    {getTranslationForKeys(
                      'apply sorting',
                      translateKeys,
                      defaultLang.value,
                      'Apply Sorting'
                    )}
                  </button>
                </div>
              </div>
              <TabContent activeTab={activeTabArticleMobile}>
                <TabPane tabId='articleTabMobile0'>
                  <div className='pt-4'>
                    <ArticlesListCategoriesInnerList
                      sorting={lastClicked}
                      loading={listLoading || loading ? true : false}
                      translateKeys={translateKeys}
                    />
                  </div>
                </TabPane>
                <TabPane tabId='articleTabMobileAll'>
                  <div className='pt-4'>
                    <ArticlesListCategoriesInnerList
                      sorting={lastClicked}
                      loading={listLoading || loading ? true : false}
                      translateKeys={translateKeys}
                    />
                  </div>
                </TabPane>
                {subCategories.map((s, index) => {
                  return (
                    <TabPane tabId={`articleTabMobile${index + 1}`} key={s.id}>
                      <div className='pt-4'>
                        <ArticlesListCategoriesInnerList
                          sorting={lastClicked}
                          loading={listLoading || loading ? true : false}
                          translateKeys={translateKeys}
                        />
                      </div>
                    </TabPane>
                  );
                })}
              </TabContent>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
