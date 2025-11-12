/** @format */

import React, { useState, useEffect } from 'react';
import AttachmentModal from '../components/Modals/AttachmentModal';
import { useDispatch, useSelector } from 'react-redux';
import { getTranslationForKeys } from '../constants/util';
export default function AttachmentView({ attachments, translateKeys }) {
  const [type, setType] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const attachment = useSelector((state) => state.homeReducer.attachmentModal);
  const defaultLang = useSelector(
    (state) => state.countryReducer.defaultLanguage
  );
  useEffect(() => {}, [defaultLang]);
  const dispatch = useDispatch();
  const openModal = (extension, data) => {
    dispatch({ type: 'SET_ATTACHMENT_MODAL', data: true });
    if (
      extension === 'jpg' ||
      extension === 'png' ||
      extension === 'jpeg' ||
      extension === 'svg'
    ) {
      setType('image');
    }
    if (
      extension === 'mp3' ||
      extension === 'm4a' ||
      extension === 'm4b' ||
      extension === 'm4p' ||
      extension === 'wav'
    ) {
      setType('video');
    }
    if (
      extension === 'mp4' ||
      extension === 'mov' ||
      extension === 'mpeg-2' ||
      extension === 'avi'
    ) {
      setType('audio');
    }
    if (extension === 'pdf' || extension === 'docx') {
      setType('doc');
    }
    setFileName(data.name);
    setFileUrl(data.url);
  };

  return attachments.length ? (
    <div className='attachment-view-block'>
      <div className='attachment-title-wrapper'>
        <h3 className='attachment-title'>
          {getTranslationForKeys(
            'attachments',
            translateKeys,
            defaultLang.value,
            'Attachments'
          )}
        </h3>
      </div>
      <ul className='attachment-list-wrapper'>
        {attachments.map((a) => {
          const extension = a.name.split('.').pop();
          return (
            <li
              className='element'
              key={a.name}
              onClick={() => openModal(extension, a)}
            >
              {extension === 'jpg' ||
              extension === 'png' ||
              extension === 'jpeg' ||
              extension === 'svg' ? (
                <img
                  src='/assets/images/image-pp.png'
                  alt={a.name}
                  className='img-fluid'
                />
              ) : extension === 'mp3' ||
                extension === 'm4a' ||
                extension === 'm4b' ||
                extension === 'm4p' ||
                extension === 'wav' ? (
                <img
                  src='/assets/images/audio.png'
                  alt='list-1'
                  className='img-fluid'
                />
              ) : extension === 'mp4' ||
                extension === 'mov' ||
                extension === 'mpeg-2' ||
                extension === 'avi' ? (
                <img
                  src='/assets/images/vid.png'
                  alt='list-1'
                  className='img-fluid'
                />
              ) : (
                <img
                  src='/assets/images/adobe.png'
                  alt='list-1'
                  className='img-fluid'
                />
              )}

              <div className='attch-content'>
                <h5 className='attachment-in-title' title={a.name}>
                  {a.name.substring(0, 30)}
                  {a.name.length > 30 ? '...' : ''}
                </h5>
                <p className='attachment-sub-title'>{a.size}</p>
              </div>
            </li>
          );
        })}
      </ul>
      {attachment ? (
        <AttachmentModal
          type={type}
          name={fileName}
          url={fileUrl}
          toggle={attachment}
        />
      ) : null}
    </div>
  ) : (
    <></>
  );
}
