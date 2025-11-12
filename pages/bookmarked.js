import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import ArticlesBookmarkedList from '../components/ArticlesBookmarkedList';
import { getTranslations } from '../redux/actions/translations/index';
import Head from 'next/head';
import config from '../constants/config';
const mainUrl = config.mainURL;
export default function bookmarked({ translateKeys }) {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  return (
    <>
      <Head>
        <title>Bookmark - New2 App</title>
        <meta
          name='description'
          content='New2App provides bookmark services for keeping your favorite page as a bookmark. Bookmarked pages connect you directly with the required services page.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='Bookmark - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='New2App provides bookmark services for keeping your favorite page as a bookmark. Bookmarked pages connect you directly with the required services page.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta property='og:url' content={mainUrl + 'bookmarked'} key='ogurl' />
      </Head>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <section className='ArticlesListCate-section common-pad'>
          <div className='container-center'>
            <ArticlesBookmarkedList translateKeys={translateKeys} />
          </div>
        </section>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('Bookmark');

  // Pass data to the page via props
  return { props: { translateKeys } };
}
