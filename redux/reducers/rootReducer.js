// ** Redux Imports
import { combineReducers } from 'redux';

// ** Reducers Imports
import countryReducer from '../reducers/country/index';
import spacesReducer from '../reducers/spaces/index';
import categoriesReducer from '../reducers/category/index';
import homeReducer from '../reducers/home/index';
import countsReducer from '../reducers/counts/index';
import bookmarkReducer from '../reducers/bookmark/index';
const rootReducer = combineReducers({
  countryReducer,
  spacesReducer,
  categoriesReducer,
  homeReducer,
  countsReducer,
  bookmarkReducer,
});

export default rootReducer;
