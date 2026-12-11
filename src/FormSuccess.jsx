export default function FormSuccess({ isVisible, errorMessage = null }) {
  if (isVisible)
    return (
      <div className="absolute w-full h-full flex justify-center items-center p-5 min-h-screen bg-black/80">
        <div className="bg-white w-300 flex justify-center items-center p-3 p-6 ">
          <h1
            className={`text-[30px] font-bold ${
              errorMessage ? "text-red-600" : "text-green-700"
            }
          }`}
          >
            {/*The form has been submitted successfuly*/}
            {errorMessage != null
              ? errorMessage
              : "The form has been submitted successfuly"}
          </h1>
        </div>
      </div>
    );
  else {
    return;
    <></>;
  }
}
