import parse from 'html-react-parser';
import New2Player from '../components/New2Player';
const nestedList = (items, type, page) => {
  let text =
    type === 'ordered'
      ? `<ol style=${page === 'help-center' ? 'padding-left:18px;' : ''}>`
      : `<ul style=${page === 'help-center' ? 'padding-left:18px;' : ''}>`;
  for (let i of items) {
    text += '<li>' + i + '</li>';
  }
  text += type === 'ordered' ? '</ol>' : '</ul>';
  return text;
};
const Tags = ({ tag, page, selectedArt, changeSelected, play }) => {
  // console.log(selectedArt, play, 'hereee');
  switch (tag.type) {
    case 'paragraph':
      return parse(
        `<p class='text-ct text-color' style=${
          page === 'help-center' ? 'padding-left:18px;' : ''
        }>${tag.data.text}</p>`
      );
    case 'header':
      if (tag.data.level === 1) {
        return parse(
          `<h1 class='mattitle-2' style=${
            page === 'help-center' ? 'padding-left:18px;' : ''
          }>${tag.data.text}</h1>`
        );
      }
      if (tag.data.level === 2) {
        return parse(
          `<h2 class=${
            page === 'privacy-policy' ? 'common-page-title' : 'mattitle-1'
          } style=${page === 'help-center' ? 'padding-left:18px;' : ''}>${
            tag.data.text
          }</h2>`
        );
      }
      if (tag.data.level === 3) {
        return parse(
          `<h3 class=${
            page === 'privacy-policy' ? 'common-sec-title' : 'mattitle'
          } style=${page === 'help-center' ? 'padding-left:18px;' : ''}>${
            tag.data.text
          }</h3>`
        );
      }

    case 'list':
      return parse(nestedList(tag.data.items, tag.data.style, page));

    case 'image':
      return (
        <div
          style={
            page === 'help-center'
              ? {
                  paddingLeft: '18px',
                }
              : {}
          }
        >
          <div className='banner-image-wrapper second-banner pt-0'>
            <img src={`${tag.data.file.url}`} alt={tag.data.file.url} />
          </div>
          <div class='text-center'>
            <p class='m-0'>{parse(`${tag.data.caption}`)}</p>
          </div>
        </div>
      );
    case 'simpleImage':
      return (
        <div
          style={
            page === 'help-center'
              ? {
                  paddingLeft: '18px',
                }
              : {}
          }
        >
          <div className='banner-image-wrapper second-banner pt-0'>
            <img src={`${tag.data.url}`} alt={tag.data.url} />
          </div>
          <div class='text-center'>
            <p class='m-0'>{parse(`${tag.data.caption}`)}</p>
          </div>
        </div>
      );
    case 'embed':
      if (tag.data.service === 'youtube') {
        return (
          <div
            className='banner-image-wrapper pt-0 text-center'
            style={
              page === 'help-center'
                ? {
                    paddingLeft: '18px',
                  }
                : {}
            }
          >
            <div className='ct-video-box my-0'>
              <div className='disp-img-box '>
                <div className='video-wrapper videobg-41'>
                  <New2Player
                    url={`${tag.data.embed}`}
                    height={tag.data.height}
                    playing={selectedArt.id === tag.id && !play}
                    onPlay={() => changeSelected(tag)}
                  />
                  {/* <iframe
                    width={tag.data.width}
                    height={tag.data.height}
                    src={tag.data.embed}
                    title='YouTube video player'
                    frameborder='0'
                    autoplay={selectedArt.id === tag.id && !play}
                    allow='accelerometer;  clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
                    // allowfullscreen
                  ></iframe> */}
                </div>
              </div>
            </div>
            <div class='text-center'>
              <p class='m-0'>{parse(`${tag.data.caption}`)}</p>
            </div>
          </div>
        );
      }
      if (tag.data.service === 'vimeo') {
        return (
          <div
            className='banner-image-wrapper pt-0 text-center '
            style={
              page === 'help-center'
                ? {
                    paddingLeft: '18px',
                  }
                : {}
            }
          >
            <div className='ct-video-box my-0'>
              <div className='disp-img-box '>
                <div className='video-wrapper videobg-41'>
                  <New2Player
                    url={`${tag.data.embed}`}
                    height={tag.data.height}
                    playing={selectedArt.id === tag.id && !play}
                    onPlay={() => changeSelected(tag)}
                  />
                  {/* <iframe
                    width={tag.data.width}
                    height={tag.data.height}
                    src={tag.data.embed}
                    title='YouTube video player'
                    frameborder='0'
                    autoplay={selectedArt.id === tag.id && !play}
                    allow='accelerometer;clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
                    // allowfullscreen
                  ></iframe> */}
                </div>
              </div>
            </div>
            <div class='text-center'>
              <p class='m-0'>{parse(`${tag.data.caption}`)}</p>
            </div>
          </div>
        );
      }
    case 'quote':
      return parse(`<div class='quote-text' style=${
        page === 'help-center' ? 'padding-left:18px;' : ''
      }>
          ${tag.data.text}
        </div>`);
    case 'code':
      return parse(
        `<div style=${page === 'help-center' ? 'padding-left:18px;' : ''}>${
          tag.data.code
        }</div>`
      );
    case 'checklist':
      let list = `<div class="my-3 article-check-list text-color" style=${
        page === 'help-center' ? 'padding-left:18px;' : ''
      }>`;
      for (let i = 0; i < tag.data.items.length; i++) {
        list += `<label for=${i} ><input  type='checkbox' class="mr-2"
        id=${i}
        name=${tag.data.items[i].text}
        value=${tag.data.items[i].text}
        ${tag.data.items[i].checked ? 'checked' : ''}
        key=${i}>${tag.data.items[i].text}</label>
        `;
      }
      list += `</div>`;
      return parse(list);

    case 'delimiter':
      return (
        <div
          class='w-100 text-center'
          style={
            page === 'help-center'
              ? {
                  paddingLeft: '18px',
                  fontSize: '30px',
                  lineHeight: '65px',
                  height: '30px',
                  letterSpacing: '0.2em',
                }
              : {
                  fontSize: '30px',
                  lineHeight: '65px',
                  height: '30px',
                  letterSpacing: '0.2em',
                }
          }
        >
          ***
        </div>
      );
    default:
      return parse(
        `<p class='text-ct' style=${
          page === 'help-center' ? 'padding-left:18px;' : ''
        }>${tag.data.text}</p>`
      );
  }
};

export default Tags;
