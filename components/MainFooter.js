import React, { useEffect } from 'react';
import { getTranslationForKeys } from '../constants/util';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/router';
export default function MainFooter(props) {
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );

  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  useEffect(() => {}, [defaultLang]);
  const router = useRouter();
  return (
    <>
      <footer className='main-footer unselectable'>
        <div className='container-center'>
          <div className='footer-first d-flex'>
            <div className='logo-box'>
              <img
                src='/assets/images/new2only-logo-white.svg'
                alt='New2'
                className='footer-main-logo'
              />
              {defaultCoun.value &&
                (defaultCoun.isoCode === 'DE' ? (
                  <img
                    src='/assets/images/logo-german-white.svg'
                    className='footer-sub-logo'
                  />
                ) : defaultCoun.isoCode === 'IN' ? (
                  <img
                    src='/assets/images/logo-english-white.svg'
                    className='footer-sub-logo'
                  />
                ) : (
                  ''
                ))}
            </div>
            <div className='links-nav-wrapper d-flex'>
              <ul className='list-unstyled pl-0 site-nav main-nav'>
                <li>
                  <a href='/'>
                    {getTranslationForKeys(
                      'home',
                      props.translateKeys,
                      defaultLang.value,
                      'Home'
                    )}
                  </a>
                </li>
                <li>
                  <a href='/aboutus'>
                    {getTranslationForKeys(
                      'about us',
                      props.translateKeys,
                      defaultLang.value,
                      'About us'
                    )}
                  </a>
                </li>
                <li>
                  <a
                    style={{ cursor: 'pointer' }}
                    onClick={() => router.push('/#explore')}
                  >
                    {getTranslationForKeys(
                      'explore',
                      props.translateKeys,
                      defaultLang.value,
                      'Explore'
                    )}
                  </a>
                </li>
              </ul>
              <ul className='list-unstyled pl-0 site-nav sub-nav'>
                <li className='nav-title'>
                  <span>
                    {getTranslationForKeys(
                      'help center',
                      props.translateKeys,
                      defaultLang.value,
                      'Help center'
                    )}
                  </span>
                </li>
                <li>
                  <a href='/helpcenter'>
                    {getTranslationForKeys(
                      'faq',
                      props.translateKeys,
                      defaultLang.value,
                      'FAQ'
                    )}
                  </a>
                </li>
                <li>
                  <a href='/helpcenter'>
                    {getTranslationForKeys(
                      'inquiry via mail',
                      props.translateKeys,
                      defaultLang.value,
                      'Inquiry via mail'
                    )}
                  </a>
                </li>
              </ul>
              <ul className='list-unstyled pl-0 site-nav sub-nav'>
                <li className='nav-title'>
                  <span>
                    {getTranslationForKeys(
                      'other',
                      props.translateKeys,
                      defaultLang.value,
                      'Other'
                    )}
                  </span>
                </li>
                <li>
                  <a href='/termsconditions'>
                    {getTranslationForKeys(
                      'terms & conditions',
                      props.translateKeys,
                      defaultLang.value,
                      `Terms & Conditions`
                    )}
                  </a>
                </li>
                <li>
                  <a href='/imprintdetails'>
                    {getTranslationForKeys(
                      'imprint',
                      props.translateKeys,
                      defaultLang.value,
                      `Imprint`
                    )}
                  </a>
                </li>
                <li>
                  <a href='/privacypolicy'>
                    {getTranslationForKeys(
                      'privacy policy',
                      props.translateKeys,
                      defaultLang.value,
                      `Privacy Policy`
                    )}
                  </a>
                </li>
              </ul>
              <ul className='list-unstyled pl-0 site-nav sub-nav address-box'>
                <li className='nav-title'>
                  <span>
                    {getTranslationForKeys(
                      'address',
                      props.translateKeys,
                      defaultLang.value,
                      'Address'
                    )}
                  </span>
                </li>
                <li>
                  <span className='address-text'>
                    c/o Stephan Ottenbruch <br />
                  </span>
                </li>
                <li>
                  <span className='address-text'>
                    Grillparzer Str. 3, 12163 Berlin Germany
                  </span>
                </li>
                <li className='app-download-btn-box'>
                  <a className='app-btn-clear app-download-btn appstore-btn mr-2 mb-1'></a>
                  <a className='app-btn-clear app-download-btn playstore-btn mb-1'></a>
                </li>
                <li className='zignuts-info'>
                  <a
                    className='address-text'
                    href='https://www.zignuts.com/'
                    target='_blank'
                    title='Zignuts Technolab'
                  >
                    {getTranslationForKeys(
                      'developed_by',
                      props.translateKeys,
                      defaultLang.value,
                      'Developed by'
                    )}
                    <img
                      className='logo-zignuts'
                      src='/assets/images/zignuts-logo.svg'
                      alt='Zignuts'
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='footer-second d-flex justify-content-between align-items-center'>
            <p className='copyright-text'>
              {getTranslationForKeys(
                'copyright_text',
                props.translateKeys,
                defaultLang.value,
                'Copyright © 2021 New2 All Rights Reserved.'
              )}
            </p>
            <div className='social-icons d-flex'>
              <a
                href='https://www.facebook.com/new2app/'
                target='_blank'
                title='Facebook'
              >
                <img
                  src='/assets/images/icon-social-facebook.svg'
                  alt='Facebook'
                />
              </a>

              <a
                href='https://instagram.com/new2app?igshid=6b8o09xd4lt3'
                target='_blank'
                title='Instagram'
              >
                <img
                  src='/assets/images/icon-social-instagram.svg'
                  alt='Instagram'
                />
              </a>
              <a
                href='https://www.linkedin.com/company/new2gmbh/'
                target='_blank'
                title='Linkedin'
              >
                <img
                  src='/assets/images/icon-social-linkedin.svg'
                  alt='Linkedin'
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
