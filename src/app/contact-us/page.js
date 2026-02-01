'use client';
import Cards from '../components/common/Cards';
import ContactFormWithMap from '../components/common/Form';
import Fotter from '../components/common/Fotter';
import { VerticalBorderPattern } from '../components/common/Icon';
import ScheduleBanner from '../components/common/ScheduleBanner';
import ZigZagContent from '../components/common/ZigZagContent';
import Navbar from '../components/Navbar';
import { contactUsContent } from '../constants/constants';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function page() {
  const contactDetails = [
    // { icon: 'LocationIcon', label: '102 California Drive, Whitby, ON, CA' },
    { icon: 'LocationIcon', label: '105 Consumer Drive, Whitby, ON, CA' },
    { icon: 'PhoneIcon', label: '+1 249 643 2042' },
    { icon: 'MailIcon', label: 'info@maplerecord.com' },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    const section = document.getElementById('schedule-demo');
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Section visible → add hash
          history.replaceState(null, '', '#schedule-demo');
          section.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        } else {
          // Section not visible → remove hash
          history.replaceState(
            null,
            '',
            window.location.pathname + window.location.search
          );
        }
      },
      {
        threshold: 0.5, // 50% visible
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Navbar />

      {/* Top Section */}
      <main className="flex w-full relative z-1 max-w-7xl mx-auto  flex-col items-center bg-white">
        <VerticalBorderPattern gradientName={'backgroundGlow'}>
          <section className="flex w-full  max-w-300 mx-auto flex-col h-full items-start justify-center  pb-15 pt-30 gap-8">
            <div
              className={`flex flex-col h-full items-start lg:w-full max-xs:px-5 xs:px-10 gap-4 justify-center`}
            >
              <div
                data-aos="fade-up"
                data-aos-duration="400"
                className={`font-heading text-black w-full text-[44px]   font-bold text-center`}
              >
                Contact Us
              </div>
            </div>
            <ZigZagContent
              mapData={contactUsContent}
              mustHaveBottomPadding=""
              mustHaveLeftRightPadding=""
              heroSection={true}
              zigZagClassName="flex lg:flex-row-reverse max-lg:flex-col    w-full justify-between gap-6 p-8"
            />
          </section>
        </VerticalBorderPattern>

        <VerticalBorderPattern gradientName={'backgroundGradientAnimation'}>
          <section
            id="schedule-demo"
            className="flex w-full  max-w-300 mx-auto flex-col h-full items-start justify-center max-xs:px-5 xs:px-10 py-15 gap-8"
          >
            <div
              className={`flex flex-col h-full items-start lg:w-full  gap-4 justify-center`}
            >
              <div
                data-aos="fade-up"
                data-aos-duration="600"
                className={`font-heading text-black w-full text-3xl   font-bold text-center`}
              >
                Ready to enhance your records management?
              </div>
            </div>
            <ContactFormWithMap />
          </section>
        </VerticalBorderPattern>
        {/* Cards */}
        <VerticalBorderPattern gradientName={'backgroundGradient'}>
          <section className="flex w-full  max-w-300 mx-auto flex-col h-full items-start justify-center max-xs:px-5 xs:px-10 py-15 gap-8">
            <div className="flex max-md:flex-wrap lg:flex-row gap-6 w-full h-full pb-20">
              {contactDetails?.map((item, i) => (
                <Cards
                  content={item}
                  key={i}
                  flexCss={'text-center'}
                  groupCss={'flex-col gap-4 min-h-30'}
                />
              ))}
            </div>
          </section>
        </VerticalBorderPattern>

        <ScheduleBanner />
      </main>
      <Fotter />
    </div>
  );
}
