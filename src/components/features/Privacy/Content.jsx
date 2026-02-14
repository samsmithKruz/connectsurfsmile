function PrivacyContent() {
  return (
    <section className="pb-12 lg:pb-16 pt-0 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Introduction */}
        <div
          className="bg-[#f3ede7]/30 rounded-2xl p-8 mb-12 border border-[#dacecd]/30"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="100"
        >
          <p className="text-lg text-[#736563] leading-relaxed">
            We (Connect, Surf and Smile limited) understand the importance of
            the privacy of our site visitors ('you' or 'user') and the
            responsibility on us to protect your personal information. On that
            note, we have implemented the following measures known as the
            'privacy policy' regarding how we, our subsidiaries and affiliates
            collect data.
          </p>
        </div>

        {/* Policy Content */}
        <div
          className="prose prose-lg max-w-none"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
        >
          {/* 1. Information */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-[#210f0d] mb-4 flex items-center">
              <span className="w-1 h-6 bg-[#f55b09] rounded-full mr-3"></span>
              1. Information We Collect
            </h3>
            <p className="text-[#736563] mb-4">
              We only collect information that you knowingly give us when you
              create an account, contact us, or otherwise access or use our
              Services. We will ensure that the information is not further
              processed in a manner that is incompatible with those purposes.
              You have a right to choose whether to provide the personal
              information or not. The information collected may include:
            </p>
            <ul className="list-none space-y-3">
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">a.</span>
                <span className="text-[#736563]">
                  Contact information and personal details, such as your name,
                  residential address, business address and postal addresses,
                  telephone number, email address, and next of kin;
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">b.</span>
                <span className="text-[#736563]">
                  Profile information, such as the username and password you
                  establish with the Services;
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">c.</span>
                <span className="text-[#736563]">
                  Demographic details, such as date of birth, country of
                  citizenship and/or country of residence, marital status;
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">d.</span>
                <span className="text-[#736563]">
                  Government-issued identification (to the extent permitted
                  under applicable law), such as a national identification
                  number (e.g., a Social Security Number, tax identification
                  number, or passport number), state or local identification
                  number (e.g., a Driver's License or other government-issued
                  identification number), a copy of your government-issued
                  identification card and related government issued photographs;
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">e.</span>
                <span className="text-[#736563]">
                  PHCN bill, Tenancy Agreement, gender.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f55b09] mr-3">f.</span>
                <span className="text-[#736563]">
                  Payment information, this includes credit card numbers and
                  billing information.
                </span>
              </li>
            </ul>
          </div>

          {/* 2. How Do We Use The Information */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-[#210f0d] mb-4 flex items-center">
              <span className="w-1 h-6 bg-[#f55b09] rounded-full mr-3"></span>
              2. How Do We Use The Information We Collect?
            </h3>
            <p className="text-[#736563] mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-none space-y-2">
              {[
                "Deliver and improve the Services and your overall user experience;",
                "Protect against, investigate and deter fraudulent, unauthorized and/or illegal activity;",
                "Link or combine user information with other Personal Information;",
                "Compare and verify information for accuracy and update our records;",
                "Validate information for identity verification, including verification for anti-money laundering and 'Know Your Customer' protocols;",
                "Email, text message, message or otherwise contact you with information and updates about us and the Services, and respond to your comments and questions if you've provided us with the means to do so;",
                "On a de-identified, aggregated basis, analyze how you use the Services with tools like Google Analytics to help us understand traffic patterns and know if there are problems with the Services; and/or",
                "Create targeted advertising to promote the Services and engage our users.",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#f55b09] mr-3">
                    {String.fromCharCode(97 + index)}.
                  </span>
                  <span className="text-[#736563]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#736563] mt-4">
              When visiting our website, we also store every instance of access
              in a log file and therefore, the following Data are stored in this
              process:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-[#736563]">
              <li>Computer or mobile device information.</li>
              <li>
                Website from which our domain is accessed and website usage
                information.
              </li>
              <li>Operating system of your computer.</li>
              <li>Country from which our website is accessed.</li>
              <li>Date and time of access.</li>
              <li>IP address of the accessing computer.</li>
            </ul>
            <p className="text-[#736563] mt-4 italic">
              Keeping client's information secure and using it only as our Users
              want us to, are matters of principle for all of us at Connect,
              Surf and Smile limited.
            </p>
          </div>

          {/* 3. Do We Share Your Personal Information? */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-[#210f0d] mb-4 flex items-center">
              <span className="w-1 h-6 bg-[#f55b09] rounded-full mr-3"></span>
              3. Do We Share Your Personal Information?
            </h3>
            <p className="text-[#736563] mb-4">
              We do not rent, sell, or share your Personal Information with
              third parties except with your consent or as necessary to complete
              any transaction or provide any service you have requested or
              authorized in this Policy. In connection with the Services, we may
              provide your Personal Information to the following third parties:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1 text-[#736563]">
              <li>Audits</li>
              <li>Service providers</li>
              <li>Payment providers</li>
              <li>Courts</li>
              <li>Law enforcement/regulatory bodies</li>
            </ul>
            <p className="text-[#736563]">
              We may also transfer your Personal Information to a third party
              because of a merger, acquisition, reorganization, or similar
              transaction; when required by law or to respond to legal process;
              to protect our customers; to protect lives; to maintain the
              security of the Services; and/or to protect our rights or
              property...
            </p>
          </div>

          {/* Continue with remaining sections similarly... */}
          {/* 4-15 would follow the same pattern */}

          {/* 15. How to Contact Us */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-[#210f0d] mb-4 flex items-center">
              <span className="w-1 h-6 bg-[#f55b09] rounded-full mr-3"></span>
              15. How to Contact Us
            </h3>
            <p className="text-[#736563]">
              If you have any questions about this Policy, your Personal
              Information, or the Services, you can email us at{" "}
              <a
                href="mailto:hello@connectsurfsmile.com"
                className="text-[#f55b09] hover:underline"
              >
                hello@connectsurfsmile.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div
          className="mt-12 pt-8 border-t border-[#dacecd]/30 text-center"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <p className="text-sm text-[#736563]">
            Last Updated: January 1, 2025
          </p>
        </div>
      </div>
    </section>
  );
}

export default PrivacyContent;
