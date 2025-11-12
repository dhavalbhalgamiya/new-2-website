import React, { useState } from 'react';

export default function CookieBlock() {
  const [isOptionalCookies, setIsOptionalCookies] = useState(false);
  const [showBlock, setShowBlock] = useState(true);
  return (
    <>
      {showBlock ? (
        <div className='cookie-block '>
          <div className='top-section'>
            <div className='container-center '>
              <div className='desc-section'>
                <p>
                  We use cookies on our website. Some of them are essential,
                  while others help us to improve this website and your
                  experience.
                </p>
                <p>
                  Essential cookies: Essential cookies enable basic
                  functionality and are necessary for the proper functioning of
                  the website.
                </p>
                <p>
                  Marketing cookies: Content from video platforms and social
                  media platforms is blocked by default. If cookies are accepted
                  from external media, access to this content no longer requires
                  manual consent.
                </p>
                <p>
                  Functional Cookies: Content from external platforms such as
                  Google Maps is blocked by default.{' '}
                  <strong>
                    Note: New2 will not work properly if you disable these
                    cookies. This will prevent you from using the search
                    functions for events, courses or parents in your
                    neighborhood.
                  </strong>
                </p>
              </div>
              <div className='footer-section'>
                <hr className='my-3 my-xl-4' />
                <div className={isOptionalCookies ? 'd-none' : ''}>
                  <div className='w-100 d-flex'>
                    <div className='ml-auto d-flex right-box'>
                      <button
                        className='btn custom-primary mr-2'
                        onClick={() => setIsOptionalCookies(!isOptionalCookies)}
                      >
                        Optional Cookies
                      </button>
                      <button
                        className='btn custom-secondary'
                        onClick={() => setShowBlock(false)}
                      >
                        Allow All Cookies
                      </button>
                    </div>
                  </div>
                </div>
                <div className={isOptionalCookies ? '' : 'd-none'}>
                  <div className='w-100 d-flex btn-box'>
                    <div className='chkbox-wrapper d-flex'>
                      <label className='chk'>
                        <input type='checkbox' defaultChecked disabled />
                        <span className='chk-lbl'></span>
                      </label>
                      <label className='chk'>
                        <input type='checkbox' />
                        <span className='chk-lbl'>Marketing</span>
                      </label>
                      <label className='chk'>
                        <input type='checkbox' />
                        <span className='chk-lbl'>Functional</span>
                      </label>
                    </div>
                    <div className='ml-auto d-flex right-box'>
                      <button
                        className='btn custom-primary mr-2'
                        onClick={() => setIsOptionalCookies(!isOptionalCookies)}
                      >
                        Back
                      </button>
                      <button
                        className='btn custom-secondary'
                        onClick={() => setShowBlock(false)}
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
