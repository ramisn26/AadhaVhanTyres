import React from 'react';

const contactDetails = {
    address: "No 18, Poosari Chennimalai 1st street, Near Surampatti 4 Road, Near Valli Hospital Cut Road, Near Kumaraswamy Hospital, Erode - 638 009",
    email: "aadhavhantyre.02019@gmail.com",
    phones: [
        { name: "Sathish V", number: "98425 79292" },
        { name: "Ramesh V", number: "83447 84334" },
    ],
    mapSrc: "https://maps.google.com/maps?q=18%20Poosari%20Chennimalai%201st%20street%20Erode&t=&z=15&ie=UTF8&iwloc=&output=embed"
};

// Fix: Changed icon prop type from JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const ContactInfoItem: React.FC<{ icon: React.ReactElement, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-orange-500/10 rounded-full text-orange-500">
            {icon}
        </div>
        <div className="ml-4">
            <h4 className="text-lg font-semibold text-slate-200">{title}</h4>
            <div className="text-slate-400">{children}</div>
        </div>
    </div>
);

const ContactSection: React.FC = () => {
    return (
        <section className="py-20 bg-slate-900 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold">Get In Touch</h2>
                    <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                        Ready for a better drive? Contact us today to book an appointment or for any inquiries.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <ContactInfoItem
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                            title="Our Address"
                        >
                            <p>{contactDetails.address}</p>
                        </ContactInfoItem>

                        <ContactInfoItem
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
                            title="Call Us"
                        >
                            {contactDetails.phones.map(phone => (
                                <p key={phone.number}>
                                    {phone.name}: <a href={`tel:${phone.number.replace(/\s/g, '')}`} className="hover:text-orange-400">{phone.number}</a>
                                </p>
                            ))}
                        </ContactInfoItem>

                        <ContactInfoItem
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                            title="Email Us"
                        >
                            <a href={`mailto:${contactDetails.email}`} className="hover:text-orange-400">{contactDetails.email}</a>
                        </ContactInfoItem>
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-2xl h-80 lg:h-full">
                        <iframe
                            src={contactDetails.mapSrc}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Aadhavhan TYRE Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;