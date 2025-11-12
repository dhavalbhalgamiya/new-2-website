/** @format */

import React, { useEffect, useState } from 'react';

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
import { useSelector, useDispatch } from 'react-redux';
import Tags from '../constants/tags';
import Head from 'next/head';
import config from '../constants/config';
const mainUrl = config.mainURL;
export default function privacypolicy({ translateKeys, staticTranslateKeys }) {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [blocks, setBlocks] = useState([]);
  useEffect(() => {
    if (defaultLang.value) {
      let data = getTranslationForStaticKeys(staticTranslateKeys, defaultLang);
      setBlocks(data);
    }
  }, [defaultLang]);
  return (
    <>
      <Head>
        <title>Privacy Policy - New2 App</title>
        <meta
          name='description'
          content='Privacy Policy has been designed to protect personal information. We follow the rules and regulations to protect data privacy. Stay Connected.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='Privacy Policy - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='Privacy Policy has been designed to protect personal information. We follow the rules and regulations to protect data privacy. Stay Connected.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta
          property='og:url'
          content={mainUrl + 'privacypolicy'}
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
                  'privacy policy',
                  translateKeys,
                  defaultLang.value,
                  'Privacy Policy'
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
    'privacy-policy'
  );
  // Pass data to the page via props
  return { props: { translateKeys, staticTranslateKeys } };
}
