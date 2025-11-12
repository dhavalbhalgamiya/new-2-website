import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Modal, ModalBody } from 'reactstrap';
import { getAllCountries, getCountryById } from '../../redux/actions/country';
import { getSpaces } from '../../redux/actions/spaces';
import { getTranslationForKeys } from '../../constants/util';
export default function ModalCountry({ translateKeys }) {
  const countries = useSelector((store) => store.countryReducer.countryList);
  const dispatch = useDispatch();
  const [modalCountry, setCountry] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const defaultCoun = useSelector(
    (state) => state.countryReducer.defaultCountry
  );
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  const toggleCountry = () => {
    setCountry(!modalCountry);
    localStorage.setItem('countryData', JSON.stringify(countries[0]));
    dispatch(getCountryById(countries[0].id, 'from_Select'));
    dispatch(getSpaces(countries[0].isoCode));
  };

  const setLocalCountry = (country) => {
    if (!country.isComingSoon) {
      setSelectedCountry(country);
    }
  };
  const saveCountry = async (value) => {
    localStorage.setItem('countryData', JSON.stringify(selectedCountry));
    dispatch(getCountryById(value.id, 'from_Select'));
    dispatch(getSpaces(value.isoCode));
    setCountry(!modalCountry);
  };
  useEffect(() => {
    async function fetchCountries() {
      await dispatch(getAllCountries());

      if (defaultCoun.value) {
        // console.log('heree');
      } else {
        const country = JSON.parse(localStorage.getItem('countryData'));
        if (country) {
          await dispatch(getCountryById(country.id, 'initial'));
          await dispatch(getSpaces(country.isoCode));

          const language = JSON.parse(localStorage.getItem('languageData'));
          if (language) {
            await dispatch({ type: 'SET_DEFAULT_LANGUAGE', data: language });
          }
        } else {
          if (countries.length) {
            await dispatch(getCountryById(countries[0].id, 'initial'));
            await dispatch(getSpaces(countries[0].isoCode));
          }
        }
      }
    }
    // fetchCountries();
  }, []);
  return (
    <Modal
      className='language-popup'
      isOpen={modalCountry}
      toggle={toggleCountry}
      centered={true}
      size='sm'
    >
      <ModalBody className='p-0 position-relative'>
        <div className='close-icon' onClick={toggleCountry}>
          <img src='/assets/images/country-modal.svg' alt='country' />
        </div>
        <div className='language-wrapper'>
          <div className='country-title text-center'>
            <img src='/assets/images/map.png' alt='map' />
            <div className='select-title'>
              <h1 className='titl'>
                {getTranslationForKeys(
                  'select country',
                  translateKeys,
                  defaultLang.value ? defaultLang.value : 'EN',
                  'Select Country'
                )}
              </h1>
            </div>
          </div>
          <div className='country-select'>
            <ul className='country-select-list'>
              {countries.map((c, index) => {
                return (
                  <li
                    className={`${
                      selectedCountry
                        ? c.id === selectedCountry.id
                          ? 'element flex-column active'
                          : 'element flex-column'
                        : 'element flex-column'
                    }`}
                    key={index}
                    onClick={() => {
                      setLocalCountry(c);
                    }}
                  >
                    <div className='inner-wrapper'>
                      <img src={c.image} alt={c.value} />
                      {c.isComingSoon ? (
                        <h5 className='comming-soon'>
                          {getTranslationForKeys(
                            'coming soon',
                            translateKeys,
                            defaultLang.value ? defaultLang.value : 'EN',
                            'Coming soon'
                          )}
                        </h5>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className='custom-btn-block'>
            <button
              className='custom-primary  '
              onClick={() => {
                saveCountry(selectedCountry);
              }}
            >
              {getTranslationForKeys(
                'save',
                translateKeys,
                defaultLang.value ? defaultLang.value : 'EN',
                'Save'
              )}
            </button>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
