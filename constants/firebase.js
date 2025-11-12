import firebase from 'firebase/app';
import 'firebase/auth';
import config from './config';

if (!firebase.apps.length) {
  firebase.initializeApp(config.firebasConfig);
} else {
  firebase.app(); // if already initialized, use that onen
}

export default firebase;
