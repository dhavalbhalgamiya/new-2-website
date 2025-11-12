import { React, useState, useRef } from 'react';

import { Modal, ModalBody, Form, FormGroup, Input } from 'reactstrap';
import * as Icon from 'react-feather';
import firebase from '../../constants/firebase';
import * as inputFun from '../../common-components/FormInputFunctions';
import { signUp, verifyOTP, resendOTPApi } from '../../redux/actions/home';
import { getTranslationForKeys } from '../../constants/util';
import { useDispatch, useSelector } from 'react-redux';
import { Slide, toast } from 'react-toastify';
import SimpleReactValidator from 'simple-react-validator';
export default function Signup({ toggle, translateKeys }) {
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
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
  const dispatch = useDispatch();

  const [signupmodal, setSignupModal] = useState(toggle);
  const togglesignuppop = () => {
    setSignupModal(!signupmodal);
    dispatch({ type: 'SET_SIGNUP_MODAL', data: false });
  };
  const [issignupOtp, setsignupOtp] = useState(false);
  const [isAgree, setIsAgree] = useState(false);
  const [isAgreeToNews, setIsAgreeToNews] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [isPassVisible, setPassVisible] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMsg, setOtpErrorMsg] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [code4, setCode4] = useState('');
  const [code5, setCode5] = useState('');
  const [code6, setCode6] = useState('');
  const user = useSelector((state) => state.homeReducer.user);
  const [modal, setModal] = useState(false);
  const togglepop = () => setModal(!modal);
  const resendOTP = async () => {
    await dispatch(
      resendOTPApi({ purpose: 'registration', translateKeys: translateKeys })
    );
  };
  const signInUpToggle = () => {
    dispatch({ type: 'SET_SIGNUP_MODAL', data: false });
    dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
    setModal(false);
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
  const signupApi = async () => {
    const formValid = simpleValidator.current.allValid();
    if (!formValid) {
      simpleValidator.current.showMessages();
      forceUpdate(1);
      return;
    }
    if (!isAgree) {
      toast.error(
        getTranslationForKeys(
          't&c_validation',
          translateKeys,
          defaultLang.value,
          'Please accept Terms & Conditions and Privacy Policy to continue.'
        ),
        {
          transition: Slide,
          autoClose: 4000,
        }
      );
      return;
    }
    setIsApiLoading(true);
    await firebase
      .auth()
      .createUserWithEmailAndPassword(email, password)
      .then(async (res) => {
        let token = await firebase.auth().currentUser.getIdToken();
        let dataToSend = {
          data: {
            email: email,
            password: password,
            firstName,
            lastName,
            newsletter: isAgreeToNews,
          },
          token: token,
        };
        await dispatch(signUp(dataToSend));
        clearBoxes();
        setIsApiLoading(false);
        setsignupOtp(!issignupOtp);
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
        } else if (errorCode === 'auth/email-already-in-use') {
          toast.error(
            getTranslationForKeys(
              'email_already_use_message',
              translateKeys,
              defaultLang.value,
              'The email address is already in use by another account.'
            ),
            {
              transition: Slide,
              autoClose: 4000,
            }
          );
        } else {
        }
        setIsApiLoading(false);
      });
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
        purpose: 'registration',
        translateKeys: translateKeys,
      })
    );
    if (!res) {
      clearBoxes();
    }
    setIsApiLoading(false);
  };
  {
    /* sign up modal start */
  }
  return (
    <>
      <Modal
        isOpen={signupmodal}
        toggle={togglesignuppop}
        size='xl'
        centered='true'
        className='custom-popup-wrapper'
      >
        <ModalBody className='p-0 rounded-0'>
          <button className='btn popup-close-btn' onClick={togglesignuppop}>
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
                <div className={`${issignupOtp ? 'd-none' : ''}`}>
                  <div className='wrapper-box position-relative'>
                    <div className='title-wrapper mb-30'>
                      <h1 className='main-title mb-0 text-center'>
                        {getTranslationForKeys(
                          'sign up title',
                          translateKeys,
                          defaultLang.value,
                          'Sign up and Start exploring'
                        )}
                      </h1>
                    </div>
                    <Form>
                      <div className='row userDetail-row'>
                        <div className='col-sm-6 userDetail-col'>
                          <FormGroup className='mb-18'>
                            <Input
                              type='text'
                              name={getTranslationForKeys(
                                'firstName',
                                translateKeys,
                                defaultLang.value,
                                'First Name'
                              )}
                              id='Firstname'
                              placeholder={getTranslationForKeys(
                                'firstName',
                                translateKeys,
                                defaultLang.value,
                                'First Name'
                              )}
                              className=''
                              onChange={(e) => {
                                setFirstName(e.target.value);
                              }}
                            />
                            <small className='text-danger'>
                              {simpleValidator.current.message(
                                getTranslationForKeys(
                                  'firstName',
                                  translateKeys,
                                  defaultLang.value,
                                  'First Name'
                                ),
                                firstName,
                                `required:${firstName}|max:20`,
                                { className: 'error-message' }
                              )}
                            </small>
                          </FormGroup>
                        </div>
                        <div className='col-sm-6 userDetail-col'>
                          <FormGroup className='mb-18'>
                            <Input
                              type='text'
                              name={getTranslationForKeys(
                                'lastName',
                                translateKeys,
                                defaultLang.value,
                                'Last Name'
                              )}
                              id='lastname'
                              placeholder={getTranslationForKeys(
                                'lastName',
                                translateKeys,
                                defaultLang.value,
                                'Last Name'
                              )}
                              onChange={(e) => {
                                setLastName(e.target.value);
                              }}
                            />
                            <small className='text-danger'>
                              {simpleValidator.current.message(
                                getTranslationForKeys(
                                  'lastName',
                                  translateKeys,
                                  defaultLang.value,
                                  'Last Name'
                                ),
                                lastName,
                                `required:${lastName}|max:20`,
                                { className: 'error-message' }
                              )}
                            </small>
                          </FormGroup>
                        </div>
                      </div>
                      <FormGroup className='mb-18'>
                        <Input
                          type='email'
                          name={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'Email address'
                          )}
                          id='email'
                          placeholder={getTranslationForKeys(
                            'email',
                            translateKeys,
                            defaultLang.value,
                            'Email address'
                          )}
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                        />
                        <small className='text-danger'>
                          {simpleValidator.current.message(
                            getTranslationForKeys(
                              'email',
                              translateKeys,
                              defaultLang.value,
                              'Email address'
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
                            type={isPassVisible ? 'text' : 'password'}
                            name={getTranslationForKeys(
                              'password',
                              translateKeys,
                              defaultLang.value,
                              'Password'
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
                            onChange={(e) => {
                              setPassword(e.target.value);
                            }}
                          />
                          <div
                            className={`input-side-icons ${
                              isPassVisible ? 'pass-visible' : ''
                            }`}
                            onClick={() => setPassVisible(!isPassVisible)}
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
                          </div>
                        </div>
                        <small className='text-danger'>
                          {simpleValidator.current.message(
                            getTranslationForKeys(
                              'password',
                              translateKeys,
                              defaultLang.value,
                              'Password'
                            ),
                            password,
                            `required:${password}|min:8:${password}`,
                            { className: 'error-message' }
                          )}
                        </small>
                      </FormGroup>
                      <div className='ml-15 mb-1 checkbox-wrapper'>
                        <span className='custom-cck'>
                          <div class='round'>
                            <input
                              type='checkbox'
                              name='agree'
                              checked={isAgree}
                              onChange={() => {
                                setIsAgree(!isAgree);
                              }}
                              id='agree'
                            />
                            <label for='checkbox'></label>
                          </div>
                        </span>
                        <span class='ml-15'>
                          <span className='h5'>
                            {getTranslationForKeys(
                              'sign up check1',
                              translateKeys,
                              defaultLang.value,
                              'By creating an account, you agree to the'
                            )}
                            {/* By creating an account, you agree to the */}
                          </span>{' '}
                          <span className='h5 ct-link'>
                            <a href='/termsconditions'>
                              {' '}
                              {getTranslationForKeys(
                                'terms & conditions',
                                translateKeys,
                                defaultLang.value,
                                'Terms & Conditions'
                              )}
                            </a>
                          </span>{' '}
                          <span className='h5'>&</span>{' '}
                          <span className='h5 ct-link'>
                            <a href='/privacypolicy'>
                              {' '}
                              {getTranslationForKeys(
                                'privacy policy',
                                translateKeys,
                                defaultLang.value,
                                'Privacy Policy'
                              )}
                            </a>
                          </span>
                        </span>
                      </div>
                      <div className='ml-15 mb-3 checkbox-wrapper'>
                        <span className='custom-cck'>
                          <div class='round'>
                            <input
                              type='checkbox'
                              name='agreenews'
                              checked={isAgreeToNews}
                              onChange={() => setIsAgreeToNews(!isAgreeToNews)}
                              id='newslatter'
                            />
                            <label for='checkbox'></label>
                          </div>
                        </span>
                        <span class='ml-15'>
                          <span className='h5'>
                            {getTranslationForKeys(
                              'sign up check2',
                              translateKeys,
                              defaultLang.value,
                              'I would like to receive helpful information,updates, news and promotions throught the New2 newsletter.'
                            )}
                          </span>
                        </span>
                      </div>
                      <button
                        className='custom-primary width-100'
                        type='button'
                        disabled={isApiLoading}
                        onClick={() => signupApi()}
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
                              'sign up',
                              translateKeys,
                              defaultLang.value,
                              'Sign up'
                            )}
                      </button>
                    </Form>
                    <div className='sharpner'></div>
                  </div>
                  <div className='second-wrapper-box'>
                    <div className='mb-15 text-center'>
                      <h5 className='custom-black-link'>
                        {getTranslationForKeys(
                          'already account message',
                          translateKeys,
                          defaultLang.value,
                          'Already have an account?'
                        )}{' '}
                      </h5>
                    </div>
                    <div className='text-center'>
                      <button
                        className='custom-black-transparent width-100'
                        onClick={() => signInUpToggle()}
                      >
                        {getTranslationForKeys(
                          'sign in',
                          translateKeys,
                          defaultLang.value,
                          'Sign In'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                {/*Email verification Otp pop up portion  start */}
                <div className={`${issignupOtp ? '' : 'd-none'}`}>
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
                        {/* To sign up your account please enter verification code
                        sent to your registered email address. */}
                        {getTranslationForKeys(
                          'otp message',
                          translateKeys,
                          defaultLang.value,
                          'To sign up your account please enter verification code sent to your registered email address.'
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
                                type='text'
                                pattern='[0-9]*'
                                name='otp'
                                id='code1'
                                autoFocus
                                value={code1}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 1)}
                                placeholder=''
                              />
                              <span className='ps-border'></span>
                              <span className='box-tail tail1'></span>
                              <span className='box-tail tail2'></span>
                            </FormGroup>
                          </li>
                          <li className='otp-element'>
                            <FormGroup className=''>
                              <Input
                                type='text'
                                pattern='[0-9]*'
                                name='otp'
                                id='code2'
                                value={code2}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 2)}
                                placeholder=''
                              />
                              <span className='ps-border'></span>
                              <span className='box-tail tail1'></span>
                              <span className='box-tail tail2'></span>
                            </FormGroup>
                          </li>
                          <li className='otp-element'>
                            <FormGroup className=''>
                              <Input
                                type='text'
                                pattern='[0-9]*'
                                name='text'
                                id='code3'
                                value={code3}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 3)}
                                placeholder=''
                              />
                              <span className='ps-border'></span>
                              <span className='box-tail tail1'></span>
                              <span className='box-tail tail2'></span>
                            </FormGroup>
                          </li>
                          <li className='otp-element'>
                            <FormGroup className=''>
                              <Input
                                type='text'
                                pattern='[0-9]*'
                                name='text'
                                id='code4'
                                value={code4}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 4)}
                                placeholder=''
                              />
                              <span className='ps-border'></span>
                              <span className='box-tail tail1'></span>
                              <span className='box-tail tail2'></span>
                            </FormGroup>
                          </li>
                          <li className='otp-element'>
                            <FormGroup className=''>
                              <Input
                                type='text'
                                pattern='[0-9]*'
                                id='code5'
                                value={code5}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 5)}
                                placeholder=''
                              />
                              <span className='ps-border'></span>
                              <span className='box-tail tail1'></span>
                              <span className='box-tail tail2'></span>
                            </FormGroup>
                          </li>
                          <li className='otp-element'>
                            <FormGroup className=''>
                              <Input
                                type='text'
                                pattern='[0-9]*'
                                id='code6'
                                value={code6}
                                maxLength='1'
                                onChange={(e) => changeOTP(e, 6)}
                                placeholder=''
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
                        disabled={isApiLoading}
                        onClick={() => {
                          verify();
                        }}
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
                              `submit`,
                              translateKeys,
                              defaultLang.value,
                              `Submit`
                            )}
                      </button>
                    </Form>
                    <div className='sharpner'></div>
                  </div>
                  <div className='second-wrapper-box'>
                    <div className='mb-15 text-center'>
                      <div
                        className='custom-black-link-extr d-flex align-items-center'
                        onClick={() => setsignupOtp(!issignupOtp)}
                      >
                        {' '}
                        <span className='svg-back'>
                          <img src='/assets/images/back.svg' alt='back' />
                        </span>
                        <span className='ct-back-link'>
                          {getTranslationForKeys(
                            `back`,
                            translateKeys,
                            defaultLang.value,
                            `Back`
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
