import React from 'react';

import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import MainBannerAudioListing from '../components/MainBannerAudioListing';
import ExploreNew2Listing from '../components/ExploreNew2Listing';
import ArticlesAudioListCategories from '../components/ArticlesAudioListCategories';
import { getTranslations } from '../redux/actions/translations/index';
export default function audiolisting({ translateKeys }) {
  return (
    <>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <MainBannerAudioListing translateKeys={translateKeys} />
        <ExploreNew2Listing title='Audios' translateKeys={translateKeys} />
        <ArticlesAudioListCategories translateKeys={translateKeys} />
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
