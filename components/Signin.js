/** @format */

import React from 'react';

import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
} from 'reactstrap';

export default function Signin(modal, togglepop) {
  return (
    <Modal
      isOpen={modal}
      toggle={togglepop}
      size='xl'
      centered='true'
      className='custom-popup-wrapper'
    >
      <ModalBody className='p-0 rounded-0'>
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
                  <h1 className='main-title mb-0 text-center'>Welcome Back!</h1>
                </div>
                <Form>
                  <FormGroup className='mb-18'>
                    <Input
                      type='email'
                      name='email'
                      id='email'
                      placeholder='Email Address'
                    />
                  </FormGroup>
                  <FormGroup className='mb-18 with-icon'>
                    <Input
                      type='password'
                      name='password'
                      id='password'
                      placeholder='Password'
                      autoComplete='false'
                      autoCorrect='false'
                    />
                    <div className='input-side-icons'>
                      {/* eye off icons start  */}
                      {/* <img src='/assets/images/eye-icon.svg' alt='eye' /> */}

                      {/* eye off icons end  */}

                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        height='24px'
                        viewBox='0 0 24 24'
                        width='24px'
                        fill='#F58220'
                      >
                        <path d='M0 0h24v24H0z' fill='none' />
                        <path d='M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z' />
                      </svg>
                    </div>
                  </FormGroup>
                  <div className='ml-30 mb-30'>
                    <h5 className='custom-link'>Forgot Password?</h5>
                  </div>
                  <button className='custom-primary width-100'>Sign In</button>
                </Form>
                <div className='sharpner'></div>
              </div>
              <div className='second-wrapper-box'>
                <div className='mb-15 text-center'>
                  <h5 className='custom-black-link'>Forgot Password?</h5>
                </div>
                <div className='text-center'>
                  <button className='custom-black-transparent width-100'>
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
