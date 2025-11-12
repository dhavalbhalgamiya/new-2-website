import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import Lottie from 'react-lottie';
import loaderAnim from '../assets/data/loader-anim';
import SVG from '../components/Svg';
import { getTranslationForKeys } from '../constants/util';
function SliderNextArrow(props) {
  const { className, style, onClick, index, categories } = props;
  if (index + 4 !== categories.length && window && window.innerWidth >= 991) {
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
  }
  if (
    index + 3 !== categories.length &&
    window &&
    window.innerWidth >= 500 &&
    window.innerWidth < 991
  ) {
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
  }
  if (index + 2 !== categories.length && window && window.innerWidth < 500) {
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

export default function ExploreNew2Listing({ title, translateKeys }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const l1List = useSelector((store) => store.categoriesReducer.l1List);
  const [loading, setLoading] = useState(true);
  const [calledOnce, setCalledOnce] = useState(false);
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const defaultCategory = useSelector(
    (state) => state.categoriesReducer.defaultCategory
  );
  const categoryIndex = useSelector(
    (state) => state.categoriesReducer.categoryIndex
  );
  const categoryId = useSelector((state) => state.categoriesReducer.categoryId);
  const dispatch = useDispatch();
  const [categories, setCategories] = useState([]);
  const [heading, setHeading] = useState(title);
  const scopesList = useSelector((store) => store.spacesReducer.spacesList);
  const getCategory = async (data) => {
    await dispatch({ type: 'SET_CATEGORY_ID', data: data.id });
    await dispatch({ type: 'SET_DEFAULT_CATEGORY', data: data });

    await dispatch({ type: 'SET_L1_LIST', data: data.child });
    await dispatch({ type: 'SET_L1', data: { all: true } });
    let filteredL2 = [];
    data.child.map((c) => {
      if (c.child.length) {
        for (let i = 0; i < c.child.length; i++) {
          filteredL2.push(c.child[i]);
        }
      }
    });
    await dispatch({ type: 'SET_L2_LIST', data: filteredL2 });
    await dispatch({ type: 'SET_L2', data: { all: true } });
    setCalledOnce(true);
  };

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    // centerMode: true,
    nextArrow: <SliderNextArrow index={index} categories={categories} />,
    prevArrow: <SliderPrevArrow index={index} />,
    responsive: [
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 4,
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
    beforeChange: (index, newIndex) => {
      setIndex(newIndex);
    },
  };
  useEffect(() => {
    setLoading(true);
    async function fetchCategories() {
      let { space } = router.query;

      if (
        defaultSpace &&
        defaultSpace.space &&
        defaultSpace.space.code === space
      ) {
        // console.log(defaultSpace, 'spaceeeee');
        await defaultSpace.space.translation.map((t) => {
          if (defaultLang.value === t.lang && t.value.length > 0) {
            setHeading(t.value);
          }
        });

        if (defaultSpace.category.length === 0) {
          dispatch({ type: 'SET_DEFAULT_CATEGORY', data: {} });
          dispatch({ type: 'SET_CATEGORY_ID', data: '' });
          dispatch({ type: 'SET_ARTICLE_LIST', data: { all: {} } });

          dispatch({ type: 'SET_L1_LIST', data: [] });
          dispatch({ type: 'SET_L1', data: { all: true } });

          dispatch({ type: 'SET_L2_LIST', data: [] });
          dispatch({ type: 'SET_L2', data: { all: true } });
        }
        let filteredCategories = await defaultSpace.category.map((c, index) => {
          if ((index === 0 || index === categoryIndex) && !defaultCategory) {
            getCategory(c);
          }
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

        await setCategories(filteredCategories);
      }
    }
    setLoading(false);
    fetchCategories();
  }, [defaultLang, defaultSpace, scopesList]);

  const changeCategory = (value, index) => {
    dispatch({ type: 'SET_CATEGORY_INDEX', data: index });
    dispatch({ type: 'SET_CATEGORY_ID', data: value.id });
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: value });
    getCategory(value);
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
      <section className='explore-new2 info-guide common-pad ex-light-orange-bg position-relative unselectable'>
        {loading ? (
          <div className='section-app-loader'>
            <Lottie
              options={loaderAnimOptions}
              height={200}
              width={200}
              isClickToPauseDisabled={true}
            />
          </div>
        ) : (
          <div className='exploreNew2-center-container'>
            <h2 className='common-header'>{heading}</h2>

            {categories.length > 0 && (
              <div className='spaces-wrapper'>
                <Slider {...settings}>
                  {categories.map((c, index) => {
                    return (
                      <div
                        className='slider-item'
                        key={c.id}
                        onClick={() => changeCategory(c, index)}
                      >
                        <div className='space-box-col'>
                          <div
                            className={
                              c.isComingSoon
                                ? c.id === defaultCategory.id
                                  ? 'space-box comming-soon box-active'
                                  : 'space-box comming-soon'
                                : c.id === defaultCategory.id
                                ? 'space-box box-active'
                                : 'space-box '
                            }
                          >
                            <div className='inner-wrapper'>
                              <div className='icon-box'>
                                <SVG url={c.iconImage} />
                              </div>
                              <h4 className='box-title'>{c.name}</h4>
                              {c.isComingSoon ? (
                                <span className='status-text'>
                                  {getTranslationForKeys(
                                    'coming soon',
                                    translateKeys,
                                    defaultLang.value,
                                    'Coming soon'
                                  )}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </Slider>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
