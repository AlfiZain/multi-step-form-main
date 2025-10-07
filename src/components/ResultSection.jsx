import thankYouIcon from '../assets/images/icon-thank-you.svg';

export default function ResultSection() {
  return (
    <section className="flex flex-col items-center justify-center gap-y-4 rounded-xl bg-White px-6 py-20 text-center">
      <img src={thankYouIcon} alt="thank you icon" className="h-auto w-12" />
      <h2 className="text-2xl font-bold text-Blue-950 md:text-3xl lg:text-4xl">
        Thank you!
      </h2>
      <p className="font-medium">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com
      </p>
    </section>
  );
}
