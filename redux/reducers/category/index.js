// **  Initial State
const initialState = {
  defaultCategory: null,
  l1List: [],
  selectedL1: {},
  l2List: [],
  selectedL2: {},
  categoryIndex: 0,
  articles: [],
  categoryId: '',
  selectedArticle: {},
};

const categoriesReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_DEFAULT_CATEGORY':
      return { ...state, defaultCategory: action.data };
    case 'SET_L1_LIST':
      return { ...state, l1List: action.data };
    case 'SET_L1':
      return { ...state, selectedL1: action.data };
    case 'SET_L2_LIST':
      return { ...state, l2List: action.data };
    case 'SET_L2':
      return { ...state, selectedL2: action.data };
    case 'SET_ARTICLE_LIST':
      return { ...state, articles: action.data };
    case 'SET_CATEGORY_ID':
      return { ...state, categoryId: action.data };
    case 'SET_CATEGORY_INDEX':
      return { ...state, categoryIndex: action.data };
    case 'SET_SELECTED_ARTICLE':
      return { ...state, selectedArticle: action.data };
    case 'SET_LOADER':
      return { ...state, loader: true };

    default:
      return state;
  }
};

export default categoriesReducer;
