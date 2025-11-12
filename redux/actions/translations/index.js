import { toast, Slide } from 'react-toastify';
const axios = require('axios');
import firebase from '../../../constants/firebase';
export const getTranslations = async (code) => {
  let result = '';
  try {
    result = await axios({
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
      url: `https://api.testing.new2app.com/backend-translation/v1/screen/one-by-code/${code}`,
    });

    if (result.status === 200) {
      return result.data.data.keys;
    } else {
      return result.data;
    }
  } catch (err) {
    // console.log('err', err);
    if (err.response.status === 400) {
      result = err.response;
    }
    if (
      err.response.status === 401 ||
      err.response.status === 403 ||
      err.response.status === 503
    ) {
    }
  }
};
export const getTranslationsForStaticPage = async (code) => {
  let result = '';

  try {
    result = await axios({
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
      url: `https://api.testing.new2app.com/backend-translation/v1/static/one/${code}`,
    });

    if (result.status === 200) {
      return result.data.data;
    } else {
      return result.data.data;
    }
  } catch (err) {
    // console.log('err', err);
    if (err.response.status === 400) {
      result = err.response;
    }
    if (
      err.response.status === 401 ||
      err.response.status === 403 ||
      err.response.status === 503
    ) {
    }
  }
};
export const getTranslationsForFAQ = async () => {
  let result = '';

  try {
    result = await axios({
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
      url: `https://api.testing.new2app.com/backend-translation/v1/faq/allfrontend`,
    });

    if (result.status === 200) {
      return result.data.data;
    } else {
      return result.data.data;
    }
  } catch (err) {
    // console.log('err', err);
    if (err.response.status === 400) {
      result = err.response;
    }
    if (
      err.response.status === 401 ||
      err.response.status === 403 ||
      err.response.status === 503
    ) {
    }
  }
};
