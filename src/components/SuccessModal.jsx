import Modal from './Modal';
import successGif from '../assets/icons8-tick.gif'

const SuccessModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="p-8 text-center">
        <div className="w-full h-80 bg-green-100 rounded-lg flex items-center p-2 justify-center mb-9">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {/* Replace SVG with GIF */}
              <img src={successGif} alt="Success" className="w-22 h-22" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your application has been submitted successfully.
            </h2>
            <p className="text-gray-600">
              Your request has been successfully submitted. You will receive a notification on your email once it has been processed. Thank you for your patience!
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
        >
          Close
        </button>
      </div>
    </Modal>
  );
};

export default SuccessModal;
