import { store } from '../redux/storeConfig/store';
import firebase from '../constants/firebase';
// import {toastr} from 'react-redux-toastr';
const axios = require('axios');

const mainUrl = 'https://testing.new2app.com/';

export const api = async (endpoint, data, type,tempToken = '') => {
  let res = {};
  let token = tempToken;
  if (firebase.auth().currentUser) {
    token = await firebase.auth().currentUser.getIdToken();
  }

  try {
    let cancel;
    switch (type) {
      case 'post':
        res = await axios({
          data,
          method: 'post',
          headers: {
            'Content-Type': 'application/json',
            'x-auth': token,
          },
          url: mainUrl + endpoint,
        });
        break;
        case 'postWithFormData':
        res = await axios({
          data,
          method: 'post',
          headers: {
            "Content-Type": "multipart/form-data",
            'x-auth': token,
          },
          url: mainUrl + endpoint,
        });
        break;
      case 'get':
        res = await axios({
          method: 'get',
          headers: {
            'Content-Type': 'application/json',
            'x-auth': token,
          },
          url: mainUrl + endpoint,
          cancelToken: new axios.CancelToken((c) => (cancel = c)),
        });
        break;
      case 'patch':
        res = await axios({
          method: 'patch',
          data,
          headers: {
            'Content-Type': 'application/json',
            'x-auth': token,
          },
          url: mainUrl + endpoint,
        });

        break;
      case 'delete':
        res = await axios({
          data,
          method: 'delete',
          headers: {
            'Content-Type': 'application/json',
            'x-auth': token,
          },
          url: mainUrl + endpoint,
        });
        break;
      case 'postWithoutToken':
        //console.log('i am called');
        res = await axios({
          method: 'post',
          data,
          headers: {
            'Content-Type': 'application/json',
          },
          url: mainUrl + endpoint,
        });
        break;
      default:
        return true;
    }
  } catch (err) {
    // console.log('err', err);
    if (err.response.status === 400) {
      res = err.response;
    }
    if (
      err.response.status === 401 ||
      err.response.status === 403 ||
      err.response.status === 503
    ) {
      //   localStorage.removeItem('userData')
      //   store.dispatch(setUserData({}))
    }
  }
  return res;
};
