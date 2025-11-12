import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTranslationForKeys } from '../constants/util';

import { toast } from 'react-toastify';
import { api } from '../api/api';
import * as inputFun from '../common-components/FormInputFunctions';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Input } from 'reactstrap';
import * as Icon from 'react-feather';
import { newsletterOtpSend, newsletterOtpVerify } from '../redux/actions/home';
import SimpleReactValidator from 'simple-react-validator';

export default function Newsletter({ translateKeys }) {
  const defaultLang = useSelector(
    (store) => store.countryReducer.defaultLanguage
  );
  const [, forceUpdate] = useState();
  const simpleValidator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate: forceUpdate },
      messages: {
        required: `:attribute ${getTranslationForKeys(
          'is_required',
          translateKeys,
          defaultLang.value,
          'is required'
        )}`,
        email: `:attribute ${getTranslationForKeys(
          'email_validation',
          translateKeys,
          defaultLang.value,
          'must be a valid email address.'
        )}`,
      },
    })
  );
  const [newsletterOTPmodal, setnewsletterOTPmodal] = useState(false);
  const togglenewsletterOTPmodal = () => setnewsletterOTPmodal(!newsletterOTPmodal);

  

  const dispatch = useDispatch();
  const user = useSelector((state) => state.homeReducer.user);
  const loggedInUser = useSelector((state) => state.homeReducer.login);
  const [email, setEmail] = useState('');
  const [apiLoading, setApiLoading] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMsg, setOtpErrorMsg] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [code4, setCode4] = useState('');
  const [code5, setCode5] = useState('');
  const [code6, setCode6] = useState('');
  const code_1 = useRef(null);
  const code_2 = useRef(null);
  const code_3 = useRef(null);
  const code_4 = useRef(null);
  const code_5 = useRef(null);
  const code_6 = useRef(null);

  const changeOTP = (e, value) => {
    inputFun.checkInputHasValue(e);
    const re = /^[0-9\b]+$/;
    if (e.target.value == '' || re.test(e.target.value)) {
      if (value === 1) {
        setCode1(e.target.value);
      }
      if (value === 2) {
        setCode2(e.target.value);
      }
      if (value === 3) {
        setCode3(e.target.value);
      }
      if (value === 4) {
        setCode4(e.target.value);
      }
      if (value === 5) {
        setCode5(e.target.value);
      }
      if (value === 6) {
        setCode6(e.target.value);
      }
      if (value <= 5 && e.target.value) {
        let inputEL = document.getElementById('code' + (value + 1));
        inputEL.focus();
      }
      if (value > 1 && !e.target.value) {
        let inputEL = document.getElementById('code' + (value - 1));
        inputEL.focus();
      }
    }
  };
  const clearBoxes = () => {
    setCode1('');
    setCode2('');
    setCode3('');
    setCode4('');
    setCode5('');
    setCode6('');
    for (let i = 1; i <= 6; i++) {
      document.getElementById('code' + i).classList.remove('has-value');
    }
  };
  const verify = async () => {
    setOtpError(false);
    let otps =
      code1 + '' + code2 + '' + code3 + '' + code4 + '' + code5 + '' + code6;

    if (otps.length === 0) {
      setOtpError(true);
      setOtpErrorMsg(
        `OTP ${getTranslationForKeys(
          'is_required',
          translateKeys,
          defaultLang.value,
          'is required'
        )}`
      );
      return;
    }
    if (otps.length < 6) {
      setOtpError(true);
      setOtpErrorMsg(
        `OTP ${getTranslationForKeys(
          'otp_length',
          translateKeys,
          defaultLang.value,
          'must be 6 digit.'
        )}`
      );
      return;
    }

      setApiLoading(true);
      let res = await dispatch(
        newsletterOtpVerify({
          otp:
            code1 +
            '' +
            code2 +
            '' +
            code3 +
            '' +
            code4 +
            '' +
            code5 +
            '' +
            code6,
          email:email,
        })
      );
      if (res) {
        togglenewsletterOTPmodal();
        toast.success(
          getTranslationForKeys(
            'successfully_subscribe_to_newsletter',
            translateKeys,
            defaultLang.value,
            'Subscribed to newsletter'
          )
          );
        if(loggedInUser){
          if(user.email === email){
            let newuser = {
              ...user,
              newsletter:true,
            }
            dispatch({ type: 'SET_USER', data: newuser });
          }
        }
        setEmail('');
      }else{
        
        clearBoxes();
      }
      setApiLoading(false);
  };
  const handleSubscribe = async () => {
    if (
      !simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'email',
          translateKeys,
          defaultLang.value,
          'email'
        )
      )
    ) {
      simpleValidator.current.showMessageFor(
        getTranslationForKeys(
          'email',
          translateKeys,
          defaultLang.value,
          'email'
        )
      );
      forceUpdate(1);
      return;
    }
    setApiLoading(true);
    let apiResonse = await dispatch(newsletterOtpSend({email}))
    setApiLoading(false);
    if (apiResonse) {
      togglenewsletterOTPmodal()
      clearBoxes();
    } 
  };
  const resendOTP = async () => {
    setApiLoading(true);
    let apiResonse = await dispatch(newsletterOtpSend({email}))
    if(apiResonse){
      toast.success(
        getTranslationForKeys(
          'otp_resend_success_message',
          translateKeys,
          defaultLang.value,
          'OTP resend successfully'
        )
      );
    }
    clearBoxes();
    setApiLoading(false);
  };
  return (
    <>
      {(!user || (user && !user.newsletter)) && (
        <section className='section-newsletter'>
          <h2 className='common-header'>
            {getTranslationForKeys(
              'subscribe newsletter',
              translateKeys,
              defaultLang.value,
              'Subscribe to our Newsletter'
            )}
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubscribe();
            }}
          >
            <div className='form-group'>
              <input
                className='form-control'
                type='text'
                placeholder={getTranslationForKeys(
                  'enter email',
                  translateKeys,
                  defaultLang.value,
                  'Enter your email address'
                )}
                onFocus={() => {
                  simpleValidator.current.hideMessageFor(getTranslationForKeys(
                    'email',
                    translateKeys,
                    defaultLang.value,
                    'email'
                  ))
                }}
                value={email}
                name={getTranslationForKeys(
                  'email',
                  translateKeys,
                  defaultLang.value,
                  'email'
                )}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
              <button
                class='btn auth-btn btn-signup ct-input-button'
                type='submit'
                style={
                  apiLoading
                    ? {
                      backgroundImage: 'url(/assets/images/loading.png)',
                      backgroundSize: '35px',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                    }
                    : {}
                }
              >
                {apiLoading ? (
                  ''
                ) : (
                  <>
                    {getTranslationForKeys(
                      'subscribe',
                      translateKeys,
                      defaultLang.value,
                      'Subscribe'
                    )}{' '}
                    <span class='svg-block'>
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
                        ></path>
                      </svg>
                    </span>
                  </>
                )}
              </button>
              
            </div>
            <small className='text-danger'>
                          {simpleValidator.current.message(
                            getTranslationForKeys(
                              'email',
                              translateKeys,
                              defaultLang.value,
                              'email'
                            ),
                            email,
                            `required:${email}|email`,
                            { className: 'error-message ml-4' }
                          )}
                        </small>
          </form>
          <Modal isOpen={newsletterOTPmodal}
            toggle={togglenewsletterOTPmodal}
            size='xl'
            centered='true'
            className='custom-popup-wrapper'
          >
            <ModalBody className='p-0 rounded-0'>
              <button className='btn popup-close-btn' onClick={togglenewsletterOTPmodal}>
                <Icon.X size={26} />
              </button>
              <div className='modal-inner-wrapper'>
                <div className='left-logo-portion'>
                  <img
                    src='/assets/images/left-portion-bg.svg'
                    alt='main-background'
                    className='main-bg-image'
                  />
                  <div className='logo-wrap'>
                    <img src='/assets/images/logo-left.svg' alt='main-logo' />
                  </div>
                  <div className='bottom-logo'>
                    <img src='/assets/images/bottom-logo.png' alt='bottom-logo' />
                  </div>
                </div>
                <div className='right-portion-main-wrapper'>
                  <div className='wrapper-content'>
                    <div className='wrapper-box position-relative'>
                      <div className='title-wrapper mb-18'>
                        <h1 className='main-title mb-0 text-center'>
                          {getTranslationForKeys(
                            'enter otp',
                            translateKeys,
                            defaultLang.value,
                            'Enter OTP'
                          )}
                        </h1>
                      </div>
                      <div className='sub-title-wrapper mb-30'>
                        <h5 className='mb-0'>
                        {getTranslationForKeys(
                            'newsletter_otp_popup_message',
                            translateKeys,
                            defaultLang.value,
                            'To subscribe in our newsletter please enter verification code sent to your registered email address.'
                          )}
                          </h5>
                      </div>
                      <Form
                        onSubmit={(e) => e.preventDefault()}
                        className='mb-15'
                      >
                        <div className='mb-30'>
                          <ul className='otp-element-list mb-30'>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_1}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text1'
                                  id='code1'
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  value={code1}
                                  onChange={(e) => {
                                    changeOTP(e, 1);
  
                                    if (e.target.value) {
                                      code_2.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_2}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text2'
                                  id='code2'
                                  value={code2}
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  onChange={(e) => {
                                    changeOTP(e, 2);
                                    if (e.target.value) {
                                      code_3.current.focus();
                                    } else {
                                      code_1.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_3}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text3'
                                  id='code3'
                                  value={code3}
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  onChange={(e) => {
                                    changeOTP(e, 3);
                                    if (e.target.value) {
                                      code_2.current.focus();
                                    } else {
                                      code_4.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_4}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text4'
                                  value={code4}
                                  id='code4'
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  onChange={(e) => {
                                    changeOTP(e, 4);
                                    if (e.target.value) {
                                      code_5.current.focus();
                                    } else {
                                      code_3.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_5}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text5'
                                  id='code5'
                                  value={code5}
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  onChange={(e) => {
                                    changeOTP(e, 5);
                                    if (e.target.value) {
                                      code_6.current.focus();
                                    } else {
                                      code_4.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                            <li className='otp-element'>
                              <FormGroup className=''>
                                <Input
                                  ref={code_6}
                                  type='text'
                                  pattern='[0-9]*'
                                  name='text6'
                                  id='code6'
                                  value={code6}
                                  autoFocus={true}
                                  maxLength='1'
                                  placeholder=''
                                  onChange={(e) => {
                                    changeOTP(e, 6);
                                    if (!e.target.value) {
                                      code_5.current.focus();
                                    }
                                  }}
                                />
                                <span className='ps-border'></span>
                                <span className='box-tail tail1'></span>
                                <span className='box-tail tail2'></span>
                              </FormGroup>
                            </li>
                          </ul>
                          <div className='text-center'>
                          {otpError && (
                            <small className='text-danger'>{otpErrorMsg}</small>
                          )}
                        </div>
                        </div>
                        <div className='sub-title-wrapper mb-30'>
                          <h5 className='mb-0'>
                            {getTranslationForKeys(
                              `didn't receive message`,
                              translateKeys,
                              defaultLang.value,
                              `Didn't receive a code?`
                            )}
                            <br />
                            <span className='resend-link'  onClick={() => resendOTP()} > {getTranslationForKeys(
                              `resend`,
                              translateKeys,
                              defaultLang.value,
                              `Resend`
                            )} </span>
                          </h5>
                        </div>
                        <button 
                        onClick={() => verify()}
                        disabled={apiLoading}
                        className='custom-primary width-100' 
                        style={
                          apiLoading
                            ? {
                                backgroundImage:
                                  'url(/assets/images/loading.png)',
                                backgroundSize: '35px',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                              }
                            : {}
                        }
                        >
                          {apiLoading
                          ? ''
                          : getTranslationForKeys(
                            'subscribe',
                            translateKeys,
                            defaultLang.value,
                            'Subscribe'
                          )}
                        </button>
                      </Form>
                    </div>
                  </div>
                </div>
              </div>
            </ModalBody>
          </Modal>
        </section>
      )}
    </>
  );
}
