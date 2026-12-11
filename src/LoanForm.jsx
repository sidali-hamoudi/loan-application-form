import FormSuccess from "./FormSuccess";
import { useState } from "react";
export default function LoanForm() {
  const [showModels, setShowModels] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [LoanInputs, setLoanInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salaryRang: "",
  });
  function handleFormSubmit(event) {
    event.preventDefault();
    const { age, phoneNumber } = LoanInputs;
    if (age < 18 || age > 100) {
      setErrorMessage("the age is not allowed");
    } else if (phoneNumber.length < 10 || phoneNumber.length > 12) {
      setErrorMessage("the phone number is Inncorrecte");
    } else {
      setErrorMessage(null);
    }
    setShowModels(true);
  }
  const widthClass = "border border-black bg-white text-black rounded-sm";
  const isBtnDisable =
    LoanInputs.name == "" ||
    LoanInputs.age == "" ||
    LoanInputs.phoneNumber == "";

  function handleClick() {
    if (showModels) {
      setShowModels(false);
    }
  }
  return (
    <div
      className=" min-h-screen flex justify-center items-center bg-[#4cc9f0]"
      onClick={handleClick}
    >
      <form className="flex flex-col justify-center items-center space-y-2 text-white bg-[#0d3b66] p-12 rounded-lg shadow-xl/20 shadow-xl/20 w-2/5">
        <h1 className="text-2xl font-bold mb-4">Requesting a Loan</h1>
        <hr />
        <label>name:</label>
        <input
          type="text"
          name="name"
          className={widthClass}
          value={LoanInputs.name}
          onChange={(event) => {
            setLoanInputs({ ...LoanInputs, name: event.target.value });
          }}
        />

        <label className="">Phone number:</label>
        <input
          type="text"
          name="phone"
          className={widthClass}
          value={LoanInputs.phoneNumber}
          onChange={(event) => {
            setLoanInputs({ ...LoanInputs, phoneNumber: event.target.value });
          }}
        />

        <label>age:</label>
        <input
          type="text"
          name="age"
          className={widthClass}
          value={LoanInputs.age}
          onChange={(event) => {
            setLoanInputs({ ...LoanInputs, age: event.target.value });
          }}
        />

        <label>Are you employed?</label>
        <input
          type="checkbox"
          name="employed"
          className={widthClass}
          checked={LoanInputs.isEmployee}
          onChange={(event) => {
            setLoanInputs({ ...LoanInputs, isEmployee: event.target.checked });
          }}
        />

        <label>salary: </label>
        <select
          name="salary"
          className="border border-black bg-white text-black mb-4 rounded-sm"
          value={LoanInputs.salaryRang}
          onChange={(event) => {
            setLoanInputs({ ...LoanInputs, salaryRang: event.target.value });
          }}
        >
          <option>less than $50,000</option>
          <option>between $50,000 - $100,000</option>
          <option>more than $100,000</option>
        </select>

        <button
          type="submit"
          className={`self-center w-fit bg-[#4895ef] hover:bg-[#4361ee] text-white px-6 py-2 rounded-sm mt-6${
            isBtnDisable
              ? "bg-gray-400! cursor-not-allowed"
              : "bg-[#4895ef] hover:bg-[#4361ee] cursor-pointer"
          }`}
          disabled={isBtnDisable}
          onClick={handleFormSubmit}
        >
          Submit
        </button>
      </form>

      <FormSuccess errorMessage={errorMessage} isVisible={showModels} />
    </div>
  );
}
