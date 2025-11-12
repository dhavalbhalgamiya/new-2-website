/** @format */
import Head from 'next/head';
import { Provider, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { useStore } from '../redux/storeConfig/store';
import '../assets/styles/style.scss';
import '../assets/styles/new_style.scss';
import '../assets/styles/add_style.scss';
import { Slide, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CookieBlock from '../components/CookieBlock';
import firebase from '../constants/firebase';
import { GetCurrentUser } from '../redux/actions/home';

function MyApp({ Component, pageProps }) {
  const store = useStore(pageProps.initialReduxState);
  // const dispatch = useDispatch();
  useEffect(() => {
    firebase.auth().onIdTokenChanged(async function (user) {
      let userData = localStorage.getItem('userData');
      if (userData) {
        if (user) {
          let userDataObject = JSON.parse(userData);
          let currentuser = await store.dispatch(GetCurrentUser(userDataObject.id));
          if(currentuser){
            store.dispatch({ type: 'SET_USER', data: currentuser });
            localStorage.setItem('userData',JSON.stringify(currentuser));
          }else{
            
            store.dispatch({ type: 'SET_USER', data: userDataObject });
          }
          store.dispatch({ type: 'SET_LOGIN', data: true });
        } else {
          localStorage.removeItem('userData');
          store.dispatch({ type: 'SET_USER', data: null });
          store.dispatch({ type: 'SET_LOGIN', data: false });
        }
      } else {
        store.dispatch({ type: 'SET_USER', data: null });
        store.dispatch({ type: 'SET_LOGIN', data: false });
      }
    });
  }, []);
  return (
    <>
      <Head>
        <title>
          New2
        </title>
        <link rel='preconnect' href='https://fonts.gstatic.com' />
        <link
          href='https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap'
          rel='stylesheet'
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap'
          rel='stylesheet'
        ></link>
        <link
          rel='stylesheet'
          href='https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css'
        />
        <link
          rel='stylesheet'
          type='text/css'
          charset='UTF-8'
          href='https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css'
        />
        <link
          rel='stylesheet'
          type='text/css'
          href='https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css'
        />
      </Head>
      <Provider store={store}>
        <Component {...pageProps} />
        <ToastContainer
          position='top-center'
          transition={Slide}
          autoClose={4000}
        />
      </Provider>
      {/* <CookieBlock /> */}
    </>
  );
}

export default MyApp;
