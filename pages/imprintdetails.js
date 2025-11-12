/** @format */

import React, { useEffect, useState } from 'react';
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
export default function imprintdetails({ translateKeys, staticTranslateKeys }) {
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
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
        <title>Imprint - New2 App</title>
        <meta
          name='description'
          content='New2App is providing valuable services globally. We ensure excellent services to our beloved customers. Email us for any queries.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='Imprint - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='New2App is providing valuable services globally. We ensure excellent services to our beloved customers. Email us for any queries.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta
          property='og:url'
          content={mainUrl + 'imprintdetails'}
          key='ogurl'
        />
      </Head>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <section className='imprint-section'>
          <div className='container-full'>
            <div className='banner-header d-flex align-items-center justify-content-center'>
              <h2 className='common-header'>
                {' '}
                {getTranslationForKeys(
                  'imprint',
                  translateKeys,
                  defaultLang.value,
                  'Imprint'
                )}
              </h2>
            </div>
          </div>
          <div className='container-center imprint-pad'>
            <div className='imprint-card d-flex flex-wrap align-items-start justify-content-between'>
              <div className='left-col'>
                <div className='logo-box'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 117 51'
                  >
                    <path
                      fill='#373435'
                      d='M65.303 31.964c.15-1.398.25-2.747.4-4.095.1-1.348.25-2.746.35-4.244l-2.65-.15c-.9 0-1.85-.05-2.9-.05a48.575 48.575 0 00-.601 4.145c-.15 1.448-.3 2.946-.4 4.494-.3.05-.65.1-1.05.15-.4.05-.85.05-1.35.05 0-1.15.05-2.298.05-3.496s.05-2.397.05-3.645c0-1.199.05-2.447.05-3.596v-3.495c1.6.3 2.5.949 2.75 1.947.35-.549.7-.898 1.1-1.148.4-.25.85-.35 1.3-.35.55 0 1.15 0 1.75.05.6 0 1.2.05 1.801.05 1.2.05 2.1.4 2.7 1.049.55.649.85 1.598.85 2.896 0 .6 0 1.348-.05 2.197-.05.85-.1 1.698-.15 2.597a49.11 49.11 0 01-.25 2.696c-.1.9-.2 1.748-.3 2.497-.3 0-.55-.05-.85-.05-.3-.05-.6-.05-.9-.15-.3-.05-.6-.1-.9-.2-.3.05-.55-.05-.8-.15zm9.352.649c-.6-.1-1.05-.25-1.45-.45-.4-.2-.75-.499-1-.848-.301-.35-.501-.75-.651-1.249-.15-.45-.3-.998-.4-1.598-.1-.499-.15-.998-.25-1.498-.05-.5-.15-.998-.2-1.498-.05-.5-.1-.949-.15-1.348-.05-.4-.05-.749-.05-1.049 0-.799.15-1.448.5-1.947.35-.5.85-.899 1.5-1.198.65-.3 1.5-.5 2.55-.65 1-.15 2.2-.25 3.551-.3 1.4 0 2.5.35 3.25 1.1.75.748 1.1 1.947 1.1 3.595 0 .848-.1 1.548-.3 2.147-.2.55-.5 1.048-.9 1.398-.4.35-.9.6-1.45.749-.55.15-1.2.2-1.95.2h-3.85c0 .549.15.998.4 1.298.25.3.65.45 1.2.45.3 0 .65 0 1.15-.05.5-.05 1-.1 1.55-.15.55-.05 1.1-.1 1.7-.2.55-.05 1.1-.15 1.55-.2.1.55.15 1.049.2 1.548.05.5.05 1.049.05 1.648-.35.05-.7.05-1.2.1-.45.05-1.05.05-1.8.05-.8 0-1.6 0-2.4-.05-.8.1-1.55.05-2.25 0zm-1.15-6.342c.45 0 1-.05 1.55-.05.55-.05 1.1-.05 1.65-.1.55-.05 1.05-.05 1.5-.1.45-.05.85-.05 1.1-.1.25-.05.45-.15.55-.299.1-.15.15-.35.15-.65 0-.399-.1-.648-.3-.748-.2-.1-.45-.15-.85-.15h-1c-.4 0-.8.05-1.2.05-.4 0-.8.05-1.2.05-.4 0-.7.05-1 .05-.35 0-.6.15-.8.4-.15.249-.25.599-.25.998v.3c.1.15.1.25.1.35zm23.503-6.99c.35 1.447.7 2.896.95 4.344.25 1.448.55 2.996.8 4.494.85-2.896 1.451-5.643 1.951-8.34.5-.1.95-.199 1.45-.249.5-.05 1-.1 1.5-.1-.55 2.497-1.2 4.844-1.85 7.04-.65 2.248-1.4 4.395-2.15 6.542-.55-.05-1.05-.1-1.6-.2-.5-.1-1.05-.25-1.6-.399-.25-1.098-.551-2.197-.801-3.295-.3-1.1-.6-2.148-.95-3.196-.5.948-1 1.997-1.5 3.096-.5 1.098-1 2.297-1.5 3.495h-.6c-.25 0-.45 0-.7-.05-.25 0-.501-.05-.701-.05-.25 0-.45-.05-.65-.1-1.05-2.197-2-4.394-2.95-6.641-.95-2.247-1.85-4.494-2.751-6.791l4.95.25c.3 1.547.6 3.046.95 4.444.351 1.398.751 2.796 1.201 4.144.3-1.398.55-2.846.75-4.244.25-1.448.45-2.946.6-4.494l5.201.3z'
                    />
                    <path
                      fill='#CFCCBD'
                      d='M115.562 32.313c-.35 0-.7.05-1.051.05-.4 0-.8 0-1.2.05h-2.2c-1.15 0-2.3 0-3.401-.05-1.1-.05-2.25-.1-3.45-.15.05-.849.1-1.598.15-2.247.05-.65.1-1.198.2-1.698.05-.5.15-.849.25-1.198.1-.3.25-.6.4-.75.3-.449.75-.748 1.3-.998.55-.2 1.15-.35 1.9-.35.401 0 .851 0 1.351.05s1 .1 1.45.15c.5.05.9.1 1.35.15.4.05.75.05 1 .05.3 0 .5-.05.65-.2.15-.15.2-.4.2-.799 0-.549-.25-.799-.7-.849-.4 0-.8-.05-1.15-.05h-1.15c-.95 0-1.9 0-2.901.05-.95.05-1.9.05-2.85.1-.05-.4-.1-.799-.1-1.198 0-.4-.05-.799-.05-1.248 0-.5 0-.95.05-1.399 0-.449.05-.898.1-1.348h1.75c.55 0 1.05.05 1.601.05.5 0 1 .05 1.5.1s1 .1 1.55.15c1.4.15 2.5.5 3.201 1.098.7.6 1.05 1.498 1.05 2.747 0 .849-.1 1.598-.25 2.147-.2.6-.4 1.049-.7 1.398-.3.35-.65.6-1.001.799-.4.15-.8.25-1.2.25-.4 0-.8 0-1.3-.05s-1-.05-1.45-.1c-.5-.05-.95-.05-1.35-.1-.4-.05-.751-.05-1.001-.05-.9 0-1.35.65-1.4 1.898.95.05 1.85.1 2.751.1.9 0 1.8.05 2.65.05.6 0 1.2 0 1.7-.05.55 0 1.101-.05 1.751-.05.05.35.1.699.1 1.098.05.4.05.8.05 1.198-.1.35-.1.75-.15 1.199z'
                    />
                    <path
                      fill='#A6CE39'
                      fill-rule='evenodd'
                      d='M12.522 0h19.753c.909 0 1.653.743 1.653 1.65v11.884c0 .784-.579 1.444-1.323 1.61l-.62.04h-.165l-3.512.207v10.687l-6.57-10.852h-1.075v-.042h-8.14c-.91 0-1.654-.742-1.654-1.65V1.65c0-.907.744-1.65 1.653-1.65z'
                      clip-rule='evenodd'
                    />
                    <path
                      fill='#F58220'
                      fill-rule='evenodd'
                      d='M20.29 35.816h.083l.992-.083v-10.81l6.57 11.016h6.942v-.123h1.116c.91 0 1.653.742 1.653 1.65V49.35c0 .907-.744 1.65-1.653 1.65H16.282c-.91 0-1.653-.743-1.653-1.65V37.466c0-.536.29-1.032.702-1.32l4.96-.33z'
                      clip-rule='evenodd'
                    />
                    <path
                      fill='#0095DA'
                      fill-rule='evenodd'
                      d='M0 33.917V14.235c0-.908.744-1.65 1.653-1.65h11.901c.91 0 1.653.742 1.653 1.65V33.96c0 .907-.744 1.65-1.653 1.65h-5.29l-3.842 6.437v-6.478h-2.77c-.908 0-1.652-.743-1.652-1.65z'
                      clip-rule='evenodd'
                    />
                    <path
                      fill='#FFC425'
                      fill-rule='evenodd'
                      d='M34.38 37.879V18.197c0-.908.745-1.65 1.654-1.65h11.9c.91 0 1.654.742 1.654 1.65V37.92c0 .908-.744 1.65-1.653 1.65h-1.033v4.58l-2.727-4.58h-8.141c-.91-.04-1.653-.783-1.653-1.691z'
                      clip-rule='evenodd'
                    />
                  </svg>
                </div>

                {blocks &&
                  blocks.map((t) => {
                    return (
                      <div className='imprint-details' key={t.id}>
                        <Tags tag={t} />
                      </div>
                    );
                  })}
                {/* <p>New2 GmbH</p>
                  <p>
                    C/O Stephan Ottenbruch
                    <br />
                    Grillparzer Str. <br />3 12163 Berlin Germany
                  </p> */}

                {/* <div className='imprint-details'>
                  
                  <p>
                    E-Mail:{' '}
                    <a href='anjana.singh@new2app.com'>
                      anjana.singh@new2app.com
                    </a>
                  </p>
                </div>
                <div className='imprint-details'>
                  <p>Represented by:</p>
                  <p>
                    CEO: <span>Anjana Singh</span>
                  </p>
                  <p>
                    CFO: <span>Stephan Ottenbruch</span>
                  </p>
                </div> */}
              </div>
              <div className='right-col text-right'>
                {defaultCoun.value &&
                  (defaultCoun.isoCode === 'DE' ? (
                    <img
                      src='/assets/images/logo-german-black.svg'
                      className='footer-sub-logo'
                    />
                  ) : defaultCoun.isoCode === 'IN' ? (
                    <img
                      src='/assets/images/logo-english-black.svg'
                      className='footer-sub-logo'
                    />
                  ) : (
                    ''
                  ))}
              </div>
            </div>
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
  const staticTranslateKeys = await getTranslationsForStaticPage('imprint');
  // Pass data to the page via props
  return { props: { translateKeys, staticTranslateKeys } };
}
