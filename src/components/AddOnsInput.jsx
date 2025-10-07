export default function AddOnsInput({
  addOns,
  multiplier,
  form,
  error,
  onChange,
}) {
  const options = [
    { title: 'Online service', subtitle: 'Access to multiplayer games' },
    { title: 'Larger storage', subtitle: 'Extra 1TB of cloud save' },
    { title: 'Customizable profile', subtitle: 'Custom theme on your profile' },
  ];

  return (
    <div className="flex flex-col gap-y-4 rounded-xl bg-White px-6 py-8">
      <h2 className="text-2xl font-bold text-Blue-950 md:text-3xl lg:text-4xl">
        Pick add-ons
      </h2>
      <p className="font-medium">
        Add-ons help enhance your gaming experience.
      </p>
      <div className="flex flex-col gap-4">
        {error?.addOns && (
          <span className="font-bold text-Red-500">{error?.addOns}</span>
        )}
        {addOns.map((addOn, index) => (
          <label
            key={index}
            className="flex cursor-pointer items-center gap-4 rounded-md p-4 ring-1 ring-Grey-500 transition duration-300 outline-none focus-within:ring-Purple-600 hover:ring-Purple-600 has-checked:bg-Blue-100 has-checked:ring-Purple-600"
          >
            <input
              type="checkbox"
              name="addOns"
              value={options[index].title}
              checked={form.addOns?.includes(options[index].title)}
              onChange={onChange}
              className="h-6 w-6 accent-Purple-600"
            />
            <div className="flex flex-col">
              <span className="font-bold text-Blue-950">
                {options[index].title}
              </span>
              <span>{options[index].subtitle}</span>
            </div>
            <span className="ml-auto font-medium text-Purple-600">
              {form.isYearly
                ? `+$${Number(addOn.price) * multiplier}/yr`
                : `+$${addOn.price}/mo`}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
