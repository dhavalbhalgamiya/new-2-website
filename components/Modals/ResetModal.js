import { React, useState, useEffect, useRef } from 'react';

import { Modal, ModalBody, Form, FormGroup, Input } from 'reactstrap';
import * as Icon from 'react-feather';

import { useDispatch, useSelector } from 'react-redux';
import * as inputFun from '../../common-components/FormInputFunctions';
import {
  verifyforgotPasswordApi,
  resetPasswordApi,
  forgotPasswordApi,
} from '../../redux/actions/home';
import SimpleReactValidator from 'simple-react-validator';
import { getTranslationForKeys } from '../../constants/util';
export default function ResetModal({ toggle, translateKeys }) {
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
        in: getTranslationForKeys(
          'match_validation',
          translateKeys,
          defaultLang.value,
          'New Password and Confirm Password does not match.'
        ),
      },
    })
  );
  const [resetPassModal, setresetPassModal] = useState(toggle);
  const toggleResetPassModal = () => setresetPassModal(!resetPassModal);
  const [isPassVisible5, setPassVisible5] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [isPassVisible6, setPassVisible6] = useState(false);
  const [isResetPassOtp, setResetPassOtp] = useState(toggle);
  const user = useSelector((state) => state.homeReducer.user);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMsg, setOtpErrorMsg] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [code4, setCode4] = useState('');
  const [code5, setCode5] = useState('');
  const [code6, setCode6] = useState('');
  const dispatch = useDispatch();
  const resetPassword = async () => {
    let isValid = true;
    if (
      !simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'new password',
          translateKeys,
          defaultLang.value,
          'new password'
        )
      )
    ) {
      simpleValidator.current.showMessageFor(
        getTranslationForKeys(
          'new password',
          translateKeys,
          defaultLang.value,
          'new password'
        )
      );
      forceUpdate(1);
      isValid = false;
    }
    if (
      !simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'confirm password',
          translateKeys,
          defaultLang.value,
          'Confirm Password'
        )
      )
    ) {
      simpleValidator.current.showMessageFor(
        getTranslationForKeys(
          'confirm password',
          translateKeys,
          defaultLang.value,
          'Confirm Password'
        )
      );
      forceUpdate(1);
      isValid = false;
    }
    if (!isValid) {
      return;
    }
    setIsApiLoading(true);
    await dispatch(
      resetPasswordApi({ password: password, translateKeys: translateKeys })
    );
    setIsApiLoading(false);
    setresetPassModal(false);
  };
  const resendOTP = async () => {
    if (user && user.email) {
      await dispatch(forgotPasswordApi({ data: { email: user.email } }));
    }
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
      verifyforgotPasswordApi({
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
      })
    );
    if (res) {
      setResetPassOtp(!isResetPassOtp);
    } else {
      clearBoxes();
    }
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
  return (
    <Modal
      isOpen={resetPassModal}
      toggle={toggleResetPassModal}
      size='xl'
      centered='true'
      className='custom-popup-wrapper'
    >
      <ModalBody className='p-0 rounded-0'>
        <button className='btn popup-close-btn' onClick={toggleResetPassModal}>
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
              <div className={`${isResetPassOtp ? 'd-none' : ''}`}>
                <div className='wrapper-box position-relative'>
                  <div className='title-wrapper mb-30'>
                    <h1 className='main-title mb-0 text-center'>
                      {getTranslationForKeys(
                        'reset password',
                        translateKeys,
                        defaultLang.value,
                        'Reset Password'
                      )}
                    </h1>
                  </div>
                  <Form>
                    <FormGroup className='mb-18 with-icon'>
                      <div className='position-relative'>
                        <Input
                          type={isPassVisible5 ? 'text' : 'password'}
                          name={getTranslationForKeys(
                            'new password',
                            translateKeys,
                            defaultLang.value,
                            'new password'
                          )}
                          id='password'
                          placeholder={getTranslationForKeys(
                            'new password',
                            translateKeys,
                            defaultLang.value,
                            'New Password'
                          )}
                          autoComplete='false'
                          autoCorrect='false'
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <div
                          className={`input-side-icons ${
                            isPassVisible5 ? 'pass-visible' : ''
                          }`}
                          onClick={() => setPassVisible5(!isPassVisible5)}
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
                            'new password',
                            translateKeys,
                            defaultLang.value,
                            'new password'
                          ),
                          password,
                          `required:${password}|min:8:${password}`,
                          { className: 'error-message' }
                        )}
                      </small>
                    </FormGroup>
                    <FormGroup className='mb-18 with-icon'>
                      <div className='position-relative'>
                        <Input
                          type={isPassVisible6 ? 'text' : 'password'}
                          name={getTranslationForKeys(
                            'confirm password',
                            translateKeys,
                            defaultLang.value,
                            'Confirm Password'
                          )}
                          id='password'
                          placeholder={getTranslationForKeys(
                            'confirm new password',
                            translateKeys,
                            defaultLang.value,
                            'Confirm New Password'
                          )}
                          autoComplete='false'
                          autoCorrect='false'
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <div
                          className={`input-side-icons ${
                            isPassVisible6 ? 'pass-visible' : ''
                          }`}
                          onClick={() => setPassVisible6(!isPassVisible6)}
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
                            'confirm password',
                            translateKeys,
                            defaultLang.value,
                            'Confirm Password'
                          ),
                          confirmPassword,
                          `required:${confirmPassword}|min:8:${confirmPassword}|in:` +
                            password,
                          { className: 'error-message' }
                        )}
                      </small>
                    </FormGroup>

                    <button
                      className='custom-primary width-100'
                      type='button'
                      onClick={() => resetPassword()}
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
                            'save',
                            translateKeys,
                            defaultLang.value,
                            'Save'
                          )}
                    </button>
                  </Form>
                  <div className='sharpner'></div>
                </div>
              </div>

              {/*Email verification Otp pop up portion  start */}
              <div className={`${isResetPassOtp ? '' : 'd-none'}`}>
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
                        'otp message reset',
                        translateKeys,
                        defaultLang.value,
                        'To reset your password please enter verification code sent to your registered email address.'
                      )}
                    </h5>
                  </div>
                  <Form onSubmit={(e) => e.preventDefault()} className='mb-15'>
                    <div className='mb-30'>
                      <ul className='otp-element-list mb-30'>
                        <li className='otp-element'>
                          <FormGroup className=''>
                            <Input
                              type='text'
                              pattern='[0-9]*'
                              name='text'
                              id='code1'
                              autoFocus
                              value={code1}
                              maxLength='1'
                              placeholder=''
                              onChange={(e) => changeOTP(e, 1)}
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
                              id='code2'
                              value={code2}
                              placeholder=''
                              maxLength='1'
                              onChange={(e) => changeOTP(e, 2)}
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
                              placeholder=''
                              onChange={(e) => changeOTP(e, 3)}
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
                              placeholder=''
                              onChange={(e) => changeOTP(e, 4)}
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
                              id='code5'
                              value={code5}
                              maxLength='1'
                              placeholder=''
                              onChange={(e) => changeOTP(e, 5)}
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
                              id='code6'
                              value={code6}
                              maxlength='1'
                              placeholder=''
                              onChange={(e) => changeOTP(e, 6)}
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
                      onClick={() => verify()}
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
  );
}
