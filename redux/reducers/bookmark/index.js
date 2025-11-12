const initialState = {
  bookmarksList: [],
};

const bookmarkReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_BOOKMARKS_LIST':
      return { ...state, bookmarksList: action.data };

    default:
      return state;
  }
};

export default bookmarkReducer;
