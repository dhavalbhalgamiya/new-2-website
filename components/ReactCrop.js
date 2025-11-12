import ReactDOM from 'react-dom';
import React, { PureComponent } from 'react';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
class Crop extends PureComponent {
  state = {
    src: null,
    crop: {
      unit: '%',
      width: 30,
      aspect: 1 / 1,
    },
    finalImage: '',
  };

  onSelectFile = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.addEventListener('load', () =>
        this.setState({ src: reader.result })
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // If you setState the crop in here you should return false.
  onImageLoaded = (image) => {
    this.imageRef = image;
  };

  onCropComplete = (crop) => {
    this.makeClientCrop(crop);
  };

  onCropChange = (crop, percentCrop) => {
    // You could also use percentCrop:
    // this.setState({ crop: percentCrop });
    this.setState({ crop });
  };
  fileName = () => {
    let ext = '';
    if (this.props.type === 'image/png') {
      ext = '.png';
    }
    if (this.props.type === 'image/jpg') {
      ext = '.jpg';
    }
    if (this.props.type === 'image/jpeg') {
      ext = '.jpeg';
    }
    const string =
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15) +
      ext;
    return string;
  };
  async makeClientCrop(crop) {
    if (this.imageRef && crop.width && crop.height) {
      const croppedImageUrl = await this.getCroppedImg(
        this.imageRef,
        crop,
        this.fileName()
      );

      this.setState({ croppedImageUrl });
      let reader = new FileReader();
      reader.onload = (e) => {
        this.props.setPreview(e.target.result);
      };
      reader.readAsDataURL(croppedImageUrl);
    }
  }
  dataURLtoFile(dataurl, filename) {
    let arr = dataurl.split(','),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    let croppedImage = new File([u8arr], filename, { type: mime });
    return croppedImage;
  }
  getCroppedImg(image, crop, fileName) {
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    canvas.width = crop.width;
    canvas.height = crop.height;
    const ctx = canvas.getContext('2d');

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );
    let mime = this.props.type;
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          reader.readAsDataURL(blob);
          reader.onloadend = () => {
            resolve(this.dataURLtoFile(reader.result, fileName));
          };
        },
        mime,
        1
      );
    });
  }

  render() {
    const { crop, croppedImageUrl } = this.state;

    return (
      <div className='App'>
        <Modal isOpen={this.props.isOpen} className={`custom-crop-model`}>
          <ModalHeader>Crop image as per your convenience</ModalHeader>
          <ModalBody style={{ display: 'flex', justifyContent: 'center' }}>
            <ReactCrop
              src={this.props.src}
              crop={crop}
              ruleOfThirds
              onImageLoaded={this.onImageLoaded}
              onComplete={this.onCropComplete}
              onChange={this.onCropChange}
            />
          </ModalBody>
          <ModalFooter>
            <Button
              onClick={() => {
                this.props.setFinal(croppedImageUrl);
                this.props.toggle(false);
              }}
              className='app-blue-btn'
            >
              Save
            </Button>
            <Button
              className='app-gray-btn'
              onClick={() => {
                this.props.setPreview(null);
                this.props.toggle(false);
              }}
            >
              Cancel
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    );
  }
}
export default Crop;
