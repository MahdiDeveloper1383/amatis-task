type IService = {
  id: number;
  name: string;
  description: string;
  href: string;
};

type ServiceCardProps = {
  service: IService;
};
const Services = [
  {
    id: 1,
    name: "خدمات پذیرایی",
    description: "ارائه خدمات پذیرایی حرفه‌ای برای انواع مراسم",
    href: "/catering-services",
  },
  {
    id: 2,
    name: "کافه بار و نوشیدنی",
    description: "سرو انواع نوشیدنی و راه‌اندازی کافه بار اختصاصی",
    href: "/coffee-bar",
  },
  {
    id: 3,
    name: "فینگر فود",
    description: "تهیه و سرو انواع فینگر فود برای مراسم شما",
    href: "/finger-food",
  },
  {
    id: 4,
    name: "غذا و کترینگ",
    description: "تهیه غذا و کترینگ متناسب با سلیقه شما",
    href: "/catering",
  },
  {
    id: 5,
    name: "نیروی انسانی",
    description: "تأمین نیروی انسانی متخصص و آموزش‌دیده",
    href: "/staff",
  },
  {
    id: 6,
    name: "گل و تاج گل",
    description: "طراحی و اجرای گل‌آرایی و تاج گل برای مراسم",
    href: "/flowers",
  },
  {
    id: 7,
    name: "برگزاری ایونت",
    description: "برنامه‌ریزی و اجرای رویدادهای اختصاصی",
    href: "/events",
  },
  {
    id: 8,
    name: "پذیرایی و همایش",
    description: "مدیریت و اجرای خدمات پذیرایی همایش‌ها",
    href: "/conferences",
  },
];

const navigation = [
  { label: "مجلس آرا", href: "#top" },
  { label: "مقالات", href: "#articles" },
  { label: "درباره ما", href: "#about" },
  { label: "تماس با ما", href: "#contact" },
];
import type { ReactNode } from "react";

type StatItemProps = {
  icon: ReactNode;
  value: string;
  label: string;
};

function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <div className="flex items-center justify-center gap-2 border-l border-[#D4AF37] py-4 pl-8 last:border-l-0">
      {icon}

      <div className="flex flex-col items-center">
        <span className="text-2xl font-semibold text-[#292524]">{value}</span>
        <span className="text-[15px] text-[#5D5D5D]">{label}</span>
      </div>
    </div>
  );
}
function ServiceCard({ service }: ServiceCardProps) {
  return (
    <a
      href={service.href}
      dir="rtl"
      className="group block min-h-64 w-full rounded-xl
        focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-[#F96E2A]"
    >
      <div
        className="relative min-h-64 w-full md:h-64
          md:transition-transform md:duration-700
          md:[transform-style:preserve-3d]
          md:group-hover:[transform:rotateY(180deg)]
          md:group-focus-visible:[transform:rotateY(180deg)]
          motion-reduce:transition-none"
      >
        {/* Front */}
        <div
          className="flex min-h-64 flex-col items-center justify-center
            rounded-xl border border-gray-200 bg-white p-6 text-center shadow-md
            md:absolute md:inset-0 md:h-full
            md:[backface-visibility:hidden]"
        >
          <span className="mb-4 text-4xl font-bold text-[#F96E2A]">
            {String(service.id).padStart(2, "0")}
          </span>

          <h3 className="text-xl font-bold text-[#292524]">{service.name}</h3>

          <p className="mt-3 text-sm leading-7 text-gray-500 md:hidden">
            {service.description}
          </p>

          <span className="mt-4 text-sm text-gray-500 md:hidden">
            مشاهده خدمات ←
          </span>

          <span className="mt-4 hidden text-sm text-gray-500 md:block">
            برای مشاهده جزئیات هاور کنید
          </span>
        </div>

        {/* Back - Desktop */}
        <div
          className="hidden rounded-xl bg-[#F96E2A] p-6 text-center
            text-white md:absolute md:inset-0 md:flex md:h-full
            md:flex-col md:items-center md:justify-center
            md:[transform:rotateY(180deg)]
            md:[backface-visibility:hidden]"
        >
          <h3 className="mb-4 text-xl font-bold">{service.name}</h3>

          <p className="mb-6 text-sm leading-7">{service.description}</p>

          <span className="rounded-lg border border-white px-5 py-2 text-sm">
            مشاهده خدمات ←
          </span>
        </div>
      </div>
    </a>
  );
}

function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#FFF9F2] text-right">
      {/* Header */}
      <header className="relative z-50 w-full border-b border-gray-200 bg-[#FFF9F2]">
        <div className="mx-auto flex min-h-[80px] max-w-[1440px] items-center justify-between gap-4 px-4 py-3">
          {/* Logo */}
          <a href="#top" className="shrink-0">
            <img
    src={`${import.meta.env.BASE_URL}logo۱-2-e1790680821107.png`}
              className="h-auto w-20 sm:w-24"
              alt="لوگوی مجلس آرا"
            />
          </a>

          {/* Navigation */}
          <nav className="hidden lg:block" aria-label="منوی اصلی">
            <ul className="flex items-center gap-8">
              {navigation.slice(0, 1).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-lg font-bold text-gray-800 transition-colors hover:text-[#F96E2A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              <li className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 text-lg font-bold text-gray-800 transition-colors hover:text-[#F96E2A] focus-visible:outline-2 focus-visible:outline-[#F96E2A]"
                  aria-haspopup="true"
                >
                  خدمات
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 fill-current transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    viewBox="0 0 320 512"
                  >
                    <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" />
                  </svg>
                </button>

                <ul
                  className="invisible absolute right-0 top-full min-w-52
                    translate-y-2 rounded-lg bg-white py-2 opacity-0 shadow-xl
                    transition-all duration-200
                    group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
                    group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                >
                  {Services.map((service) => (
                    <li key={service.id}>
                      <a
                        href={service.href}
                        className="block px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-orange-50 hover:text-[#F96E2A]"
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-lg font-bold text-gray-800 transition-colors hover:text-[#F96E2A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="https://majlesaragroup.com/%da%af%d9%84-%d9%88-%d8%aa%d8%a7%d8%ac-%da%af%d9%84/"
              className="inline-flex items-center gap-2 rounded-md bg-[#F96E2A] px-3 py-2 text-xs text-white transition-transform hover:scale-95 sm:px-4 sm:text-sm"
            >
              گل و تاج گل
            </a>
            <div className="hidden flex-col border-l border-gray-300 pl-3 text-sm sm:flex">
              <a className="text-[#000000]" href="tel:+982191558829">
                ۰۲۱۹۱۵۵۸۸۲۹
              </a>
              <a className="text-[#000000]" href="tel:+982191558829">
                ۰۲۱۹۱۵۵۸۸۲۹
              </a>
            </div>
            <div>
              <a className="inline-flex items-center justify-center bg-[#292524] text-[#D4AF37] p-2.5 rounded-full text-center ">
                <svg
                  aria-hidden="true"
                  className="w-9 h-9 fill-current -rotate-45"
                  viewBox="0 0 384 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M97.333 506.966c-129.874-129.874-129.681-340.252 0-469.933 5.698-5.698 14.527-6.632 21.263-2.422l64.817 40.513a17.187 17.187 0 0 1 6.849 20.958l-32.408 81.021a17.188 17.188 0 0 1-17.669 10.719l-55.81-5.58c-21.051 58.261-20.612 122.471 0 179.515l55.811-5.581a17.188 17.188 0 0 1 17.669 10.719l32.408 81.022a17.188 17.188 0 0 1-6.849 20.958l-64.817 40.513a17.19 17.19 0 0 1-21.264-2.422zM247.126 95.473c11.832 20.047 11.832 45.008 0 65.055-3.95 6.693-13.108 7.959-18.718 2.581l-5.975-5.726c-3.911-3.748-4.793-9.622-2.261-14.41a32.063 32.063 0 0 0 0-29.945c-2.533-4.788-1.65-10.662 2.261-14.41l5.975-5.726c5.61-5.378 14.768-4.112 18.718 2.581zm91.787-91.187c60.14 71.604 60.092 175.882 0 247.428-4.474 5.327-12.53 5.746-17.552.933l-5.798-5.557c-4.56-4.371-4.977-11.529-.93-16.379 49.687-59.538 49.646-145.933 0-205.422-4.047-4.85-3.631-12.008.93-16.379l5.798-5.557c5.022-4.813 13.078-4.394 17.552.933zm-45.972 44.941c36.05 46.322 36.108 111.149 0 157.546-4.39 5.641-12.697 6.251-17.856 1.304l-5.818-5.579c-4.4-4.219-4.998-11.095-1.285-15.931 26.536-34.564 26.534-82.572 0-117.134-3.713-4.836-3.115-11.711 1.285-15.931l5.818-5.579c5.159-4.947 13.466-4.337 17.856 1.304z" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="top"
          className="relative mb-28 min-h-[540px] bg-[url('/5590a841-3592-4d44-be87-9a112df59786.webp')] bg-cover bg-center bg-no-repeat sm:min-h-[600px]"
        >
          <div className="flex min-h-[540px] text-right items-center justify-center bg-white/10 sm:min-h-[600px] md:justify-end">
            <div className="flex w-full flex-col justify-end items-center gap-5 p-6 text-right md:ml-[60%] md:w-[35%]">
              <h2 className="text-xl font-black text-[#292524] sm:text-2xl">
                خدمات پذیرایی و تشریفات
              </h2>

              <h1 className="text-6xl text-shadow-lg text-shadow-[#F96E2A] font-bold text-[#292524] sm:text-6xl">
                مجلس آرا
              </h1>

              <p className="max-w-lg leading-8 text-[#5D5D5D]">
                مجلس آرا مجری تخصصی نمایشگاه‌های لوکس و رویدادهای رسمی با خدماتی
                بی‌نقص، طراحی چشم‌نواز و تشریفاتی در شأن برند شما.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F96E2A] bg-[#F96E2A] px-7 py-3 font-medium text-white transition-colors hover:bg-transparent hover:text-[#F96E2A]"
                >
                  مشاهده خدمات
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 448 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z" />
                  </svg>
                </a>
                <a
                  href="tel:+982191558829"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F96E2A] px-7 py-3 font-medium text-[#292524] transition-colors hover:bg-[#F96E2A] hover:text-white"
                >
                  ارتباط با ما
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 512 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div
            dir="rtl"
            className="absolute -bottom-20 left-1/2 z-20 grid w-[92%] -translate-x-1/2 grid-cols-2 rounded-xl border border-[#BEBEBE] bg-white p-3 shadow-xl md:-bottom-14 md:w-[85%] md:grid-cols-4 md:p-5"
          >
            {/* سال تجربه */}
            <StatItem
              value="+10"
              label="سال تجربه"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.5 1C8.05228 1 8.5 1.44772 8.5 2V3H15.5V2C15.5 1.44772 15.9477 1 16.5 1C17.0523 1 17.5 1.44772 17.5 2V3.02469C20.0267 3.27555 22 5.40733 22 8V17C22 19.7614 19.7614 22 17 22H7C4.23858 22 2 19.7614 2 17V8C2 5.40733 3.97334 3.27555 6.5 3.02469V2C6.5 1.44772 6.94772 1 7.5 1ZM4.17071 7H19.8293C19.4175 5.83481 18.3062 5 17 5H7C5.69378 5 4.58254 5.83481 4.17071 7ZM20 9H4V17C4 18.6569 5.34315 20 7 20H17C18.6569 20 20 18.6569 20 17V9ZM6 12C6 11.4477 6.44772 11 7 11H11C11.5523 11 12 11.4477 12 12V16C12 16.5523 11.5523 17 11 17H7C6.44772 17 6 16.5523 6 16V12ZM10 13H8V15H10V13Z"
                    fill="#D4AF37"
                  />
                </svg>
              }
            />

            {/* پذیرایی VIP */}
            <StatItem
              value="پذیرایی VIP"
              label="تخصصی"
              icon={
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 576 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M464 0H112c-4 0-7.8 2-10 5.4L2 152.6c-2.9 4.4-2.6 10.2.7 14.2l276 340.8c4.8 5.9 13.8 5.9 18.6 0l276-340.8c3.3-4.1 3.6-9.8.7-14.2L474.1 5.4C471.8 2 468.1 0 464 0zm-19.3 48l63.3 96h-68.4l-51.7-96h56.8zm-202.1 0h90.7l51.7 96H191l51.6-96zm-111.3 0h56.8l-51.7 96H68l63.3-96zm-43 144h51.4L208 352 88.3 192zm102.9 0h193.6L288 435.3 191.2 192zM368 352l68.2-160h51.4L368 352z"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    fill="#D4AF37"
                  />
                </svg>
              }
            />

            {/* مراسم برگزار شده */}
            <StatItem
              value="+500"
              label="مراسم برگزار شده"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 118 118"
                  fill="none"
                >
                  <path
                    d="M102.139 88.5C105.823 88.5 108.753 86.1818 111.385 82.9397C116.77 76.3037 107.927 71.0006 104.555 68.4036C101.126 65.7634 97.2979 64.2677 93.4167 63.9167M88.5 54.0833C95.2884 54.0833 100.792 48.5802 100.792 41.7917C100.792 35.0032 95.2884 29.5 88.5 29.5"
                    stroke="#D4AF37"
                    strokeWidth="8.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M15.8609 88.5C12.1769 88.5 9.24658 86.1818 6.61557 82.9397C1.22955 76.3037 10.0726 71.0006 13.4453 68.4036C16.8738 65.7634 20.702 64.2677 24.5833 63.9167M27.0416 54.0833C20.2531 54.0833 14.7499 48.5802 14.7499 41.7917C14.7499 35.0032 20.2531 29.5 27.0416 29.5"
                    stroke="#D4AF37"
                    strokeWidth="8.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M39.7453 74.2967C34.7216 77.4031 21.5496 83.7461 29.5722 91.6831C33.4912 95.5603 37.8559 98.3333 43.3435 98.3333H74.6566C80.1441 98.3333 84.5086 95.5603 88.4277 91.6831C96.4502 83.7461 83.2785 77.4031 78.2546 74.2967C66.4738 67.0122 51.5261 67.0122 39.7453 74.2967Z"
                    stroke="#D4AF37"
                    strokeWidth="8.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M76.2083 36.875C76.2083 46.3789 68.5039 54.0833 59 54.0833C49.496 54.0833 41.7916 46.3789 41.7916 36.875C41.7916 27.3711 49.496 19.6667 59 19.6667C68.5039 19.6667 76.2083 27.3711 76.2083 36.875Z"
                    stroke="#D4AF37"
                    strokeWidth="8.5"
                  />
                </svg>
              }
            />

            {/* پوشش گسترده */}
            <StatItem
              value="پوشش گسترده"
              label="در سراسر ایران"
              icon={
                <svg
                  aria-hidden="true"
                  height="24"
                  width="24"
                  viewBox="0 0 384 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    fill="#D4AF37"
                  />
                </svg>
              }
            />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white px-4 py-12 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-12 text-center">
              <h2 className="inline-block rounded-xl border-b-2 border-[#F96E2A] px-5 pb-3 text-3xl font-semibold text-[#292524]">
                خدمات مجلس آرا
              </h2>

              <p className="mt-5 text-gray-600">خدماتی برای هر نوع مراسم</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
