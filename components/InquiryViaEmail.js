import React, { useRef, useEffect, useState } from 'react';
import {
  Row,
  Col,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Input,
  Container,
  Form,
  FormGroup,
  Button,
} from 'reactstrap';
import { useSelector } from 'react-redux';

import SimpleReactValidator from 'simple-react-validator';
import { api } from '../api/api';
import { toast } from 'react-toastify';

import { getTranslationForKeys } from '../constants/util';

export default function InquiryViaEmail({ translateKeys, language }) {
  const [lang, setLang] = useState(language);
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const [, forceUpdate] = useState();
  useEffect(() => {
    // setLang(defaultLang);

    console.log(defaultLang, 'lang...');
  }, [defaultLang]);

  const user = useSelector((state) => state.homeReducer.user);
  const loggedInUser = useSelector((state) => state.homeReducer.login);

  const simpleValidator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate: forceUpdate },
      messages: {
        in: getTranslationForKeys(
          'match_validation',
          translateKeys,
          defaultLang.value,
          'New Password and Confirm Password does not match.'
        ),
        required: `:attribute ${getTranslationForKeys(
          'is_required',
          translateKeys,
          defaultLang.value,
          'is required.'
        )}`,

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
        email: `:attribute ${getTranslationForKeys(
          'email_validation',
          translateKeys,
          defaultLang.value,
          'must be a valid email address.'
        )}`,
      },
    })
  );
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    if (defaultLang.value) {
      simpleValidator.current.visibleFields = [];
      simpleValidator.current.hideMessages();
    }
  }, [loggedInUser, defaultLang]);

  const [isApiLoading, setIsApiLoading] = useState(false);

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
    if (!loggedInUser) {
      if (!formValid) {
        simpleValidator.current.showMessages();
        forceUpdate(1);
        return;
      }
    } else {
      let subjectVal = simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'subject',
          translateKeys,
          defaultLang.value,
          'subject'
        )
      );
      let messageVal = simpleValidator.current.fieldValid(
        getTranslationForKeys(
          'message_field',
          translateKeys,
          defaultLang.value,
          'message'
        )
      );
      if (!subjectVal || !messageVal) {
        simpleValidator.current.showMessageFor(
          getTranslationForKeys(
            'subject',
            translateKeys,
            defaultLang.value,
            'subject'
          )
        );
        simpleValidator.current.showMessageFor(
          getTranslationForKeys(
            'message_field',
            translateKeys,
            defaultLang.value,
            'message'
          )
        );
        forceUpdate(1);
        return;
      }
    }
    let data = {
      firstName: loggedInUser ? user.firstName : formData.firstName,
      lastName: loggedInUser ? user.lastName : formData.lastName,
      email: loggedInUser ? user.email : formData.email,
      subject: formData.subject,
      message: formData.message,
    };
    setIsApiLoading(true);
    const contactUs = await api(
      `/user/v1/help-center?language=${defaultLang ? defaultLang.value : ''}`,
      data,
      'post'
    );
    if (contactUs.status === 200) {
      toast.success(
        getTranslationForKeys(
          'help_center_success_message',
          translateKeys,
          defaultLang.value,
          'Thanks for Contact. We will shortly get back to you!'
        )
      );
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: '',
      });
      simpleValidator.current.visibleFields = [];
      simpleValidator.current.hideMessages();
    } else {
      toast.error(contactUs.data.error);
    }
    setIsApiLoading(false);
  };

  return (
    <div className=''>
      <h1>
        {getTranslationForKeys(
          'inquiry via mail',
          translateKeys,
          defaultLang.value,
          'Inquiry via email'
        )}
      </h1>
      <div className='inquiry_form'>
        <div className='profile_details'>
          {loggedInUser ? (
            <>
              <div className='user_img'>
                {' '}
                {/* <img
            src={
              user && user.image
                ? user.image
                : '/assets/images/user_icon.png'
            }
            alt='user'
          /> */}
                <div
                  className='user-disp-img'
                  style={{
                    backgroundImage: `url(${
                      user && user.image
                        ? user.image
                        : '/assets/images/user_icon.png'
                    })`,
                  }}
                ></div>
              </div>
              <div className='user_name'>
                {user && user.firstName + ' ' + user.lastName}
              </div>
              <div className='user_email'>{user && user.email}</div>
            </>
          ) : (
            <div className='user_img without_login'>
              {' '}
              <img src='/assets/images/user_icon.png' alt='user' />
            </div>
          )}
        </div>
        <Form onSubmit={(e) => e.preventDefault()}>
          {!loggedInUser && (
            <>
              <FormGroup>
                <Input
                  type='text'
                  placeholder={getTranslationForKeys(
                    'firstName',
                    translateKeys,
                    defaultLang.value,
                    'First Name'
                  )}
                  name={getTranslationForKeys(
                    'firstName',
                    translateKeys,
                    defaultLang.value,
                    'First Name'
                  )}
                  id='firstName'
                  value={formData.firstName}
                  onChange={handleChange}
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
              <FormGroup>
                <Input
                  type='text'
                  placeholder={getTranslationForKeys(
                    'lastName',
                    translateKeys,
                    defaultLang.value,
                    'Last Name'
                  )}
                  id='lastName'
                  name={getTranslationForKeys(
                    'lastName',
                    translateKeys,
                    defaultLang.value,
                    'Last Name'
                  )}
                  value={formData.lastName}
                  onChange={handleChange}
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
              <FormGroup>
                <Input
                  type='text'
                  placeholder={getTranslationForKeys(
                    'email',
                    translateKeys,
                    defaultLang.value,
                    'Email address'
                  )}
                  name={getTranslationForKeys(
                    'email',
                    translateKeys,
                    defaultLang.value,
                    'email'
                  )}
                  id='email'
                  value={formData.email}
                  onChange={handleChange}
                />
                <small className='text-danger'>
                  {simpleValidator.current.message(
                    getTranslationForKeys(
                      'email',
                      translateKeys,
                      defaultLang.value,
                      'email'
                    ),
                    formData.email,
                    `required:${formData.email}|email`,
                    { className: 'error-message' }
                  )}
                </small>
              </FormGroup>
            </>
          )}
          <FormGroup>
            <Input
              type='text'
              placeholder={getTranslationForKeys(
                'subject',
                translateKeys,
                defaultLang.value,
                'Subject'
              )}
              name={getTranslationForKeys(
                'subject',
                translateKeys,
                defaultLang.value,
                'Subject'
              )}
              value={formData.subject}
              onChange={handleChange}
              id='subject'
            />
            <small className='text-danger'>
              {simpleValidator.current.message(
                getTranslationForKeys(
                  'subject',
                  translateKeys,
                  defaultLang.value,
                  'Subject'
                ),
                formData.subject,
                'required|max:50',
                { className: 'error-message' }
              )}
            </small>
          </FormGroup>
          <FormGroup>
            <Input
              type='text'
              placeholder={getTranslationForKeys(
                'message',
                translateKeys,
                defaultLang.value,
                'How can we help you?'
              )}
              name={getTranslationForKeys(
                'message_field',
                translateKeys,
                defaultLang.value,
                'message'
              )}
              value={formData.message}
              onChange={handleChange}
              className='user-message-box'
              id='message'
            />
            <small className='text-danger'>
              {simpleValidator.current.message(
                getTranslationForKeys(
                  'message_field',
                  translateKeys,
                  defaultLang.value,
                  'message'
                ),
                formData.message,
                'required|max:100',
                { className: 'error-message' }
              )}
            </small>
          </FormGroup>
          <Button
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
                  'send inquiry',
                  translateKeys,
                  defaultLang.value,
                  'Send Inquiry'
                )}
          </Button>
        </Form>
      </div>

      {/* <Form>
  <FormGroup>
    <Input type="text" placeholder="First name" />
    <Input type="text" placeholder="Last name" />
    <Input type="text" placeholder="Email address" />
    <Input type="text" placeholder="Subject" />
    <Input type="text" placeholder="How can we help you?" />
  </FormGroup>
  <Button>Send Inquiry</Button>
</Form> */}
    </div>
  );
}
