import React from 'react';
import SVG, { Props as SVGProps } from 'react-inlinesvg';
const Svg = ({ url }) => {
  return (
    <SVG
      baseURL='/home'
      width={24}
      // height='auto'
      cacheRequests={true}
      description='The space icon'
      onError={(error) => console.log(error.message)}
      // onLoad={(src, hasCache) =>
      //   console.log(src, hasCache)
      // }
      preProcessor={(code) =>
        code.replace(/fill=".*?"/g, 'fill="currentColor"')
      }
      src={url}
      title='space.name'
      uniqueHash='a1f8d1'
      uniquifyIDs={true}
    />
  );
};
export default Svg;
