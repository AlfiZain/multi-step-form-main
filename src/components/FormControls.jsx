export default function FormControls({
  step,
  onGoBackClick,
  onNextStepClick,
  onConfirmClick,
}) {
  return (
    <div className="flex flex-row-reverse justify-between bg-White p-4 md:px-10">
      {step === 4 ? (
        <button
          onClick={onConfirmClick}
          className="cursor-pointer rounded-md bg-Purple-600 px-6 py-2 text-White transition duration-300 hover:brightness-150 focus:brightness-150"
        >
          Confirm
        </button>
      ) : (
        <button
          onClick={onNextStepClick}
          className="cursor-pointer rounded-md bg-Blue-950 px-6 py-2 text-White transition duration-300 hover:brightness-150 focus:brightness-150"
        >
          Next Step
        </button>
      )}

      {step > 1 && (
        <button
          onClick={onGoBackClick}
          className="cursor-pointer rounded-md bg-transparent px-6 py-2 font-medium text-Grey-500 transition duration-300 hover:text-Blue-950 focus:text-Blue-950"
        >
          Go Back
        </button>
      )}
    </div>
  );
}
