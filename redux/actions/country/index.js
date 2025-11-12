// ** Handle User Login
import { api } from '../../../api/api';
import { toast, Slide } from 'react-toastify';

export const getAllCountries = (data) => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/country?language=${language ? language.value : ''}`,
      {},
      'get'
    );
    const filteredCountries =
      result.data &&
      result.data.data.countries.map((c) => {
        return {
          value: c.nameSearch,
          imagePath: c.countrySwitcherImage,
          languages: c.languages,
          image: c.image,
          isComingSoon: c.isComingSoon,
          id: c.id,
          defaultLang: c.defaultLang,
          isoCode: c.isoCode,
          horizontalImage: c.horizontalImage,
        };
      });
    filteredCountries.sort(function (a, b) {
      return a.isComingSoon - b.isComingSoon;
    });

    if (result.status === 200) {
      dispatch({ type: 'SET_COUNTRY_LIST', data: filteredCountries });
      return filteredCountries;
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const getCountryById = (id, type) => {
  return async (dispatch, store) => {
    const lang = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/country/${id}?language=${lang ? lang.value : ''}`,
      {},
      'get'
    );
    const country = await JSON.parse(localStorage.getItem('countryData'));

    const res = await api(
      `/user/v1/language?language=${lang ? lang.value : ''}`,
      {},
      'get'
    );
    const allLanguages = res.data.data.languages;
    if (result.status === 200) {
      let data = {
        ...result.data.data,
        value: result.data.data.name,
        imagePath: result.data.data.countrySwitcherImage,
        horizontalImage: result.data.data.horizontalImage,
      };

      dispatch({ type: 'SET_DEFAULT_COUNTRY', data: data });
      const defaultLang = result.data.data.defaultLang;

      let language = {},
        defaultLanIndex,
        defaultLangObj;
      const filteredLanguages = result.data.data.languages.map((l, index) => {
        for (let i = 0; i < allLanguages.length; i++) {
          if (l === allLanguages[i].langCode) {
            if (defaultLang === allLanguages[i].langCode) {
              defaultLanIndex = index;
              language = {
                value: allLanguages[i].langCode,
                label: allLanguages[i].name,
                isActive: allLanguages[i].isActive,
                isComingSoon: allLanguages[i].isComingSoon,
                isDefault: true,
                imagePath: allLanguages[i].image,
              };
              defaultLangObj = language;

              if (type !== 'initial') {
                dispatch({ type: 'SET_DEFAULT_LANGUAGE', data: language });
                localStorage.setItem('languageData', JSON.stringify(language));
              }
            } else {
              language = {
                value: allLanguages[i].langCode,
                label: allLanguages[i].name,
                isActive: allLanguages[i].isActive,
                isComingSoon: allLanguages[i].isComingSoon,
                isDefault: false,
                imagePath: allLanguages[i].image,
              };
            }
          }
        }
        return language;
      });
      filteredLanguages.splice(defaultLanIndex, 1);
      filteredLanguages.unshift(defaultLangObj);
      filteredLanguages.sort(function (a, b) {
        return a.isComingSoon - b.isComingSoon;
      });
      dispatch({ type: 'SET_LANGUAGE_LIST', data: filteredLanguages });
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
export const getAllLanguages = () => {
  return async (dispatch, store) => {
    const language = await JSON.parse(localStorage.getItem('languageData'));
    const result = await api(
      `/user/v1/language?language=${language ? language.value : ''}`,
      {},
      'get'
    );
    const filteredLanguages = result.data.data.languages.map((c) => {
      return {
        value: c.langCode,
        label: c.name,
        isActive: c.isActive,
        isComingSoon: c.isComingSoon,
        imagePath: c.image,
        langCode: c.langCode,

        id: c.id,

        langCode: c.langCode,
      };
    });
    if (result.status === 200) {
      dispatch({ type: 'SET_ALL_LANGUAGES', data: filteredLanguages });
      return filteredLanguages;
    } else {
      toast.error(result.data.error, {
        transition: Slide,
        autoClose: 4000,
      });
    }
  };
};
