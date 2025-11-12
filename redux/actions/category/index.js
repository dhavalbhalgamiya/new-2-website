import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';
import { useRouter } from 'next/router';

export const getArticles = ({
  space,
  lang,
  country,
  categoryId,
  allFlag,
  page,
  limit,
  sort,
}) => {
  return async (dispatch, store) => {
    // let userId = '';
    // const user = await JSON.parse(localStorage.getItem('userData'));
    // if (user) {
    //   userId = user.id;
    // }
    const result = await api(
      `content/v1/article/by-space-parent/${space}?country=${country}&language=${lang}&category=${categoryId}&all=${allFlag}&web=true&limit=${limit}&page=${page}&sort=${sort}`,
      {},
      'get'
    );

    if (result.status === 200) {
      dispatch({ type: 'SET_ARTICLE_LIST', data: result.data.data });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const getArticleBySlug = ({ slug, lang, country, parentId }) => {
  return async (dispatch, store) => {
    try {
      // let userId = '';
      // const user = await JSON.parse(localStorage.getItem('userData'));
      // if (user) {
      //   userId = user.id;
      // }
      const result = await api(
        `content/v1/article/one?slug=${slug}&language=${
          lang ? lang : ''
        }&country=${country ? country : ''}&parentId=${
          parentId ? parentId : ''
        }`,
        {},
        'get'
      );

      if (result.status === 200) {
        await dispatch({
          type: 'SET_SELECTED_ARTICLE',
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

export const getServerArticleBySlug = async ({ slug }) => {
  try {
    const result = await api(
      `content/v1/article/one?slug=${slug}`,
      {},
      'get'
    );
    if (result.status === 200) {

      return result.data.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log(error)
    return null;
  }
};
