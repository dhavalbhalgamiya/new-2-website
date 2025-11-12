import { React, useState, useRef } from 'react';

import { Modal, ModalBody, Form, FormGroup, Input } from 'reactstrap';
import * as Icon from 'react-feather';
import firebase from '../../constants/firebase';
import { useDispatch, useSelector } from 'react-redux';
import * as inputFun from '../../common-components/FormInputFunctions';
import {
  logIn,
  verifyOTP,
  forgotPasswordApi,
  resendOTPApi,
} from '../../redux/actions/home';
import { Slide, toast } from 'react-toastify';
import SimpleReactValidator from 'simple-react-validator';
import { getTranslationForKeys } from '../../constants/util';
export default function SignIn({ toggle, translateKeys }) {
  const [, forceUpdate] = useState();
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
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
        min: `:attribute ${getTranslationForKeys(
          'min_length',
          translateKeys,
          defaultLang.value,
          'must be atleast 8 characters'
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
  const [modal, setModal] = useState(toggle);
  const togglepop = () => {
    setModal(!modal);
    dispatch({ type: 'SET_SIGNIN_MODAL', data: false });
  };
  const [isForgotPassActive, setForgotPassActive] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [isOtp, setOtp] = useState(false);
  const [isPassVisible1, setPassVisible1] = useState(false);
  const [signupmodal, setSignupModal] = useState(false);
  const togglesignuppop = () => setSignupModal(!signupmodal);
  const [otpType, setOtpType] = useState('login');
  const [email, setEmail] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMsg, setOtpErrorMsg] = useState('');
  const [password, setPassword] = useState('');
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

  const dispatch = useDispatch();

  const signInUpToggle = async () => {
    await dispatch({ type: 'SET_SIGNIN_MODAL', data: false });
    await dispatch({ type: 'SET_SIGNUP_MODAL', data: true });
    setSignupModal(false);
  };
  const resendOTP = async () => {
    await dispatch(
      resendOTPApi({ purpose: 'login', translateKeys: translateKeys })
    );
  };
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
  const verify = async (type) => {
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

    if (type === 'login') {
      setIsApiLoading(true);
      let res = await dispatch(
        verifyOTP({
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
          purpose: 'login',
          translateKeys: translateKeys,
        })
      );
      if (!res) {
        clearBoxes();
      }
      setIsApiLoading(false);
    }
  };
  const forgotPassword = async () => {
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
    setIsApiLoading(true);
    // setModal(false);

    await dispatch(forgotPasswordApi({ data: { email: email } }));
    setOtpType('forgot');
    setIsApiLoading(false);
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
  const signIn = async () => {
    let isValid = true;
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
      isValid = false;
    }
    if (
      !simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'password',
          translateKeys,
          defaultLang.value,
          'password'
        )
      )
    ) {
      simpleValidator.current.showMessageFor(
        getTranslationForKeys(
          'password',
          translateKeys,
          defaultLang.value,
          'password'
        )
      );
      forceUpdate(1);
      isValid = false;
    }
    if (!isValid) {
      return;
    }
    setIsApiLoading(true);
    await firebase
      .auth()
      .signInWithEmailAndPassword(email, password)
      .then(async (res) => {
        let token = await firebase.auth().currentUser.getIdToken();
        let dataToSend = {
          data: { email: email, password: password },
          token: token,
        };
        let result = await dispatch(logIn(dataToSend));
        if (result) {
          clearBoxes();
          setOtp(!isOtp);
          setOtpType('login');
        }
        setIsApiLoading(false);
      })
      .catch(function (error) {
        // Handle Errors here.
        var errorCode = error.code;

        var errorMessage = error.message;
        if (errorCode === 'auth/wrong-password') {
          toast.error(
            getTranslationForKeys(
              'wrong_password_message',
              translateKeys,
              defaultLang.value,
              'Wrong Password!'
            ),
            {
              transition: Slide,
              autoClose: 4000,
            }
          );
        } else if (errorCode === 'auth/user-not-found') {
          toast.error(
            getTranslationForKeys(
              'user_not_found_message',
              translateKeys,
              defaultLang.value,
              'There is no user record corresponding to this identifier. The user may have been deleted.'
            ),
            {
              transition: Slide,
              autoClose: 4000,
            }
          );
        } else {
          toast.error(errorMessage, {
            transition: Slide,
            autoClose: 4000,
          });
        }
        setIsApiLoading(false);
      });
  };
  return (
    <>
      <Modal
        isOpen={modal}
        toggle={togglepop}
        size='xl'
        centered='true'
        className='custom-popup-wrapper'
        persist={true}
      >
        <ModalBody className='p-0 rounded-0'>
          <button className='btn popup-close-btn' onClick={togglepop}>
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
                {' '}
                <img src='/assets/images/logo-left.svg' alt='main-logo' />
              </div>
              <div className='bottom-logo'>
                <img src='/assets/images/bottom-logo.png' alt='bottom-logo' />
              </div>
            </div>
            <div className='right-portion-main-wrapper'>
              <div className='wrapper-content'>
                <div
                  className={`${isForgotPassActive || isOtp ? 'd-none' : ''}`}
                >
                  <div className='wrapper-box position-relative'>
                    <div className='title-wrapper mb-30'>
                      <h1 className='main-title mb-0 text-center'>
                        {getTranslationForKeys(
                          'welcome back',
                          translateKeys,
                          defaultLang.value,
                          'Welcome Back!'
                        )}
                      </h1>
                    </div>
                    <Form>
                      <FormGroup className='mb-18'>
                        <Input
                          type='email'
                          name={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'email'
                          )}
                          id='email'
                          placeholder={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'Email Address'
                          )}
                          onChange={(e) => setEmail(e.target.value)}
                        />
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
                            { className: 'error-message' }
                          )}
                        </small>
                      </FormGroup>
                      <FormGroup className='mb-18 with-icon'>
                        <div className='position-relative'>
                          <Input
                            type={isPassVisible1 ? 'text' : 'password'}
                            name={getTranslationForKeys(
                              'password',
                              translateKeys,
                              defaultLang.value,
                              'password'
                            )}
                            id='password'
                            placeholder={getTranslationForKeys(
                              'password',
                              translateKeys,
                              defaultLang.value,
                              'Password'
                            )}
                            autoComplete='false'
                            autoCorrect='false'
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <div
                            className={`input-side-icons ${
                              isPassVisible1 ? 'pass-visible' : ''
                            }`}
                            onClick={() => setPassVisible1(!isPassVisible1)}
                          >
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              width='24'
                              height='20'
                              viewBox='0 0 24 20'
                              fill='none'
                            >
                              <path
                                fill='#F58220'
                                d='M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z'
                              />
                            </svg>

                            {/* eye off icons end */}
                          </div>
                        </div>
                        <small className='text-danger'>
                          {simpleValidator.current.message(
                            getTranslationForKeys(
                              'password',
                              translateKeys,
                              defaultLang.value,
                              'password'
                            ),
                            password,
                            `required:${password}|min:8:${password}`,
                            { className: 'error-message' }
                          )}
                        </small>
                      </FormGroup>
                      <div className='ml-30 mb-30'>
                        <h5
                          className='custom-link'
                          onClick={() =>
                            setForgotPassActive(!isForgotPassActive)
                          }
                        >
                          {getTranslationForKeys(
                            'forgot password?',
                            translateKeys,
                            defaultLang.value,
                            'Forgot Password?'
                          )}
                        </h5>
                      </div>
                      <button
                        className='custom-primary width-100'
                        type='button'
                        disabled={isApiLoading}
                        onClick={() => signIn()}
                        style={
                          isApiLoading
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
                        {isApiLoading
                          ? ''
                          : getTranslationForKeys(
                              'sign in',
                              translateKeys,
                              defaultLang.value,
                              'Sign In'
                            )}
                      </button>
                    </Form>
                    <div className='sharpner'></div>
                  </div>
                  <div className='second-wrapper-box'>
                    <div className='mb-15 text-center'>
                      <h5 className='custom-black-link'>
                        {getTranslationForKeys(
                          `don't have an account?`,
                          translateKeys,
                          defaultLang.value,
                          `Don't have an account?`
                        )}{' '}
                      </h5>
                    </div>
                    <div className='text-center'>
                      <button
                        className='custom-black-transparent width-100'
                        onClick={() => signInUpToggle()}
                      >
                        {getTranslationForKeys(
                          `sign up`,
                          translateKeys,
                          defaultLang.value,
                          `Sign up`
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                {/* Forgot Password portion started */}
                <div className={`${isForgotPassActive ? '' : 'd-none'}`}>
                  <div className='wrapper-box position-relative'>
                    <div className='title-wrapper mb-18'>
                      <h1 className='main-title mb-0 text-center'>
                        {getTranslationForKeys(
                          'forgot password',
                          translateKeys,
                          defaultLang.value,
                          'Forgot Password'
                        )}
                      </h1>
                    </div>
                    <div className='sub-title-wrapper mb-30'>
                      <h5 className='mb-0'>
                        {getTranslationForKeys(
                          `forgot password message`,
                          translateKeys,
                          defaultLang.value,
                          `Please enter your registered email address to reset your password`
                        )}
                      </h5>
                    </div>
                    <Form>
                      <FormGroup className='mb-30'>
                        <Input
                          type='email'
                          name={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'email'
                          )}
                          id='email'
                          placeholder={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'Email Address'
                          )}
                          onChange={(e) => setEmail(e.target.value)}
                        />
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
                            { className: 'error-message' }
                          )}
                        </small>
                      </FormGroup>
                      <button
                        className='custom-primary width-100'
                        type='button'
                        disabled={isApiLoading}
                        onClick={() => forgotPassword()}
                        style={
                          isApiLoading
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
                        {isApiLoading
                          ? ''
                          : getTranslationForKeys(
                              'submit',
                              translateKeys,
                              defaultLang.value,
                              'Submit'
                            )}
                      </button>
                    </Form>
                    <div className='sharpner'></div>
                  </div>
                  <div className='second-wrapper-box'>
                    <div className='mb-15 text-center'>
                      <div
                        className='custom-black-link-extr d-flex align-items-center'
                        onClick={() => setForgotPassActive(!isForgotPassActive)}
                      >
                        {' '}
                        <span className='svg-back'>
                          {/* <svg
                            width='11'
                            height='21'
                            viewBox='0 0 11 21'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              d='M10.7315 19.8982C11.0895 19.5402 11.0895 18.9598 10.7315 18.6018L2.21302 10.0835L10.7315 1.56484C11.0895 1.20691 11.0895 0.626481 10.7315 0.268492C10.3735 -0.0894972 9.79312 -0.0894973 9.43513 0.268492L0.268461 9.4354C0.0965553 9.60731 -4.3014e-07 9.84045 -4.40766e-07 10.0835C-4.51392e-07 10.3266 0.0966163 10.5598 0.268522 10.7317L9.43519 19.8981C9.79312 20.2562 10.3735 20.2562 10.7315 19.8982Z'
                              fill='#373435'
                            />
                          </svg> */}
                          <img src='/assets/images/back.svg' alt='back' />
                        </span>
                        <span className='ct-back-link'>
                          {getTranslationForKeys(
                            'back',
                            translateKeys,
                            defaultLang.value,
                            'Back'
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Forgot Password portion ended */}

                {/*Email verification Otp pop up portion  start */}
                <div className={`${isOtp ? '' : 'd-none'}`}>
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
                          'otp message sign in',
                          translateKeys,
                          defaultLang.value,
                          'Please enter verification code sent to your registered email address to sign-in to your account.'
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
                                value={code1}
                                maxLength='1'
                                placeholder=''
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
                                placeholder=''
                                maxLength='1'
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
                                name='text3'
                                value={code3}
                                id='code3'
                                maxLength='1'
                                pattern='[0-9]*'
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
                                name='text4'
                                pattern='[0-9]*'
                                value={code4}
                                id='code4'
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
                                name='text5'
                                pattern='[0-9]*'
                                value={code5}
                                id='code5'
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
                                name='text6'
                                pattern='[0-9]*'
                                value={code6}
                                id='code6'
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
                          <br />{' '}
                          <span
                            className='resend-link'
                            onClick={() => resendOTP()}
                          >
                            {' '}
                            {getTranslationForKeys(
                              `resend`,
                              translateKeys,
                              defaultLang.value,
                              `Resend`
                            )}
                          </span>
                        </h5>
                      </div>
                      <button
                        className='custom-primary width-100'
                        onClick={() => verify(otpType)}
                        disabled={isApiLoading}
                        style={
                          isApiLoading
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
                        {isApiLoading
                          ? ''
                          : getTranslationForKeys(
                              'submit',
                              translateKeys,
                              defaultLang.value,
                              'Submit'
                            )}
                      </button>
                    </Form>
                    <div className='sharpner'></div>
                  </div>
                  <div className='second-wrapper-box'>
                    <div className='mb-15 text-center'>
                      <div
                        className='custom-black-link-extr d-flex align-items-center'
                        onClick={() => setOtp(!isOtp)}
                      >
                        {' '}
                        <span className='svg-back'>
                          <img src='/assets/images/back.svg' alt='back' />
                        </span>
                        <span className='ct-back-link'>
                          {getTranslationForKeys(
                            'back',
                            translateKeys,
                            defaultLang.value,
                            'Back'
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {/*Email verification Otp pop up portion  start */}
              </div>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
