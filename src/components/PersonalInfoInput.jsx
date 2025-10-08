export default function PersonalInfoInput({ form, error, onChange }) {
  return (
    <div className="flex flex-col gap-y-4 rounded-xl bg-White px-6 py-8">
      <h2 className="text-2xl font-bold text-Blue-950 md:text-3xl lg:text-4xl">
        Personal Info
      </h2>
      <p className="font-medium">
        Please provide your name, email address, and phone number.
      </p>
      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="name" className="shrink-0 font-medium text-Blue-950">
            Name
          </label>
          {error?.name && (
            <span className="text-right font-bold text-Red-500">
              {error?.name}
            </span>
          )}
        </div>
        <input
          type="text"
          name="name"
          id="name"
          value={form.name}
          onChange={onChange}
          placeholder="e.g. Stephen King"
          className={`w-full cursor-pointer rounded-md px-4 py-2 font-medium text-Blue-950 ring-1 transition duration-300 outline-none placeholder:text-Grey-500 hover:ring-Purple-600 focus:ring-Purple-600 ${error.name ? 'ring-Red-500' : 'ring-Grey-500'}`}
        />
      </div>
      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="email" className="shrink-0 font-medium text-Blue-950">
            Email Address
          </label>
          {error?.email && (
            <span className="text-right font-bold text-Red-500">
              {error?.email}
            </span>
          )}
        </div>
        <input
          type="email"
          name="email"
          id="email"
          value={form.email}
          onChange={onChange}
          placeholder="e.g. stephenking@lorem.com"
          className={`w-full cursor-pointer rounded-md px-4 py-2 font-medium text-Blue-950 ring-1 transition duration-300 outline-none placeholder:text-Grey-500 hover:ring-Purple-600 focus:ring-Purple-600 ${error.email ? 'ring-Red-500' : 'ring-Grey-500'}`}
        />
      </div>
      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="phone" className="shrink-0 font-medium text-Blue-950">
            Phone Number
          </label>
          {error?.phone && (
            <span className="text-right font-bold text-Red-500">
              {error?.phone}
            </span>
          )}
        </div>
        <input
          type="tel"
          name="phone"
          id="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="e.g. +1 234 567 890"
          className={`w-full cursor-pointer rounded-md px-4 py-2 font-medium text-Blue-950 ring-1 transition duration-300 outline-none placeholder:text-Grey-500 hover:ring-Purple-600 focus:ring-Purple-600 ${error.phone ? 'ring-Red-500' : 'ring-Grey-500'}`}
        />
      </div>
    </div>
  );
}
