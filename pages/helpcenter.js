import React, { useRef, useEffect, useState } from 'react';
import {
  Row,
  Col,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Input,
} from 'reactstrap';
import { Accordion, AccordionItem } from 'react-light-accordion';
import 'react-light-accordion/demo/css/index.css';
import MainHeader from '../components/MainHeader';

import MainFooter from '../components/MainFooter';
import { Search } from 'react-feather';
import { useSelector, useDispatch } from 'react-redux';

import {
  getTranslations,
  getTranslationsForFAQ,
} from '../redux/actions/translations/index';
import {
  getTranslationForKeys,
  getTranslationForFAQKeys,
} from '../constants/util';
import Tags from '../constants/tags';
import InquiryViaEmail from '../components/InquiryViaEmail';
import Head from 'next/head';
import config from '../constants/config';
const mainUrl = config.mainURL;
const HelpCenter = ({ translateKeys, staticTranslateKeys }) => {
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    if (defaultLang.value) {
      let data = getTranslationForFAQKeys(staticTranslateKeys, defaultLang);
      setBlocks(data);
      setFilterBlocks(data);
    }
    setTimeout(function () {
      setLoading(false);
    }, 1000);
  }, [defaultLang]);

  const [blocks, setBlocks] = useState([]);
  const [filterBlocks, setFilterBlocks] = useState([]);
  const [search, setSearch] = useState([]);
  const searchQuestion = (e) => {
    let value = e.target.value.toLowerCase();
    let filtered = blocks.filter((b) => b.question.toLowerCase().includes(value))
    setFilterBlocks(filtered)
  }
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: 'SET_DEFAULT_CATEGORY', data: null });
  }, []);
  return (
    <>
      <Head>
        <title>Help Center - New2 App</title>
        <meta
          name='description'
          content='New2App is answerable to your question with the FAQs. Also, The help center is providing you email inquiry option to get answered your query.'
          key='metadescription'
        />
        <meta property='og:type' content='website' />
        <meta
          name='og:title'
          property='og:title'
          content='Help Center - New2 App'
          key='ogtitle'
        />
        <meta
          name='og:description'
          property='og:description'
          content='New2App is answerable to your question with the FAQs. Also, The help center is providing you email inquiry option to get answered your query.'
          key='ogdescription'
        />
        <meta property='og:site_name' content='New2 App' key='ogsitename' />
        <meta property='og:url' content={mainUrl + 'helpcenter'} key='ogurl' />
      </Head>
      <div className='main-wrapper'>
        <MainHeader translateKeys={translateKeys} />
        <div className='container-full turmscon-section'>
          <div className='banner-header d-flex align-items-center justify-content-center'>
            <h2 className='common-header'>
              {getTranslationForKeys(
                'help center',
                translateKeys,
                defaultLang.value,
                'Help Center'
              )}
            </h2>
          </div>
        </div>

        <div className='ask_questions'>
          <div className='container-center text-content'>
            <Row>
              <Col xs='12' sm='12' md='12' lg='7'>
                <div className=''>
                  <h1>
                    {getTranslationForKeys(
                      'faq',
                      translateKeys,
                      defaultLang.value,
                      `FAQ's`
                    )}
                  </h1>
                  <div className='search_box'>
                    <InputGroup>
                      <InputGroupAddon addonType='prepend'>
                        <InputGroupText>
                          <Search />
                        </InputGroupText>
                      </InputGroupAddon>
                      <Input
                        placeholder={getTranslationForKeys(
                          'search_placeholder_faq',
                          translateKeys,
                          defaultLang.value,
                          'Looking for something?'
                        )}
                        onChange={searchQuestion}
                      />
                    </InputGroup>
                  </div>
                  <Accordion atomic={true}>
                    {filterBlocks.map((b, index) => {
                      return (
                        <AccordionItem title={b.question} key={index}>
                          {b.answer &&
                            b.answer.blocks.map((a) => {
                              return (
                                <Tags tag={a} page='help-center' key={a.id} />
                              );
                            })}
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              </Col>
              <Col xs='12' sm='12' md='12' lg='5'>
                {!loading && defaultLang.value ? (
                  <InquiryViaEmail
                    translateKeys={translateKeys}
                    language={defaultLang}
                  />
                ) : (
                  <></>
                )}
              </Col>
            </Row>
          </div>
        </div>
        <MainFooter translateKeys={translateKeys} />
      </div>
    </>
  );
};

const DummyContent = () => (
  <p style={{ padding: '18px' }}>
    orem Ipsum is simply dummy text of the printing and typesetting industry.
    Lorem Ipsum has been the industry's standard dummy text ever since the
    1500s, when an unknown printer took a galley of type and scrambled it to
    make a type specimen book. It has survived not only five centuries, but also
    the leap into electronic typesetting, remaining essentially unchanged.
  </p>
);
export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations('help-center');
  const staticTranslateKeys = await getTranslationsForFAQ();

  // Pass data to the page via props
  return { props: { translateKeys, staticTranslateKeys } };
}
export default HelpCenter;
