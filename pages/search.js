import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import ArticlesSearchResultList from '../components/ArticlesSearchResultList';
import { useRouter } from 'next/router';
import { getTranslations } from '../redux/actions/translations/index';
export default function searchresult({ translateKeys }) {
  const router = useRouter();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  return (
    <>
      <div className='main-wrapper'>
        <MainHeader searchText={router.query.q} translateKeys={translateKeys} />
        <section className='ArticlesListCate-section common-pad'>
          <div className='container-center'>
            <ArticlesSearchResultList
              search={router.query.q}
              translateKeys={translateKeys}
            />
          </div>
        </section>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('search');

  // Pass data to the page via props
  return { props: { translateKeys } };
}
