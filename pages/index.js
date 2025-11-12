/** @format */

import React, { useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import Head from 'next/head';
import MainHeader from '../components/MainHeader';
import MainBanner from '../components/MainBanner';
import ExploreNew2 from '../components/ExploreNew2';
import TrendingArticle from '../components/TrendingArticle';
import AddContainer1 from '../components/AddContainer1';
import FeaturedServices from '../components/FeaturedServices';
import FeaturedVideos from '../components/FeaturedVideos';
import AddContainer2 from '../components/AddContainer2';
import FeaturedMarketplaces from '../components/FeaturedMarketplaces';
import Newsletter from '../components/Newsletter';
import MainFooter from '../components/MainFooter';
import config from '../constants/config';
import { getTranslations } from '../redux/actions/translations/index';
const mainUrl = config.mainURL;

export default function index({ translateKeys }) {
  const dispatch = useDispatch();
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  return (
    <>
      <Head>
        <title>
          New2 App - One-stop Solution that helps migrants for relocating to a
          new country
        </title>
        <meta
          name='description'
          content='The new2 App is a one-stop application that helps migrants for relocating to a new country. It builds a bridge between cultures to promote successful integration.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='New2 App - One-stop Solution that helps migrants for relocating to a new country'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='The new2 App is a one-stop application that helps migrants for relocating to a new country . It builds a bridge between cultures to promote successful integration.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta property='og:url' content={mainUrl} key='ogurl' />
        <meta
          property='og:image'
          content={mainUrl + 'assets/images/new2app-banner.jpg'}
          alt='New2 Apps & Website'
          key='ogimage'
        />
        <meta
          property='og:image:secure_url'
          content={mainUrl + 'assets/images/new2app-banner.jpg'}
          key='ogimagesecure'
        />
      </Head>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <MainBanner translateKeys={translateKeys} />
        <ExploreNew2 translateKeys={translateKeys} />
        <TrendingArticle translateKeys={translateKeys} />
        <AddContainer1 />
        <FeaturedServices translateKeys={translateKeys} />
        <FeaturedVideos translateKeys={translateKeys} />
        <AddContainer2 />
        <FeaturedMarketplaces translateKeys={translateKeys} />
        {defaultLang.value && <Newsletter translateKeys={translateKeys} /> }
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('home-page');

  // Pass data to the page via props
  return { props: { translateKeys } };
}
