export default function FormHeader({ step }) {
  const navigationName = ['YOUR INFO', 'SELECT PLAN', 'ADD-ONS', 'SUMMARY'];

  return (
    <div className="flex h-36 items-center justify-center gap-4 bg-[url('../assets/images/bg-sidebar-mobile.svg')] bg-cover bg-center bg-no-repeat md:h-auto md:w-2/5 md:shrink-0 md:flex-col md:items-start md:justify-start md:rounded-md md:bg-[url('../assets/images/bg-sidebar-desktop.svg')] md:px-4 md:py-8 lg:w-2/6 lg:px-8">
      {navigationName.map((name, index) => (
        <div
          className="mb-8 md:mb-0 md:flex md:flex-row md:items-center md:gap-x-4"
          key={index}
        >
          <div
            className={`rounded-full px-3 py-1 ring-1 ring-Blue-300 ${step === index + 1 ? 'bg-Blue-300' : 'bg-transparent'}`}
          >
            <span
              className={`font-medium ${step === index + 1 ? 'text-Blue-950' : 'text-White'}`}
            >
              {index + 1}
            </span>
          </div>
          <div className="hidden md:flex md:flex-col">
            <span>STEP {index + 1}</span>
            <span className="text-White">{name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
