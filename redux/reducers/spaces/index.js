// **  Initial State
const initialState = {
  spacesList: null,
  currentSpace: {},
};

const spacesReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_SPACES':
      return { ...state, spacesList: action.data };
    case 'SET_CURRENT_SPACE':
      return { ...state, currentSpace: action.data };
    default:
      return state;
  }
};

export default spacesReducer;
