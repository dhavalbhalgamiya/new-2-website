/** @format */

import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  NavbarText,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
} from 'reactstrap';
import ComingsoonBannerSvgImage from '../components/ComingsoonBannerSvgImage';
import { getTranslations } from '../redux/actions/translations/index';
export default function commingsoon() {
  const [modal, setModal] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const togglepop = () => setModal(!modal);
  const [signupmodal, setSignupModal] = useState(false);
  const togglesignuppop = () => setSignupModal(!signupmodal);
  const [modallanguage, setLanguage] = useState(true);
  const toggleLanguage = () => setLanguage(!modallanguage);
  const countryOptions = [
    { value: 'germany', imagePath: '/assets/images/logo-germany.svg' },
    { value: 'india', imagePath: '/assets/images/logo-india.svg' },
    { value: 'spain', imagePath: '/assets/images/logo-spain.svg' },
  ];
  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'Hindi' },
  ];
  const formatOptionLabel = ({ value, imagePath }) => (
    <div className='d-flex country-option'>
      <img src={imagePath} alt={`logo ${value}`} />
    </div>
  );
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const toggle = () => setIsOpenMobileMenu(!isOpenMobileMenu);
  const [isForgotPassActive, setForgotPassActive] = useState(false);
  const [isOtp, setOtp] = useState(false);
  const [issignupOtp, setsignupOtp] = useState(false);

  const signInUpToggle = () => {
    togglepop();
    togglesignuppop();
  };

  const handleNotifyButton = async () => {
    setMessage('');
    setError('');
    //email testing
    if (!email) {
      setError('Email address required');
      return;
    }
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      setError('Invalid email address');
      return;
    }
    setLoading(true);
    const res = await fetch('/api/newsletter', {
      body: JSON.stringify({
        email: email,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    });

    const { error } = await res.json();
    setLoading(false);

    if (error) {
      // 4. If there was an error, update the message in state.
      setError(error);

      return;
    }

    // 5. Clear the input value and show a success message.
    setEmail('');
    setError('');
    setMessage('Please check your inbox to confirm your subscription.');
  };
  return (
    <>
      <div className='comming-soonpage'>
        <div className='container-fluid h-100'>
          <header className='app-header-main comming-soon-header'>
            <Navbar className='header-second' expand='xs'>
              <NavbarBrand href='/'>
                <img src='/assets/images/main-logo-b.png' alt='Logo main' />
              </NavbarBrand>
              {/* <Nav className="ml-auto" navbar>
                <NavItem className="auth-btn-wrapper px-0">
                  <button
                    className="btn auth-btn btn-signin"
                    onClick={togglepop}
                  >
                    About Us
                  </button>
                  <button
                    className="btn auth-btn btn-signup"

                    onClick={togglesignuppop}
                  >
                    Contact Us
                  </button>
                </NavItem>
              </Nav> */}
            </Navbar>
          </header>
          <div className='main-wrapper'>
            <div className='wrap-block'>
              <div className='left-wrapper'>
                <div className='coming-soon-title-block'>
                  <h5 className='coming-soon-title ct-border-left'>
                    Coming soon
                  </h5>
                </div>
                <div className='main-title'>
                  <h1 className='big-font'>Get notified when we launch</h1>
                  <h2 className='sub-font'>Subscribe to our Newsletter</h2>
                </div>
                <div className='notify-me-block'>
                  <FormGroup className='mb-0'>
                    <Input
                      type='email'
                      name='email'
                      id='email'
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                      }}
                      placeholder='Enter your email address'
                    />
                    <button
                      className='btn auth-btn btn-signup ct-input-button'
                      disabled={loading}
                      onClick={handleNotifyButton}
                    >
                      Notify me{' '}
                      <span className='svg-block'>
                        <svg
                          width='22'
                          height='16'
                          viewBox='0 0 22 16'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M21.6061 7.08665L21.6049 7.08542L14.5887 0.375738C14.0631 -0.126908 13.2129 -0.125037 12.6897 0.380125C12.1665 0.885222 12.1685 1.70219 12.6942 2.2049L17.4049 6.70968H1.34277C0.601159 6.70968 0 7.28736 0 8C0 8.71265 0.601159 9.29032 1.34277 9.29032H17.4048L12.6942 13.7951C12.1686 14.2978 12.1666 15.1148 12.6897 15.6199C13.2129 16.1251 14.0632 16.1268 14.5888 15.6243L21.605 8.91458L21.6062 8.91336C22.1321 8.40897 22.1304 7.58935 21.6061 7.08665Z'
                            fill='white'
                          />
                        </svg>
                      </span>
                    </button>
                  </FormGroup>
                  {error != '' ? (
                    <span className='text-danger ctrl-msg'>{error}</span>
                  ) : message != '' ? (
                    <span className='text-success ctrl-msg'>{message}</span>
                  ) : (
                    ''
                  )}
                </div>
                <div className='content-block'>
                  <p className='content-block-text'>
                    Welcome to the one-stop app that promises to solve all
                    queries related to your relocation to Germany or India.
                  </p>
                  <p className='content-block-text'>
                    New2 is set to launch very soon and the beta version of the
                    app will be available for download on Android and iOS. The
                    app is intended to make your relocation hassle-free and make
                    you feel at home after you relocate to a new country.
                  </p>
                </div>
              </div>
              <div className='right-wrapper'>
                <div className='right-img-wrapper'>
                  <ComingsoonBannerSvgImage />
                  <div className='imprint-data-wrapper'>
                    <h4 className='data-title'>Imprint:</h4>
                    <div className='imprint-data'>
                      <div className='data-col data-col1'>
                        <p>New2 GmbH</p>
                        <p>
                          c/o Stephan Ottenbruch <br />
                          Grillparzer Str. 3, <br />
                          12163 Berlin Germany
                        </p>
                      </div>
                      {/* <div className="data-col data-col2">
                            <p>Telephone : <a href="tel:+492024668967">+49 20 24668967</a></p>
                          </div> */}
                      <div className='data-col data-col2'>
                        <p>Represented by</p>
                        <p>CEO: Anjana Singh &#38; CFO: Stephan Ottenbruch</p>
                        <p>
                          E-Mail:{' '}
                          <a href='mailto:anjana.singh@new2app.com'>
                            anjana.singh@new2app.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <footer className='ct-footer-block'>
            <div className='coming-soon-title-block mb-0'>
              <h5 className='coming-soon-title ct-border-left'>Follow Us</h5>
            </div>
            <div className='social-icons d-flex'>
              <a href='https://www.facebook.com/new2app/' target='_blank'>
                <img
                  src='/assets/images/icon-social-facebook.svg'
                  alt='Facebook'
                />
              </a>
              {/* <a href="#" target="_blank">
                <img
                  src="/assets/images/icon-social-twitter.svg"
                  alt="twitter"
                />
              </a> */}
              <a
                href='https://instagram.com/new2app?igshid=6b8o09xd4lt3'
                target='_blank'
              >
                <img
                  src='/assets/images/icon-social-instagram.svg'
                  alt='instagram'
                />
              </a>
              <a
                href='https://www.linkedin.com/company/new2gmbh/'
                target='_blank'
              >
                <img
                  src='/assets/images/icon-social-linkedin.svg'
                  alt='linkedin'
                />
              </a>
            </div>
          </footer>
        </div>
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
