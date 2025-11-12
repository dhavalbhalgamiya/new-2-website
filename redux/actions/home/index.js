import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';
const axios = require('axios');
import { getTranslationForKeys } from '../../../constants/util';
export const getBanners = (country, lang) => {
  return async (dispatch, store) => {
    const result = await api(
      `/content/v1/home-page-banners?country=${country}&language=${lang}&web=true`,
      {},
      'get'
    );

    if (result.status === 200) {
      dispatch({ type: 'SET_HOME_BANNERS', data: result.data.data });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const getTrendingArticles = (country, lang) => {
  return async (dispatch, store) => {
    const result = await api(
      `/content/v1/article/featured?country=${country}&language=${lang}`,
      {},
      'get'
    );

    if (result.status === 200) {
      result.data.data.map((a) => {
        if (a.spaceCode === 'info-guide') {
          dispatch({ type: 'SET_TRENDING_ARTICLES', data: a.articles });
        }
        if (a.spaceCode === 'videos') {
          dispatch({ type: 'SET_TRENDING_VIDEOS', data: a.articles });
        }
        if (a.spaceCode === 'audios') {
          dispatch({ type: 'SET_TRENDING_AUDIOS', data: a.articles });
        }
      });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const signUp = ({ data, token }) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/auth/signup?language=${language ? language.value : ''}`,
      data,
      'post'
    );

    if (result.status === 200) {
      // console.log(result.status);
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const verifyOTP = ({ otp, purpose, translateKeys }) => {
  return async (dispatch, store) => {
    let data = { otp: otp, purpose: purpose };
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/otp-verify?language=${language ? language.value : ''}`,
      data,
      'post'
    );

    if (result.status === 200) {
      localStorage.setItem('userData', JSON.stringify(result.data.data));
      dispatch({ type: 'SET_USER', data: result.data.data });
      dispatch({ type: 'SET_LOGIN', data: true });

      if (purpose === 'registration') {
        toast.success(
          getTranslationForKeys(
            'sign_up_success_message',
            translateKeys,
            language.value,
            'Signed up successfully'
          ),
          {
            transition: Slide,
            autoClose: 4000,
          }
        );
        dispatch({ type: 'SET_SIGNUP_MODAL', data: false });
      }
      if (purpose === 'login') {
        toast.success(
          getTranslationForKeys(
            'sign_in_success_message',
            translateKeys,
            language.value,
            'Signed in successfully'
          ),
          {
            transition: Slide,
            autoClose: 4000,
          }
        );
        dispatch({ type: 'SET_SIGNIN_MODAL', data: false });
      }
      return true;
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
      return false;
    }
  };
};
export const logIn = ({ data, token }) => {
  return async (dispatch, store) => {
    localStorage.setItem('token', JSON.stringify(token));
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/auth/login?language=${language ? language.value : ''}
      `,
      data,
      'post'
    );

    if (result.status === 200) {
      return true;
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
      return false;
    }
  };
};
export const forgotPasswordApi = ({ data, token }) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/auth/forget-password?language=${
        language ? language.value : ''
      }`,
      data,
      'post'
    );
    if (result.status === 200) {
      localStorage.setItem('userData', JSON.stringify(result.data.data));
      dispatch({ type: 'SET_USER', data: result.data.data });
      dispatch({ type: 'SET_SIGNIN_MODAL', data: false });
      dispatch({ type: 'SET_RESET_MODAL', data: true });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const verifyforgotPasswordApi = ({ otp }) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const user = await JSON.parse(localStorage.getItem('userData'));
    let dataToSend = { otp: otp, id: user.id };
    const result = await api(
      `/user/v1/forget-password-otp-verify?language=${
        language ? language.value : ''
      }`,
      dataToSend,
      'post'
    );

    if (result.status === 200) {
      localStorage.setItem('userData', JSON.stringify(result.data.data));
      dispatch({ type: 'SET_USER', data: result.data.data });
      return true;
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
      return false;
    }
  };
};
export const resetPasswordApi = ({ password, translateKeys }) => {
  return async (dispatch, store) => {
    const user = await JSON.parse(localStorage.getItem('userData'));
    const language = await JSON.parse(localStorage.getItem('languageData'));
    let dataToSend = { password: password, token: user.resetPasswordToken };

    const result = await api(
      `/user/v1/auth/reset-password?language=${language ? language.value : ''}`,
      dataToSend,
      'post'
    );

    if (result.status === 200) {
      dispatch({ type: 'SET_RESET_MODAL', data: false });
      dispatch({ type: 'SET_SIGNIN_MODAL', data: true });
      toast.success(
        getTranslationForKeys(
          'password_update_success_message',
          translateKeys,
          language.value,
          'Password updated successfully'
        ),
        {
          transition: Slide,
          autoClose: 4000,
        }
      );
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const resendOTPApi = ({ purpose, translateKeys }) => {
  return async (dispatch, store) => {
    let dataToSend = { purpose: purpose };
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/otp-resend?language=${language ? language.value : ''}`,
      dataToSend,
      'post'
    );
    // const token = JSON.parse(localStorage.getItem('token'));

    // await axios({
    //   method: 'post',
    //   data: dataToSend,
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'x-auth': token,
    //   },
    //   url: 'https://c03c67c22d44.ngrok.io/v1/otp-resend',
    // });
    if (result.status === 200) {
      toast.success(
        getTranslationForKeys(
          'otp_resend_success_message',
          translateKeys,
          language.value,
          'OTP resend successfully'
        ),
        {
          transition: Slide,
          autoClose: 4000,
        }
      );
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const logoutApi = (token, translateKeys) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/auth/logout?language=${language ? language.value : ''}`,
      '',
      'get',
      token
    );

    // const token = JSON.parse(localStorage.getItem('token'));

    // await axios({
    //   method: 'post',
    //   data: dataToSend,
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'x-auth': token,
    //   },
    //   url: 'https://c03c67c22d44.ngrok.io/v1/otp-resend',
    // });
    if (result.status === 200) {
      localStorage.removeItem('userData');
      dispatch({ type: 'SET_USER', data: null });
      dispatch({ type: 'SET_LOGIN', data: false });
      toast.success(
        getTranslationForKeys(
          'sign_out_success_message',
          translateKeys,
          language.value,
          'Signed out successfully'
        ),
        {
          transition: Slide,
          autoClose: 4000,
        }
      );
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};

export const UpdateProfile = (data, translateKeys) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/update-profile?language=${language ? language.value : ''}`,
      data,
      'postWithFormData'
    );

    if (result.status === 200) {
      localStorage.setItem('userData', JSON.stringify(result.data.data));
      dispatch({ type: 'SET_USER', data: result.data.data });
      dispatch({ type: 'SET_MYPROFILE_MODAL', data: false });
      toast.success(
        getTranslationForKeys(
          'profile_update_success_message',
          translateKeys,
          language.value,
          'Profile updated successfully'
        )
      );
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const ChangePassword = (data, translateKeys) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/change-password?language=${language ? language.value : ''}`,
      data,
      'post'
    );
    if (result.status === 200) {
      dispatch({ type: 'SET_CHANGEPASSWORD_MODAL', data: false });
      toast.success(
        getTranslationForKeys(
          'password_update_success_message',
          translateKeys,
          language.value,
          'Password updated successfully'
        )
      );
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const newsletterOtpSend = (data) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/subscription/send-otp?language=${language ? language.value : ''}`,
      data,
      'post'
    );
    if(result){
      if (result.status === 200) {
        return true;
      } else {
        toast.error(result.data.message, {
          transition: Slide,
          autoClose: 4000,
        });
        return false;
      }
    }else{
      return false;
    }
  };
};

export const newsletterOtpVerify = (data) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/subscription/verify-otp?language=${language ? language.value : ''}`,
      data,
      'post'
    );
    if(result){
      if (result.status === 200) {
        return true;
      } else {
        toast.error(result.data.message, {
          transition: Slide,
          autoClose: 4000,
        });
        return false;
      }
    }else{
      return false;
    }
  };
};
export const GetCurrentUser = (id) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/user/${id}`,
      {},
      'get'
    );
    if(result){
      if (result.status === 200) {
        return result.data.data;
      } else {
        return null;
      }
    }else{
      return null;
    }
  };
};

