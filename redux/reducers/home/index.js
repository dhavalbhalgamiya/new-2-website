const initialState = {
  banners: null,
  articles: [],
  videos: [],
  audios: [],
  user: null,
  login: false,
  myPorifleModal: false,
  changePasswordModal: false,
  resetModal: false,
  signInModal: false,
  signUpModal: false,
  attachmentModal: false,
};

const homeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_HOME_BANNERS':
      return { ...state, banners: action.data };
    case 'SET_TRENDING_ARTICLES':
      return { ...state, articles: action.data };
    case 'SET_TRENDING_VIDEOS':
      return { ...state, videos: action.data };
    case 'SET_TRENDING_AUDIOS':
      return { ...state, audios: action.data };
    case 'SET_USER': {
      return { ...state, user: action.data };
    }
    case 'SET_LOGIN': {
      return { ...state, login: action.data };
    }
    case 'SET_RESET_MODAL': {
      return { ...state, resetModal: action.data };
    }
    case 'SET_MYPROFILE_MODAL': {
      return { ...state, myPorifleModal: action.data };
    }
    case 'SET_CHANGEPASSWORD_MODAL': {
      return { ...state, changePasswordModal: action.data };
    }
    case 'SET_SIGNIN_MODAL': {
      return { ...state, signInModal: action.data };
    }
    case 'SET_SIGNUP_MODAL': {
      return { ...state, signUpModal: action.data };
    }
    case 'SET_ATTACHMENT_MODAL': {
      return { ...state, attachmentModal: action.data };
    }
    default:
      return state;
  }
};

export default homeReducer;
