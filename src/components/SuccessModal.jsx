import Modal from "./Modal";
import successGif from "../assets/icons8-tick.gif";

const SuccessModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="p-6 sm:p-8 text-center">
        <div className="w-full h-80 bg-green-100 rounded-lg flex items-center p-4 sm:p-6 justify-center mb-6 sm:mb-9 animate-scale-in relative overflow-hidden group">
          <div className="absolute inset-0 bg-linear-to-br from-green-200/30 via-transparent to-green-300/30 animate-pulse-slow"></div>

          <div className="text-center relative z-10">
            <div className="flex justify-center mb-4 animate-bounce-in">
              <img
                src={successGif}
                alt="Success"
                className="w-20 h-20 sm:w-22 sm:h-22 drop-shadow-lg"
              />
            </div>

            <h2
              className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 animate-fade-in-up px-2"
              style={{ animationDelay: "200ms" }}
            >
              Your application has been submitted successfully.
            </h2>

            <p
              className="text-sm sm:text-base text-gray-600 leading-relaxed animate-fade-in-up px-2"
              style={{ animationDelay: "400ms" }}
            >
              Your request has been successfully submitted. You will receive a
              notification on your email once it has been processed. Thank you
              for your patience!
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full sm:w-auto px-6 py-2.5 cursor-pointer bg-blue-600 text-white text-sm sm:text-base font-medium rounded-md hover:bg-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-400/50 active:scale-95 animate-fade-in-up relative overflow-hidden group/btn"
          style={{ animationDelay: "600ms" }}
        >
          <span className="relative z-10">Close</span>
          {/* Button shine effect */}
          <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
        </button>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)
            forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </Modal>
  );
};

export default SuccessModal;
