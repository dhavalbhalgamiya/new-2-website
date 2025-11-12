import React from 'react';

import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import ExploreNew2Listing from '../components/ExploreNew2Listing';
import MainBannerVideoListing from '../components/MainBannerVideoListing';
import ArticlesVideoListCategories from '../components/ArticlesVideoListCategories';
import { getTranslations } from '../redux/actions/translations/index';
export default function videolisting({ translateKeys }) {
  return (
    <>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <MainBannerVideoListing translateKeys={translateKeys} />
        <ExploreNew2Listing title='Videos' translateKeys={translateKeys} />
        <ArticlesVideoListCategories translateKeys={translateKeys} />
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
