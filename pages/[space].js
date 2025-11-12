import React from 'react';
import { useSelector } from 'react-redux';
import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import MainBannerInfoGuide from '../components/MainBannerInfoGuide';
import ExploreNew2Listing from '../components/ExploreNew2Listing';
import ArticlesListCategories from '../components/ArticlesListCategories';
import MainBannerVideoListing from '../components/MainBannerVideoListing';
import MainBannerAudioListing from '../components/MainBannerAudioListing';
import ArticlesAudioListCategories from '../components/ArticlesAudioListCategories';
import { useRouter } from 'next/router';
import { getTranslations } from '../redux/actions/translations/index';
export default function infoguide({ translateKeys }) {
  const defaultSpace = useSelector((state) => state.spacesReducer.currentSpace);
  const router = useRouter();
  const { space } = router.query;

  return (
    <>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        {space === 'info-guide' ? (
          <div>
            <MainBannerInfoGuide translateKeys={translateKeys} />
            <ExploreNew2Listing
              title='InfoGuide'
              translateKeys={translateKeys}
            />
            <ArticlesListCategories translateKeys={translateKeys} />
          </div>
        ) : (
          <></>
        )}
        {space === 'videos' ? (
          <div>
            <MainBannerVideoListing translateKeys={translateKeys} />
            <ExploreNew2Listing title='Videos' translateKeys={translateKeys} />
            <ArticlesAudioListCategories translateKeys={translateKeys} />
          </div>
        ) : (
          <></>
        )}
        {space === 'audios' ? (
          <div>
            <MainBannerAudioListing translateKeys={translateKeys} />
            <ExploreNew2Listing title='Audios' translateKeys={translateKeys} />
            <ArticlesAudioListCategories translateKeys={translateKeys} />
          </div>
        ) : (
          <></>
        )}
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('space-page');

  // Pass data to the page via props
  return { props: { translateKeys } };
}
