import { useState } from "react";

function ApplicationForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    const oldData =
      JSON.parse(localStorage.getItem("applications")) || [];

    oldData.push(formData);

    localStorage.setItem(
      "applications",
      JSON.stringify(oldData)
    );

    alert("Application Submitted Successfully");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold mb-4">
        Application Form
      </h2>

      <div className="w-full bg-gray-300 h-3 rounded-full mb-5">
        <div
          className="bg-blue-600 h-3 rounded-full"
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>

      {step === 1 && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="w-full border p-2 mb-4"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full border p-2"
            onChange={handleChange}
          />
        </>
      )}

      {step === 2 && (
        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          className="w-full border p-2"
          onChange={handleChange}
        />
      )}

      {step === 3 && (
        <textarea
          name="skills"
          placeholder="Enter Skills"
          className="w-full border p-2"
          onChange={handleChange}
        />
      )}

      <div className="flex gap-4 mt-5">
        {step > 1 && (
          <button
            onClick={prevStep}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Previous
          </button>
        )}

        {step < 3 ? (
          <button
            onClick={nextStep}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

export default ApplicationForm;