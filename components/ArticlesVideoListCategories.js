import React, { useState, useEffect } from 'react';
import SVG from '../components/Svg';
import { useDispatch, useSelector } from 'react-redux';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import classnames from 'classnames';
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';

import * as Icon from 'react-feather';

import ArticlesVideoListCategoriesInnerList from './ArticlesVideoListCategoriesInnerList';

export default function ArticlesVideoListCategories() {
  const defaultCategory = useSelector(
    (state) => state.categoriesReducer.defaultCategory
  );
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const l1List = useSelector((store) => store.categoriesReducer.l1List);
  const selectedL1 = useSelector((store) => store.categoriesReducer.selectedL1);
  const categoryIndex = useSelector(
    (state) => state.categoriesReducer.categoryIndex
  );
  const dispatch = useDispatch();
  const [categories, setCategories] = useState([]);
  const [activeTabArticle, setActiveTabArticle] = useState('articleTab0');

  const toggle = (tab, value) => {
    if (activeTabArticle !== tab) setActiveTabArticle(tab);
    dispatch({ type: 'SET_L1', data: value });
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleFilter = () => setDropdownOpen((prevState) => !prevState);
  const [lastClicked, setLastClicked] = useState('Promoted First');
  const [currentL1, setCurrentL1] = useState(null);
  const [mobileviewSideNav, setMobileviewSideNav] = useState(false);
  const [mobileviewListSortSideNav, setMobileviewListSortSideNav] = useState(
    false
  );

  const [activeTabArticleMobile, setActiveTabArticleMobile] = useState(
    'articleTabMobile0'
  );
  const toggleTabMobile = (tab, value) => {
    if (activeTabArticleMobile !== tab) setActiveTabArticleMobile(tab);

    dispatch({ type: 'SET_L1', data: value });
    setCurrentL1(value);
    setMobileviewSideNav(!mobileviewSideNav);
  };

  const [mobileSortingModel, setmobileSortingModel] = useState(false);
  const toggleMobileSortingModel = () =>
    setmobileSortingModel(!mobileSortingModel);
  useEffect(() => {
    async function fetchCategories() {
      if (selectedL1.all) {
        setActiveTabArticle('articleTab0');
        setActiveTabArticleMobile('articleTabMobile0');
        setCurrentL1({ all: true });
      }
      if (l1List) {
        let filteredCategories = await l1List.map((c) => {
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

        setCategories(filteredCategories);
      }
    }
    fetchCategories();
  }, [
    defaultCategory,
    defaultLang,
    defaultCoun,
    defaultSpace,
    selectedL1,
    categoryIndex,
  ]);
  useEffect(() => {}, []);

  return (
    <>
      <section className='ArticlesListCate-section common-pad'>
        <div className='ArticlesListCate-container'>
          <div className='inner-wrapper-listing d-flex desktopView-listing'>
            <div className='side-nav'>
              <Nav tabs className='app-tabv-nav flex-column'>
                <NavItem>
                  <NavLink
                    className={classnames({
                      active:
                        activeTabArticle === 'articleTab0' ||
                        (selectedL1 && selectedL1.all),
                    })}
                    onClick={() => {
                      toggle('articleTab0');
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
                    <span>All</span>
                  </NavLink>
                </NavItem>
                {categories.map((c, index) => {
                  return (
                    <NavItem key={c.id}>
                      <NavLink
                        className={classnames({
                          active: activeTabArticle === `articleTab${index + 1}`,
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
                  <div className='d-flex'>
                    <div className='filter-dropdown ml-auto mb-4'>
                      <Dropdown isOpen={dropdownOpen} toggle={toggleFilter}>
                        <DropdownToggle>
                          <label>Sorting :</label>
                          <span>{lastClicked}</span>
                        </DropdownToggle>
                        <DropdownMenu>
                          <DropdownItem
                            onClick={() => setLastClicked('Promoted First')}
                          >
                            Promoted First
                          </DropdownItem>
                          <DropdownItem
                            onClick={() => setLastClicked('Newest First ')}
                          >
                            Newest First{' '}
                          </DropdownItem>
                          <DropdownItem
                            onClick={() => setLastClicked('Most Liked')}
                          >
                            Most Liked
                          </DropdownItem>
                          <DropdownItem
                            onClick={() => setLastClicked('Most Read')}
                          >
                            Most Read
                          </DropdownItem>
                          <DropdownItem
                            onClick={() => setLastClicked('Highest Rated')}
                          >
                            Highest Rated
                          </DropdownItem>
                          <DropdownItem
                            onClick={() => setLastClicked('Mosr Comented')}
                          >
                            Mosr Comented
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    </div>
                  </div>
                  <ArticlesVideoListCategoriesInnerList />
                </TabPane>

                {categories.map((c, index) => {
                  return (
                    <TabPane tabId={`articleTab${index + 1}`} key={c.id}>
                      <div className='d-flex'>
                        <div className='filter-dropdown ml-auto mb-4'>
                          <Dropdown isOpen={dropdownOpen} toggle={toggleFilter}>
                            <DropdownToggle>
                              <label>Sorting :</label>
                              <span>{lastClicked}</span>
                            </DropdownToggle>
                            <DropdownMenu>
                              <DropdownItem
                                onClick={() => setLastClicked('Promoted First')}
                              >
                                Promoted First
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => setLastClicked('Newest First ')}
                              >
                                Newest First{' '}
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => setLastClicked('Most Liked')}
                              >
                                Most Liked
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => setLastClicked('Most Read')}
                              >
                                Most Read
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => setLastClicked('Highest Rated')}
                              >
                                Highest Rated
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => setLastClicked('Mosr Comented')}
                              >
                                Mosr Comented
                              </DropdownItem>
                            </DropdownMenu>
                          </Dropdown>
                        </div>
                      </div>
                      <ArticlesVideoListCategoriesInnerList />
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
                    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 35 35'>
                      <path
                        fill='#F58634'
                        d='M13.877 5.25a3.081 3.081 0 010-4.348A3.07 3.07 0 0117.5.362a3.07 3.07 0 013.623.54 3.083 3.083 0 010 4.348L17.5 8.873 13.877 5.25zm17.021 9.242c2.263 0 4.102-1.839 4.102-4.102s-1.839-4.102-4.102-4.102-4.102 1.839-4.102 4.102 1.84 4.102 4.102 4.102zm1.265 2.591l-13.392-6.221c-1.729-.745-3.418.144-4.067 1.518-.697 1.524-.027 3.35 1.504 4.088l8.47 3.944V35H35.007V21.67a5.115 5.115 0 00-2.844-4.587zm-19.674-4.464l-9.42 4.361C2.864 17.165 0 18.211 0 21.67V35h10.322V20.412l4.771-2.235c-2.016-1.108-3.048-3.391-2.604-5.558zm-8.387 1.873c2.263 0 4.102-1.839 4.102-4.102s-1.84-4.101-4.102-4.101S0 8.128 0 10.391s1.839 4.101 4.102 4.101zm17.5 10.254c0-2.263-1.839-4.102-4.102-4.102s-4.102 1.839-4.102 4.102 1.839 4.102 4.102 4.102 4.102-1.839 4.102-4.102zM17.5 28.848a5.129 5.129 0 00-5.127 5.127V35h10.254v-1.025a5.129 5.129 0 00-5.127-5.127z'
                      />
                    </svg>
                  )}
                </div>
                <span className='tab-text'>
                  {currentL1 && currentL1.name ? currentL1.name : 'All'}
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
                <span className='title-text'>Categories</span>
              </div>
              <div className='cate-nav-list'>
                <div className=' cate-nav-item'>
                  <NavLink
                    className={classnames({
                      active: activeTabArticleMobile === 'articleTabMobile0',
                    })}
                    onClick={() => {
                      toggleTabMobile('articleTabMobile0');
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
                    <span>All</span>
                  </NavLink>
                </div>
                {categories.map((c, index) => {
                  return (
                    <div className=' cate-nav-item' key={c.id}>
                      <NavLink
                        className={classnames({
                          active:
                            activeTabArticleMobile ===
                            `articleTabMobile${index + 1}`,
                        })}
                        onClick={() => {
                          toggleTabMobile(`articleTabMobile${index + 1}`, c);
                        }}
                      >
                        <div className='icon-box'>
                          <SVG url={c.iconImage} />
                        </div>
                        <span>{c.name}</span>
                      </NavLink>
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
                <span className='title-text'>Sorting</span>
              </div>
              <ul className='list-unstyled select-list p-0'>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' />
                    <span>Promoted First</span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' />
                    <span>Newest First </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' defaultChecked />
                    <span>Most Liked</span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' />
                    <span>Most Read</span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' />
                    <span>Highest Rated</span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type='radio' name='filterRadio' />
                    <span>Most Comented</span>
                  </label>
                </li>
              </ul>
              <div className='menu-footer'>
                <button className='btn btn-block'>Apply Sorting</button>
              </div>
            </div>
            <TabContent activeTab={activeTabArticleMobile}>
              <TabPane tabId={`articleTabMobile0`}>
                <div className='pt-4'>
                  <ArticlesVideoListCategoriesInnerList />
                </div>
              </TabPane>
              {categories.map((c, index) => {
                return (
                  <TabPane tabId={`articleTabMobile${index}`} key={c.id}>
                    <div className='pt-4'>
                      <ArticlesVideoListCategoriesInnerList />
                    </div>
                  </TabPane>
                );
              })}
            </TabContent>
          </div>
        </div>
      </section>
    </>
  );
}
