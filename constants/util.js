export const getSpaceNameFromSpaces = (
  spaces,
  spaceCode,
  langCode,
  countryCode
) => {
  let space = spaces.find((sp) => sp.code === spaceCode);
  let translation = space.translation.find((tran) => tran.lang === langCode);
  if (translation) {
    let name = space.name;
    if (translation.value !== '') {
      name = translation.value;
    }
    return name;
  } else {
    return space.name;
  }
};
export const getTranslationForKeys = (keyName, keys, langCode, defaultVal) => {
  let name = '';
  if(keyName === 'is_required'){
    console.log(keyName,keys,langCode,defaultVal)
  }
  let key = keys.find((k) => k.name === keyName);

  if (key) {
    let translation = key.translation.find((tran) => tran.lang === langCode);

    if (translation) {
      if (translation.value.length) {
        name = translation.value;
      } else {
        name = defaultVal;
      }
    } else {
      name = defaultVal;
    }
  } else {
    name = defaultVal;
  }

  return name;
};
export const getTranslationForSorting = (
  keyName,
  keys,
  langCode,
  defaultVal
) => {
  let name = '';
  if (keyName === 'Newest First') {
    keyName = 'newest first';
  }
  if (keyName === 'Promoted First') {
    keyName = 'promoted first';
  }
  if (keyName === 'Most Read') {
    keyName = 'most read';
  }
  if (keyName === 'Most Commented') {
    keyName = 'most commented';
  }
  if (keyName === 'Highest Rated') {
    keyName = 'highest rated';
  }
  if (keyName === 'Most Liked') {
    keyName = 'most liked';
  }
  let key = keys.find((k) => k.name === keyName);

  if (key) {
    let translation = key.translation.find((tran) => tran.lang === langCode);

    if (translation) {
      if (translation.value.length) {
        name = translation.value;
      } else {
        name = defaultVal;
      }
    } else {
      name = defaultVal;
    }
  } else {
    name = defaultVal;
  }

  return name;
};
export const getTranslationForStaticKeys = (value, language) => {
  if (language) {
    let selectedTranslation = value.translation.find(
      (a) => language.value === a.lang
    );
    if (selectedTranslation) {
      if (!selectedTranslation.content && value.name !== 'about-us') {
        selectedTranslation = value.translation.find((a) => a.lang === 'EN');
      }
      if (value.name && value.name === 'about-us') {
        if (!selectedTranslation.team.members.length) {
          selectedTranslation = value.translation.find((a) => a.lang === 'EN');
        }
        return selectedTranslation;
      } else {
        return selectedTranslation.content.blocks;
      }
    } else {
      selectedTranslation = value.translation.find((a) => 'EN' === a.lang);
      if (value.name && value.name === 'about-us') {
        return selectedTranslation;
      } else {
        return selectedTranslation.content.blocks;
      }
    }
  }
};
export const getTranslationForFAQKeys = (value, language) => {
  if (language) {
    let blocks = [];

    value.faqs.map((q) => {
      let selectedTranslation = q.translation.find(
        (a) => language.value === a.lang
      );
      if (!selectedTranslation.answer && selectedTranslation.question === '') {
        selectedTranslation = q.translation.find((a) => a.lang === 'EN');
      }
      blocks.push(selectedTranslation);
    });

    return blocks;
  }
};
