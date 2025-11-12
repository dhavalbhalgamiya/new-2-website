import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';

export const getBookmarks = ({ lang, country, page, limit, sort }) => {
  return async (dispatch, store) => {
    const result = await api(
      `content/v1/article/get-bookmarked?country=${country}&language=${lang}&page=${page}&limit=${limit}&sort=${sort}`,
      {},
      'get'
    );

    if (result.status === 200) {
      dispatch({ type: 'SET_BOOKMARKS_LIST', data: result.data.data });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
