import arcadeIcon from '../assets/images/icon-arcade.svg';
import advanceIcon from '../assets/images/icon-advanced.svg';
import proIcon from '../assets/images/icon-pro.svg';

export default function PlanInput({ plans, multiplier, form, onChange }) {
  const icon = [arcadeIcon, advanceIcon, proIcon];
  return (
    <div className="flex flex-col gap-y-4 rounded-xl bg-White px-6 py-8">
      <h2 className="text-2xl font-bold text-Blue-950 md:text-3xl lg:text-4xl">
        Select your plan
      </h2>
      <p className="font-medium">
        You have the option of monthly or yearly billing.
      </p>
      <div className="flex flex-col gap-4 lg:flex-row">
        {plans.map((plan, index) => (
          <label
            key={index}
            className="flex cursor-pointer flex-row items-center gap-4 rounded-md p-4 ring-1 ring-Grey-500 transition duration-300 outline-none focus-within:bg-Blue-100 focus-within:ring-Purple-600 hover:bg-Blue-100 hover:ring-Purple-600 has-checked:bg-Blue-100 has-checked:ring-Purple-600 lg:w-1/3 lg:flex-col lg:items-start"
          >
            <input
              type="radio"
              name="plan"
              value={plan.name}
              checked={form.plan === plan.name}
              onChange={onChange}
              className="sr-only"
            />
            <img src={icon[index]} alt={`${plan.name} icon`} />
            <div className="flex flex-col items-start">
              <span className="font-bold text-Blue-950">{plan.name}</span>
              {form.isYearly ? (
                <>
                  <span>${Number(plan.price) * multiplier}/yr</span>
                  <span className="text-Blue-950">2 months free</span>
                </>
              ) : (
                <span className="font-medium">${plan.price}/mo</span>
              )}
            </div>
          </label>
        ))}
      </div>

      <div className="flex items-center justify-center rounded-md bg-Blue-100 p-4">
        <span
          className={`mr-3 text-sm font-bold ${form.isYearly ? 'text-Grey-500' : 'text-Blue-950'}`}
        >
          Monthly
        </span>
        <label
          className="inline-flex cursor-pointer"
          aria-label="toggle monthly yearly plan"
        >
          <input
            type="checkbox"
            name="isYearly"
            className="peer sr-only"
            checked={form.isYearly}
            onChange={onChange}
          />

          <div className="relative h-6 w-12 rounded-full bg-Blue-950 transition duration-300 peer-hover:ring-1 peer-hover:ring-Grey-500 peer-focus:ring-1 peer-focus:ring-Grey-500 after:absolute after:top-[4px] after:left-[4px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition after:duration-300 after:content-[''] peer-checked:after:translate-x-6" />
        </label>
        <span
          className={`ml-3 text-sm font-bold ${form.isYearly ? 'text-Blue-950' : 'text-Grey-500'}`}
        >
          Yearly
        </span>
      </div>
    </div>
  );
}
