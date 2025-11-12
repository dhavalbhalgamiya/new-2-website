/** @format */

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import MainHeader from '../components/MainHeader';

import MainFooter from '../components/MainFooter';
import {
  getTranslations,
  getTranslationsForStaticPage,
} from '../redux/actions/translations/index';
import {
  getTranslationForKeys,
  getTranslationForStaticKeys,
} from '../constants/util';
import Tags from '../constants/tags';
import Head from 'next/head';
import config from '../constants/config';
const mainUrl = config.mainURL;
export default function termsconditions({
  translateKeys,
  staticTranslateKeys,
}) {
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [blocks, setBlocks] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  useEffect(() => {
    if (defaultLang.value) {
      let data = getTranslationForStaticKeys(staticTranslateKeys, defaultLang);
      setBlocks(data);
    }
  }, [defaultLang]);
  return (
    <>
      <Head>
        <title>Terms & Conditions - New2 App</title>
        <meta
          name='description'
          content='Terms and conditions are designed to access services by following specific protocols. T&C is not limited to you to utilize but protect your business.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='Terms & Conditions - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='Terms and conditions are designed to access services by following specific protocols. T&C is not limited to you to utilize but protect your business.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta
          property='og:url'
          content={mainUrl + 'termsconditions'}
          key='ogurl'
        />
      </Head>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <section className='turmscon-section'>
          <div className='container-full'>
            <div className='banner-header d-flex align-items-center justify-content-center'>
              <h2 className='common-header'>
                {getTranslationForKeys(
                  'terms & conditions',
                  translateKeys,
                  defaultLang.value,
                  'Terms and Conditions'
                )}
              </h2>
            </div>
          </div>
          <div className='container-center text-content'>
            {blocks.map((t) => {
              return <Tags tag={t} key={t.id} page='privacy-policy' />;
            })}
          </div>
        </section>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('home-page');
  const staticTranslateKeys = await getTranslationsForStaticPage(
    'terms-conditions'
  );
  // Pass data to the page via props
  return { props: { translateKeys, staticTranslateKeys } };
}
