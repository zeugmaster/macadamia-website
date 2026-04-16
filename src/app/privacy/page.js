import Layout from '../components/Layout';

const SECTIONS = [
  {
    title: 'Information Collection and Use',
    body: [
      'For a better experience, while using our Service, we may require you to provide us with certain personally identifiable information. The information that we request will be retained on your device and is not collected by us in any way.',
    ],
  },
  {
    title: 'Log Data',
    body: [
      'We want to inform you that whenever you use our Service, in a case of an error in the app we collect data and information (through third-party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when utilizing our Service, the time and date of your use of the Service, and other statistics.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device\'s internal memory.',
      'This Service does not use these "cookies" explicitly. However, the app may use third-party code and libraries that use "cookies" to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.',
    ],
  },
  {
    title: 'Service Providers',
    body: [
      'We may employ third-party companies and individuals due to the following reasons:',
    ],
    list: [
      'To facilitate our Service;',
      'To provide the Service on our behalf;',
      'To perform Service-related services; or',
      'To assist us in analyzing how our Service is used.',
    ],
    afterList:
      'We want to inform users of this Service that these third parties have access to their Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.',
  },
  {
    title: 'Security',
    body: [
      'We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.',
    ],
  },
  {
    title: 'Links to Other Sites',
    body: [
      'This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.',
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      'We do not knowingly collect personally identifiable information from children. We encourage all children to never submit any personally identifiable information through the Application and/or Services. We encourage parents and legal guardians to monitor their children\'s Internet usage and to help enforce this Policy by instructing their children never to provide personally identifiable information through the Application and/or Services without their permission. If you have reason to believe that a child has provided personally identifiable information to us through the Application and/or Services, please contact us. You must also be at least 16 years of age to consent to the processing of your personally identifiable information in your country (in some countries we may allow your parent or guardian to do so on your behalf).',
    ],
  },
  {
    title: 'Changes to This Privacy Policy',
    body: [
      'We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page.',
    ],
  },
];

export default function Privacy() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-12 max-w-4xl mx-auto">
        <span className="eyebrow block mb-4">Legal</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95] mb-6">
          Privacy Policy.
        </h1>
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          Effective Date · January 7, 2024
        </p>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-4xl mx-auto">
        <div className="space-y-6 text-gray-400 text-base md:text-lg leading-relaxed mb-16">
          <p>
            cypherbase UG built the macadamia app as an Open Source app. This SERVICE is
            provided by cypherbase UG at no cost and is intended for use as is.
          </p>
          <p>
            This page is used to inform visitors regarding our policies with the collection,
            use, and disclosure of Personal Information if anyone decided to use our Service.
          </p>
          <p>
            If you choose to use our Service, then you agree to the collection and use of
            information in relation to this policy. The Personal Information that we collect
            is used for providing and improving the Service. We will not use or share your
            information with anyone except as described in this Privacy Policy.
          </p>
          <p>
            The terms used in this Privacy Policy have the same meanings as in our Terms and
            Conditions, which are accessible at macadamia unless otherwise defined in this
            Privacy Policy.
          </p>
        </div>

        <div className="space-y-12">
          {SECTIONS.map((section) => (
            <div key={section.title} className="border-l border-white/10 pl-6 md:pl-8">
              <h2 className="sf-expanded text-2xl md:text-3xl mb-4">{section.title}</h2>
              <div className="space-y-4 text-gray-400 text-base md:text-lg leading-relaxed">
                {section.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 space-y-1">
                    {section.list.map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                )}
                {section.afterList && <p>{section.afterList}</p>}
              </div>
            </div>
          ))}

          <div className="border-l border-white/10 pl-6 md:pl-8">
            <h2 className="sf-expanded text-2xl md:text-3xl mb-4">Contact Us</h2>
            <div className="space-y-2 text-gray-400 text-base md:text-lg leading-relaxed">
              <p>
                If you have any questions or concerns about this Privacy Policy, please
                contact us at:
              </p>
              <p className="text-white pt-4">cypherbase UG (haftungsbeschränkt)</p>
              <p>
                Kolonnenstraße 8, 10827 Berlin
                <br />
                support [at] macadamia.app
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
