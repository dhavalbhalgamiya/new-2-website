import React, { useState, useRef } from 'react';

import { Modal, ModalBody, Form, FormGroup, Input } from 'reactstrap';
import * as Icon from 'react-feather';
import firebase from '../../constants/firebase';
import { useDispatch, useSelector } from 'react-redux';
import { ChangePassword } from '../../redux/actions/home';
import SimpleReactValidator from 'simple-react-validator';
import { toast } from 'react-toastify';
import { getTranslationForKeys } from '../../constants/util';
function useToggleState(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = React.useCallback(() => {
    setValue((v) => !v);
  }, []);
  return [value, toggle];
}

export default function ChangePasswordModal({ toggle, translateKeys }) {
  const dispatch = useDispatch();
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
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
        in: getTranslationForKeys(
          'match_validation',
          translateKeys,
          defaultLang.value,
          'New Password and Confirm Password does not match.'
        ),
      },
    })
  );
  const [changePassmodal, setChangePassmodal] = useState(toggle);
  const togglemyProfileModel = () => {
    setChangePassmodal(!changePassmodal);
    dispatch({ type: 'SET_CHANGEPASSWORD_MODAL', data: false });
  };
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [isPassVisible2, setPassTogInput2] = useToggleState(false);
  const [isPassVisible3, setPassTogInput3] = useToggleState(false);
  const [isPassVisible4, setPassTogInput4] = useToggleState(false);
  const user = useSelector((state) => state.homeReducer.user);

  const handleChange = (e) => {
    let formDataCP = { ...formData };
    formDataCP = {
      ...formDataCP,
      [e.target.id]: e.target.value,
    };
    setFormData(formDataCP);
  };
  const handleUpdate = async () => {
    const formValid = simpleValidator.current.allValid();
    if (!formValid) {
      simpleValidator.current.showMessages();
      forceUpdate(1);
      return;
    }

    setIsApiLoading(true);
    let user = firebase.auth().currentUser;
    let cred = firebase.auth.EmailAuthProvider.credential(
      user.email,
      formData.oldPassword
    );
    user
      .reauthenticateWithCredential(cred)
      .then(async () => {
        let data = {
          password: formData.newPassword,
        };
        await dispatch(ChangePassword(data, translateKeys));
        setIsApiLoading(false);
      })
      .catch((error) => {
        if (error.code === 'auth/wrong-password') {
          toast.error(
            getTranslationForKeys(
              'current_password_validation',
              translateKeys,
              defaultLang.value,
              'Current Password is wrong!'
            )
          );
        }
        setIsApiLoading(false);
      });
    setIsApiLoading(false);
  };
  return (
    <Modal
      isOpen={changePassmodal}
      toggle={togglemyProfileModel}
      size='xl'
      centered='true'
      className='custom-popup-wrapper'
    >
      <ModalBody className='p-0 rounded-0'>
        <button className='btn popup-close-btn' onClick={togglemyProfileModel}>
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
              <div className='wrapper-box position-relative'>
                <div className='title-wrapper mb-30'>
                  <h1 className='main-title mb-0 text-center'>
                    {getTranslationForKeys(
                      'change password',
                      translateKeys,
                      defaultLang.value,
                      'Change Password'
                    )}
                  </h1>
                </div>
                <Form onSubmit={(e) => e.preventDefault()}>
                  <FormGroup className='mb-18 with-icon'>
                    <div className='position-relative'>
                      <Input
                        type={isPassVisible2 ? 'text' : 'password'}
                        name={getTranslationForKeys(
                          'old password',
                          translateKeys,
                          defaultLang.value,
                          'Old Password'
                        )}
                        id='oldPassword'
                        placeholder={getTranslationForKeys(
                          'old password',
                          translateKeys,
                          defaultLang.value,
                          'Old Password'
                        )}
                        autoComplete='false'
                        autoCorrect='false'
                        value={formData.oldPassword}
                        onChange={handleChange}
                      />
                      <div
                        className={`input-side-icons ${
                          isPassVisible2 ? 'pass-visible' : ''
                        }`}
                        onClick={setPassTogInput2}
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
                          'old password',
                          translateKeys,
                          defaultLang.value,
                          'Old Password'
                        ),
                        formData.oldPassword,
                        `required:${formData.oldPassword}|min:8:${formData.oldPassword}`,
                        { className: 'error-message' }
                      )}
                    </small>
                  </FormGroup>
                  <FormGroup className='mb-18 with-icon'>
                    <div className='position-relative'>
                      <Input
                        type={isPassVisible3 ? 'text' : 'password'}
                        name={getTranslationForKeys(
                          'new password',
                          translateKeys,
                          defaultLang.value,
                          'New Password'
                        )}
                        id='newPassword'
                        placeholder={getTranslationForKeys(
                          'new password',
                          translateKeys,
                          defaultLang.value,
                          'New Password'
                        )}
                        autoComplete='false'
                        autoCorrect='false'
                        value={formData.newPassword}
                        onChange={handleChange}
                      />
                      <div
                        className={`input-side-icons ${
                          isPassVisible3 ? 'pass-visible' : ''
                        }`}
                        onClick={setPassTogInput3}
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
                          'New Password'
                        ),
                        formData.newPassword,
                        `required:${formData.newPassword}|min:8:${formData.newPassword}`,
                        { className: 'error-message' }
                      )}
                    </small>
                  </FormGroup>
                  <FormGroup className='mb-18 with-icon'>
                    <div className='position-relative'>
                      <Input
                        type={isPassVisible4 ? 'text' : 'password'}
                        name={getTranslationForKeys(
                          'confirm password',
                          translateKeys,
                          defaultLang.value,
                          'Confirm Password'
                        )}
                        id='confirmPassword'
                        placeholder={getTranslationForKeys(
                          'confirm password',
                          translateKeys,
                          defaultLang.value,
                          'Confirm Password'
                        )}
                        autoComplete='false'
                        autoCorrect='false'
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                      <div
                        className={`input-side-icons ${
                          isPassVisible4 ? 'pass-visible' : ''
                        }`}
                        onClick={setPassTogInput4}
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
                        formData.confirmPassword,
                        `required:${formData.newPassword}|min:8:${formData.newPassword}|in:` +
                          formData.newPassword,
                        { className: 'error-message' }
                      )}
                    </small>
                  </FormGroup>

                  <button
                    className='custom-primary width-100'
                    type='button'
                    disabled={isApiLoading}
                    onClick={handleUpdate}
                    style={
                      isApiLoading
                        ? {
                            backgroundImage: 'url(/assets/images/loading.png)',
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
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
