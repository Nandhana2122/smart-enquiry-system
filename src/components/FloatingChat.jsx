import { FaWhatsapp } from "react-icons/fa";

function FloatingChat() {
  return (
    <a
      href="https://wa.me/911234567890"
      target="_blank"
      className="fixed bottom-5 right-5 bg-green-500 p-4 rounded-full text-white text-2xl shadow-lg"
    >
      <FaWhatsapp />
    </a>
  );
}

export default FloatingChat;