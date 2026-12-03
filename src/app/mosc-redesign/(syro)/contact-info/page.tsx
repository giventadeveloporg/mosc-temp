import React from 'react';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import QuickLinks from '../components/QuickLinks';
import SyroPageBanner from '../components/SyroPageBanner';

export const metadata = {
  title: 'Contact Info | MOSC',
  description: 'Contact information for the Malankara Orthodox Syrian Church headquarters at Catholicate Palace, Kottayam, Kerala, India.',
  keywords: ['Contact', 'MOSC', 'Malankara Orthodox Church', 'Catholicate Palace', 'Kottayam'],
};

const ContactInfoPage = () => {
  const contactInfo = {
    organization: 'Malankara Orthodox Church',
    address: {
      building: 'Catholicate Palace',
      postOffice: 'Devalokam P.O.',
      via: 'Muttambalam',
      city: 'Kottayam',
      pin: '686 004',
      state: 'Kerala',
      country: 'India'
    },
    phone: {
      primary: '0481 2578500',
      secondary: '2578499'
    },
    email: {
      catholicos: {
        label: 'Office of H. H. The Catholicos',
        address: 'catholicos@mosc.in'
      },
      pro: {
        label: 'Public Relations Officer',
        address: 'pro@mosc.in'
      }
    }
  };

  const BANNER_DESCRIPTION =
    'Contact information for the Malankara Orthodox Syrian Church headquarters at Catholicate Palace, Kottayam, Kerala, India.';

  return (
    <div className="bg-syro-bg-gray">
      <SyroPageBanner
        title="Contact Info"
        breadcrumbFrom="home"
        description={BANNER_DESCRIPTION}
      />

      <section className="py-16 bg-syro-bg-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Address Card */}
            <div className="bg-white rounded-lg shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,rgba(0,0,0,0.3)_0px_3px_7px_-3px] p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-syro-red/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-syro-red" aria-hidden="true" />
                </div>
                <h2 className="font-syro-display font-semibold text-2xl text-syro-blue">
                  Address
                </h2>
              </div>
              <div className="space-y-2">
                <p className="font-syro-primary font-semibold text-lg text-syro-blue inline-flex items-center gap-2">
                  <Building2 className="w-5 h-5 shrink-0 text-syro-red" aria-hidden="true" />
                  {contactInfo.organization}
                </p>
                <div className="font-syro-primary text-syro-dark-gray leading-relaxed">
                  <p>{contactInfo.address.building}</p>
                  <p>{contactInfo.address.postOffice}</p>
                  <p>(Via.) {contactInfo.address.via}</p>
                  <p>{contactInfo.address.city} – {contactInfo.address.pin}</p>
                  <p>{contactInfo.address.state}, {contactInfo.address.country}</p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-lg shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,rgba(0,0,0,0.3)_0px_3px_7px_-3px] p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-syro-red/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-syro-red" aria-hidden="true" />
                </div>
                <h2 className="font-syro-display font-semibold text-2xl text-syro-blue">
                  Phone
                </h2>
              </div>
              <div className="space-y-3">
                <div>
                  <a 
                    href={`tel:+91${contactInfo.phone.primary.replace(/\s/g, '')}`}
                    className="font-syro-primary text-lg text-syro-red hover:text-syro-blue transition-all duration-300 block"
                  >
                    {contactInfo.phone.primary}
                  </a>
                </div>
                <div>
                  <a 
                    href={`tel:+91${contactInfo.phone.secondary.replace(/\s/g, '')}`}
                    className="font-syro-primary text-lg text-syro-red hover:text-syro-blue transition-all duration-300 block"
                  >
                    {contactInfo.phone.secondary}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Email Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-8">
            {/* Catholicos Email */}
            <div className="bg-white rounded-lg shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,rgba(0,0,0,0.3)_0px_3px_7px_-3px] p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-syro-red/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-syro-red" aria-hidden="true" />
                </div>
                <h2 className="font-syro-display font-semibold text-xl text-syro-blue">
                  {contactInfo.email.catholicos.label}
                </h2>
              </div>
              <div>
                <a 
                  href={`mailto:${contactInfo.email.catholicos.address}`}
                  className="font-syro-primary text-lg text-syro-red hover:text-syro-blue transition-all duration-300"
                >
                  {contactInfo.email.catholicos.address}
                </a>
              </div>
            </div>

            {/* PRO Email */}
            <div className="bg-white rounded-lg shadow-[rgba(50,50,93,0.25)_0px_6px_12px_-2px,rgba(0,0,0,0.3)_0px_3px_7px_-3px] p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-syro-red/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-syro-red" aria-hidden="true" />
                </div>
                <h2 className="font-syro-display font-semibold text-xl text-syro-blue">
                  {contactInfo.email.pro.label}
                </h2>
              </div>
              <div>
                <a 
                  href={`mailto:${contactInfo.email.pro.address}`}
                  className="font-syro-primary text-lg text-syro-red hover:text-syro-blue transition-all duration-300"
                >
                  {contactInfo.email.pro.address}
                </a>
              </div>
            </div>
          </div>
          <QuickLinks />
        </div>
      </section>
    </div>
  );
};

export default ContactInfoPage;




