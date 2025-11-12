import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';
export const addArticleCount = ({ articleId }) => {
  return async (dispatch, store) => {
    try {
      const language = await JSON.parse(localStorage.getItem('languageData'));
      const result = await api(
        `content/v1/article/count-read?language=${
          language ? language.value : ''
        }`,
        { articleId: articleId },
        'post'
      );

      if (result.status === 200) {
        return result.data;
      } else {
        if (result.status === 400) {
          return result.data;
        } else {
          toast.error(result.data.error, {
            transition: Slide,
            autoClose: 4000,
          });
        }
      }
    } catch (error) {
      toast.error(error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const addMediaCount = ({ articleId }) => {
  return async (dispatch, store) => {
    try {
      const language = await JSON.parse(localStorage.getItem('languageData'));
      const result = await api(
        `content/v1/article/count-played?language=${
          language ? language.value : ''
        }`,
        { articleId: articleId },
        'post'
      );

      if (result.status === 200) {
        return result.data;
      } else {
        if (result.status === 400) {
          return result.data;
        } else {
          toast.error(result.data.error, {
            transition: Slide,
            autoClose: 4000,
          });
        }
      }
    } catch (error) {
      toast.error(error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const addRemoveLike = ({ articleId, action }) => {
  return async (dispatch, store) => {
    try {
      const language = await JSON.parse(localStorage.getItem('languageData'));
      const result = await api(
        `user/v1/add-remove-liked?language=${language ? language.value : ''}`,
        { articleId: articleId, action: action },
        'post'
      );

      if (result.status === 200) {
        dispatch({
          type: 'SET_LIKE',
          data: result.data.data,
        });
        return result.data;
      } else {
        if (result.status === 400) {
          return result.data;
        } else {
          toast.error(result.data.error, {
            transition: Slide,
            autoClose: 4000,
          });
        }
      }
    } catch (error) {
      toast.error(error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const addRemoveBookmark = ({ articleId, action }) => {
  return async (dispatch, store) => {
    try {
      const language = await JSON.parse(localStorage.getItem('languageData'));
      const result = await api(
        `user/v1/add-remove-bookmarked?language=${
          language ? language.value : ''
        }`,
        { articleId: articleId, action: action },
        'post'
      );

      if (result.status === 200) {
        dispatch({
          type: 'SET_BOOKMARK',
          data: result.data.data,
        });
        return result.data;
      } else {
        if (result.status === 400) {
          return result.data;
        } else {
          toast.error(result.data.error, {
            transition: Slide,
            autoClose: 4000,
          });
        }
      }
    } catch (error) {
      toast.error(error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
