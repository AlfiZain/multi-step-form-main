export default function Summary({
  form,
  plans,
  addOns,
  multiplier,
  onRedirectStep,
}) {
  const selectedPlan = plans.find((plan) => form.plan === plan.name);
  const seletedAddOns = addOns.filter((addOn) =>
    form.addOns.includes(addOn.name),
  );
  const totalAddOns = seletedAddOns.reduce(
    (acc, current) => acc + current.price,
    0,
  );
  const total = form.isYearly
    ? (Number(selectedPlan.price) + Number(totalAddOns)) * multiplier
    : Number(selectedPlan.price) + Number(totalAddOns);
  console.log(total);
  return (
    <div className="flex flex-col gap-y-4 rounded-xl bg-White px-6 py-8">
      <h2 className="text-2xl font-bold text-Blue-950 md:text-3xl lg:text-4xl">
        Finishing up
      </h2>
      <p className="font-medium">
        Double-check everything looks OK before confirming.
      </p>

      <div className="flex flex-col gap-y-4 rounded-md bg-Blue-100 p-4">
        <div className="flex justify-between border-b-1 border-b-Grey-500 font-bold">
          <div className="mb-4 inline-flex flex-col items-start">
            <span className="text-Blue-950">
              {form.plan} {form.isYearly ? '(Yearly)' : '(Monthly)'}
            </span>
            <button
              onClick={() => onRedirectStep(2)}
              className="cursor-pointer text-sm underline hover:text-Purple-600 focus:text-Purple-600"
            >
              Change
            </button>
          </div>
          <span className="text-Blue-950">
            {form.isYearly
              ? `$${Number(selectedPlan.price) * multiplier}/yr`
              : `$${Number(selectedPlan.price)}/mo`}
          </span>
        </div>
        {seletedAddOns.map((selectedAddOn, index) => (
          <div key={index} className="flex justify-between">
            <span>{selectedAddOn.name}</span>
            <span className="text-Blue-950">
              {form.isYearly
                ? `+$${Number(selectedAddOn.price) * multiplier}/yr`
                : `+$${selectedAddOn.price}/mo`}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-between p-4">
        <span>Total {form.isYearly ? '(per year)' : '(per month)'}</span>
        <span className="font-bold text-Purple-600">
          {form.isYearly ? `+$${total}/yr` : `+$${total}/mo`}
        </span>
      </div>
    </div>
  );
}
