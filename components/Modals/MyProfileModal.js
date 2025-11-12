import { React, useState, useEffect, useRef } from 'react';
import { Modal, ModalBody, FormGroup, Input, Form } from 'reactstrap';
import * as Icon from 'react-feather';

import { useDispatch, useSelector } from 'react-redux';
import { UpdateProfile } from '../../redux/actions/home';
import SimpleReactValidator from 'simple-react-validator';
import ReactCrop from '../ReactCrop';
import { toast } from 'react-toastify';
import {
  getTranslationForKeys,
  getTranslationForSorting,
} from '../../constants/util';
export default function MyProfileModal({ toggle, translateKeys }) {
  const dispatch = useDispatch();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [src, setSrc] = useState(null);
  const [togglePicture, setTogglePicture] = useState(false);
  const [finalImage, setFinalImage] = useState('');
  const [preview, setPreview] = useState(null);
  const [ext, setExt] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    image: '',
    previewImage: null,
  });
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [, forceUpdate] = useState();
  const simpleValidator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate: forceUpdate },
      messages: {
        alpha_space: `:attribute ${getTranslationForKeys(
          'alpha_space_validation',
          translateKeys,
          defaultLang.value,
          'may only contain letters and spaces.'
        )}`,
        max: `:attribute ${getTranslationForKeys(
          'max_length',
          translateKeys,
          defaultLang.value,
          'may not be greater than 20 characters.'
        )}`,
        required: `:attribute ${getTranslationForKeys(
          'is_required',
          translateKeys,
          defaultLang.value,
          'is required.'
        )}`,
        in: getTranslationForKeys(
          'match_validation',
          translateKeys,
          defaultLang.value,
          'New Password and Confirm Password does not match.'
        ),
        email: `:attribute ${getTranslationForKeys(
          'email_validation',
          translateKeys,
          defaultLang.value,
          'must be a valid email address.'
        )}`,
      },
    })
  );
  const [myProfileModel, setMyProfileModel] = useState(toggle);

  const togglemyProfileModel = () => {
    setMyProfileModel(!myProfileModel);
    dispatch({ type: 'SET_MYPROFILE_MODAL', data: false });
  };
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [crop, setCrop] = useState({ aspect: 16 / 9 });
  const user = useSelector((state) => state.homeReducer.user);
  useEffect(() => {
    let formDataCP = { ...formData };
    formDataCP = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      image: user.image,
    };
    setFormData(formDataCP);
  }, [user]);
  const handleChange = (e) => {
    let formDataCP = { ...formData };
    formDataCP = {
      ...formDataCP,
      [e.target.id]: e.target.value,
    };
    setFormData(formDataCP);
  };
  const handlePhotoSelect = (e) => {
    if (e.target.files[0]) {
      if (
        e.target.files[0].type !== 'image/jpeg' &&
        e.target.files[0].type !== 'image/png'
      ) {
        toast.error(
          getTranslationForKeys(
            'image_format_validation',
            translateKeys,
            defaultLang.value,
            'Image allows only jpg and png format files'
          )
        );
        setExt(e.target.files[0].type);
        return false;
      } else {
        setExt(e.target.files[0].type);
      }
      let image = e.target.files[0];
      setUploadedImage(image);

      let reader = new FileReader();
      reader.onload = (e) => {
        setSrc(e.target.result);
        setTogglePicture(true);
        let formDataCP = { ...formData };
        formDataCP = {
          ...formDataCP,
          previewImage: e.target.result,
        };
        setFormData(formDataCP);
      };
      reader.readAsDataURL(image);
    }
  };
  const handleUpdate = async () => {
    const formValid = simpleValidator.current.allValid();
    if (!formValid) {
      simpleValidator.current.showMessages();
      forceUpdate(1);
      return;
    }
    let form = new FormData();
    form.append('firstName', formData.firstName);
    form.append('lastName', formData.lastName);
    form.append('email', formData.email);
    form.append('image', formData.image);
    if (finalImage) {
      form.append('uploadedImage', finalImage);
    }
    setIsApiLoading(true);
    await dispatch(UpdateProfile(form, translateKeys));
    setIsApiLoading(false);
  };

  return (
    <Modal
      isOpen={myProfileModel}
      toggle={togglemyProfileModel}
      size='xl'
      centered='true'
      className='custom-popup-wrapper my-profile-model'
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
                      'my profile',
                      translateKeys,
                      defaultLang.value,
                      'My Profile'
                    )}
                  </h1>
                </div>
                <ReactCrop
                  isOpen={togglePicture}
                  src={src}
                  toggle={setTogglePicture}
                  setFinal={setFinalImage}
                  setPreview={setPreview}
                  type={ext}
                />
                <div className='user-img-box'>
                  <div
                    className='user-img'
                    style={{
                      backgroundImage: !preview
                        ? formData.image
                          ? `url(${formData.image})`
                          : 'url(/assets/images/user_icon.png)'
                        : `url(${preview})`,
                    }}
                  ></div>
                  <div className='img-uplod'>
                    <input type='file' onChange={handlePhotoSelect} />

                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 17 17'
                    >
                      <path
                        fill='#fff'
                        d='M11.242 9.614A2.745 2.745 0 018.5 12.355a2.744 2.744 0 01-2.741-2.741A2.744 2.744 0 018.5 6.872a2.745 2.745 0 012.742 2.742zM17 5.72v7.788a1.88 1.88 0 01-1.88 1.88H1.88A1.88 1.88 0 010 13.507V5.72a1.88 1.88 0 011.88-1.88h2.312v-.65c0-.908.736-1.645 1.645-1.645h5.326c.91 0 1.645.737 1.645 1.645v.65h2.312A1.88 1.88 0 0117 5.72zm-4.348 3.894A4.156 4.156 0 008.5 5.462a4.156 4.156 0 00-4.151 4.152A4.156 4.156 0 008.5 13.765a4.156 4.156 0 004.152-4.151z'
                      />
                    </svg>
                  </div>
                </div>
                <Form onSubmit={(e) => e.preventDefault()}>
                  <FormGroup className='mb-18'>
                    <Input
                      type='text'
                      name={getTranslationForKeys(
                        'firstName',
                        translateKeys,
                        defaultLang.value,
                        'First Name'
                      )}
                      value={formData.firstName}
                      onChange={handleChange}
                      id='firstName'
                      placeholder={getTranslationForKeys(
                        'firstName',
                        translateKeys,
                        defaultLang.value,
                        'First Name'
                      )}
                    />
                    <small className='text-danger'>
                      {simpleValidator.current.message(
                        getTranslationForKeys(
                          'firstName',
                          translateKeys,
                          defaultLang.value,
                          'First Name'
                        ),
                        formData.firstName,
                        'required|max:20|alpha_space',
                        { className: 'error-message' }
                      )}
                    </small>
                  </FormGroup>
                  <FormGroup className='mb-18'>
                    <Input
                      type='text'
                      name={getTranslationForKeys(
                        'lastName',
                        translateKeys,
                        defaultLang.value,
                        'Last Name'
                      )}
                      id='lastName'
                      onChange={handleChange}
                      value={formData.lastName}
                      placeholder={getTranslationForKeys(
                        'lastName',
                        translateKeys,
                        defaultLang.value,
                        'Last Name'
                      )}
                    />
                    <small className='text-danger'>
                      {simpleValidator.current.message(
                        getTranslationForKeys(
                          'lastName',
                          translateKeys,
                          defaultLang.value,
                          'Last Name'
                        ),
                        formData.lastName,
                        'required|max:20|alpha_space',
                        { className: 'error-message' }
                      )}
                    </small>
                  </FormGroup>
                  <FormGroup className='mb-18'>
                    <Input
                      type='email'
                      name={getTranslationForKeys(
                        'email',
                        translateKeys,
                        defaultLang.value,
                        'Email Address'
                      )}
                      id='email'
                      disabled
                      onChange={handleChange}
                      value={formData.email}
                      placeholder={getTranslationForKeys(
                        'email',
                        translateKeys,
                        defaultLang.value,
                        'Email Address'
                      )}
                      disabled
                    />
                    <small className='text-danger'>
                      {simpleValidator.current.message(
                        getTranslationForKeys(
                          'email',
                          translateKeys,
                          defaultLang.value,
                          'Email Address'
                        ),
                        formData.email,
                        'required|email',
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
