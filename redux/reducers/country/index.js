// **  Initial State
const initialState = {
  countryList: [],
  defaultCountry: {
    value: 'Germany',
    imagePath:
      'https://new2-test.s3.eu-central-1.amazonaws.com/CountryImages/1624619288278-small-7l3nyuz27uqm3o12tc951o.png',
    id: '60abb57856e33605140aafc0',
    isoCode: 'DE',
    languages: ['EN', 'DE'],
    defaultLang: 'en',
    isComingSoon: false,
  },
  languageList: [],
  defaultLanguage: {},
  allLanguages: [],
  initial: true,
};

const countryReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_COUNTRY_LIST':
      return { ...state, countryList: action.data };
    case 'SET_ALL_LANGUAGES':
      return { ...state, allLanguages: action.data };
    case 'SET_DEFAULT_COUNTRY':
      return { ...state, defaultCountry: action.data };
    case 'SET_LANGUAGE_LIST':
      return { ...state, languageList: action.data };
    case 'SET_DEFAULT_LANGUAGE':
      return { ...state, defaultLanguage: action.data };
    case 'SET_INITIAL':
      return { ...state, inital: action.data };
    default:
      return state;
  }
};

export default countryReducer;
