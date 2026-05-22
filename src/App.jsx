import Navbar from "./components/Navbar";
import ApplicationForm from "./components/ApplicationForm";
import EnquiryForm from "./components/EnquiryForm";
import FloatingChat from "./components/FloatingChat";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto p-6">
        <ApplicationForm />
        <EnquiryForm />
      </div>

      <FloatingChat />

      <Footer />
    </div>
  );
}

export default App;