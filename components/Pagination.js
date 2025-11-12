import React from 'react';
import * as Icon from 'react-feather';
import { getTranslationForKeys } from '../constants/util';
import { useSelector } from 'react-redux';
const Pagination = ({
  currentPage,
  total,
  pagination,
  backNext,
  translateKeys,
}) => {
  const page = [];
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  let s = false;
  let it = 1;
  const displayPages = [];
  for (let index = 1; index <= Math.ceil(total / 12); index++) {
    page.push(
      <a
        className={`page-btn ${index === currentPage ? 'active-page' : ''}`}
        onClick={() => {
          pagination(index);
        }}
      >
        {index}
      </a>
    );
  }
  if (currentPage + 5 > page.length) {
    for (let j = page.length - 5; j < page.length; j++) {
      displayPages.push(page[j]);
    }
  } else {
    for (let i = currentPage - 1; i < page.length; i++) {
      if (page.length === 5 || currentPage + 4 >= page.length) {
        displayPages.push(page[i]);
      } else {
        //5 <= 2
        if (it <= 3) {
          displayPages.push(page[i]);
        } else {
          if (currentPage + it + 1 > page.length) {
            displayPages.push(page[i]);
          } else {
            if (!s) {
              displayPages.push(<span>...</span>);
              s = true;
            }
          }
        }
      }
      it++;
    }
  }

  return (
    <div className='d-flex justify-content-end pt-3 app-pagination-wrapper'>
      <div className='app-pagination'>
        {page[0] ? (
          <a
            className={`prevNext-btn prev-btn ${
              currentPage === 1 ? 'disabled-btn' : ''
            }`}
            onClick={() => {
              backNext('m');
            }}
          >
            <Icon.ChevronLeft size={25} />
            <span>
              {getTranslationForKeys(
                'prev',
                translateKeys,
                defaultLang.value,
                'Prev'
              )}
            </span>
          </a>
        ) : (
          <></>
        )}
        <div className='page-counts'>{displayPages}</div>
        {page[0] ? (
          <a
            className={`prevNext-btn prev-btn ${
              currentPage * 12 >= total ? 'disabled-btn' : ''
            }`}
            onClick={() => {
              if(currentPage * 12 < total){
                backNext('p');
              }
            }}
          >
            <span>
              {getTranslationForKeys(
                'next',
                translateKeys,
                defaultLang.value,
                'Next'
              )}
            </span>
            <Icon.ChevronRight size={25} />
          </a>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};
export default Pagination;
