import { React, useState } from 'react';
import { Modal, ModalHeader, ModalBody } from 'reactstrap';
import { useDispatch } from 'react-redux';
import New2Player from '../../components/New2Player';

import { Document, Page, pdfjs } from 'react-pdf';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
export default function AttachmentModal({ toggle, type, name, url }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const DocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };
  const dispatch = useDispatch();
  const [attachmentViewModal, setAttachmentViewModal] = useState(toggle);
  const toggleAttachmentViewModal = () => {
    setAttachmentViewModal(!attachmentViewModal);
    dispatch({ type: 'SET_ATTACHMENT_MODAL', data: !attachmentViewModal });
  };
  const goToPrevPage = () => {
    setPageNumber(pageNumber - 1);
  };

  const goToNextPage = () => {
    setPageNumber(pageNumber + 1);
  };
  return (
    <Modal
      isOpen={attachmentViewModal}
      toggle={toggleAttachmentViewModal}
      className='attachment-view-model'
    >
      <ModalHeader toggle={toggleAttachmentViewModal}> {name}</ModalHeader>

      {type === 'image' ? (
        <div className='modal-body'>
          <div className='img-wrapper'>
            {' '}
            <img src={url} />
          </div>
        </div>
      ) : (
        <></>
      )}
      {type === 'video' || type === 'audio' ? (
        <div className='modal-body'>
          <div
            className={`videoAudio-media-wrapper ${
              type === 'video' ? 'audio-wrapper' : ''
            }`}
          >
            <New2Player
              url={`${url}`}
              height='100%'
              className=''
              playing={true}
            />
          </div>
        </div>
      ) : (
        <></>
      )}
      {type === 'doc' ? (
        <div className='modal-body'>
          <div className='document-wrapper'>
            {numPages > 1 ? (
              <nav>
                <button
                  onClick={() => goToPrevPage()}
                  disabled={pageNumber === 1}
                  className={`app-btn-primary prev-btn ${
                    pageNumber === 1 ? 'disabled-btn' : ''
                  }`}
                >
                  Prev
                </button>
                <button
                  onClick={() => goToNextPage()}
                  disabled={pageNumber === numPages}
                  className={`app-btn-primary next-btn ${
                    pageNumber === numPages ? 'disabled-btn' : ''
                  }`}
                >
                  Next
                </button>
              </nav>
            ) : (
              <></>
            )}
            <Document file={url} onLoadSuccess={DocumentLoadSuccess}>
              <Page pageNumber={pageNumber} />
            </Document>

            <p className='page-num-text'>
              Page {pageNumber} of {numPages}
            </p>
          </div>
        </div>
      ) : (
        <></>
      )}
    </Modal>
  );
}
