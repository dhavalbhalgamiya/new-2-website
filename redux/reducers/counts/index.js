const initialState = {
  like: false,
  bookmark: false,
};

const countsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_BOOKMARK':
      return { ...state, bookmark: action.data };
    case 'SET_LIKE':
      return { ...state, like: action.data };

    default:
      return state;
  }
};

export default countsReducer;
