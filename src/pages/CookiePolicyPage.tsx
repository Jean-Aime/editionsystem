const CookiePolicyPage = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cormorant text-5xl md:text-6xl tracking-wide uppercase text-center mb-4">
            Cookie Policy
          </h1>
          <p className="font-montserrat text-sm text-stone-300 text-center max-w-2xl mx-auto">
            Last updated: March 30, 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-stone-200 p-8 md:p-12 rounded shadow-sm space-y-8">
          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              What Are Cookies?
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              Cookies are small text files that are placed on your device when you visit our website. They help 
              us provide you with a better experience by remembering your preferences, analyzing how you use our 
              site, and personalizing content.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Types of Cookies We Use
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Essential Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These cookies are necessary for the website to function properly. They enable core functionality 
                  such as security, network management, and accessibility. You cannot opt-out of these cookies.
                </p>
                <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 mt-2 space-y-1 ml-4">
                  <li>Session management</li>
                  <li>Authentication and security</li>
                  <li>Load balancing</li>
                </ul>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Performance Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These cookies collect information about how visitors use our website, such as which pages are 
                  visited most often. This data helps us improve the website's performance and user experience.
                </p>
                <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 mt-2 space-y-1 ml-4">
                  <li>Page load times</li>
                  <li>Error tracking</li>
                  <li>Traffic analysis</li>
                </ul>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Functional Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These cookies allow the website to remember choices you make (such as your language preference) 
                  and provide enhanced, personalized features.
                </p>
                <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 mt-2 space-y-1 ml-4">
                  <li>Language preferences</li>
                  <li>Region selection</li>
                  <li>Customized content</li>
                </ul>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Targeting/Advertising Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These cookies are used to deliver advertisements relevant to you and your interests. They also 
                  limit the number of times you see an advertisement and help measure the effectiveness of 
                  advertising campaigns.
                </p>
                <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 mt-2 space-y-1 ml-4">
                  <li>Personalized advertising</li>
                  <li>Retargeting campaigns</li>
                  <li>Ad performance tracking</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Third-Party Cookies
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed mb-3">
              We may use third-party services that set cookies on your device. These include:
            </p>
            <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 space-y-1 ml-4">
              <li>Google Analytics - for website analytics</li>
              <li>Social media platforms - for social sharing features</li>
              <li>Payment processors - for secure transactions</li>
              <li>Advertising networks - for targeted advertising</li>
            </ul>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed mt-3">
              These third parties have their own privacy policies and cookie policies.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Managing Cookies
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Browser Settings
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  Most web browsers allow you to control cookies through their settings. You can set your browser 
                  to refuse cookies or delete certain cookies. Please note that disabling cookies may affect the 
                  functionality of our website.
                </p>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Cookie Preferences
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  You can manage your cookie preferences at any time through our cookie consent banner or by 
                  adjusting your browser settings. Essential cookies cannot be disabled as they are necessary 
                  for the website to function.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Cookie Duration
            </h2>
            <div className="space-y-3">
              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Session Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These are temporary cookies that expire when you close your browser.
                </p>
              </div>

              <div>
                <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-2">
                  Persistent Cookies
                </h3>
                <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                  These cookies remain on your device for a set period or until you delete them. They help us 
                  recognize you as a returning visitor.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Updates to This Policy
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in technology, legislation, 
              or our business operations. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4">
              Contact Us
            </h2>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              If you have questions about our use of cookies, please contact us at:
            </p>
            <div className="mt-4 font-montserrat text-sm text-stone-600">
              <p>Email: privacy@mpho-editions.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Luxury Avenue, New York, NY 10001</p>
            </div>
          </section>

          <section className="bg-stone-100 p-6 rounded">
            <h3 className="font-montserrat text-sm font-semibold text-stone-900 mb-3">
              Useful Resources
            </h3>
            <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
              For more information about cookies and how to manage them, visit:
            </p>
            <ul className="list-disc list-inside font-montserrat text-sm text-stone-600 mt-2 space-y-1 ml-4">
              <li>www.allaboutcookies.org</li>
              <li>www.youronlinechoices.eu</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;
