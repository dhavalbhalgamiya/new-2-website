import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';

export const getSpaces = (country) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `content/v1/space/all?country=${country}?language=${
        language ? language.value : ''
      }`,
      {},
      'get'
    );
    const filteredScopes = result.data.data.map((c) => {
      let href = `/${c.code}`;

      return { ...c, href: href };
    });

    if (result.status === 200) {
      dispatch({ type: 'SET_SPACES', data: filteredScopes });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const getCurrentSpace = (space, country, lang) => {
  return async (dispatch, store) => {
    const result = await api(
      `content/v1/category/by-space-parent/${space}?country=${country}&language=${lang}`,
      {},
      'get'
    );

    if (result.status === 200) {
      dispatch({ type: 'SET_CURRENT_SPACE', data: result.data.data });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
