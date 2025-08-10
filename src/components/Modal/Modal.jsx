import Modal from "react-modal";
Modal.setAppElement("#root");

const ModalWrapper = ({ isOpen, setIsOpen, children }) => {
  const handleClose = () => {
    setIsOpen(false);
  };

  const customStyle = {
    content: {
      width: "80%",
      maxWidth: "400px",
      top: "30%",
      left: "35%",
      tarnsform: "translateX(-50%) translateY(-50%)",
      height: "fit-content",
      maxHeight: "90vh",
      background: "rgba(239,239,239,0.85)",
      border: "0",
      borderRadius: "15px",
      padding: "1.5rem",
    },
  };
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      shouldCloseOnOverlayClick={true}
      style={customStyle}
    >
      {children}
    </Modal>
  );
};

export default ModalWrapper;
