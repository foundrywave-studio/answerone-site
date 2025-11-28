import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Terms of Service
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2 className="text-3xl font-bold mb-6 text-brand-red">Terms of Service</h2>

            <h3 className="text-2xl font-bold mt-8 mb-4">1. Terms</h3>
            <p>
              By accessing the website, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">2. Use License</h3>
            <p>
              a. Permission is granted to temporarily download one copy of the materials (information or software) on website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-8 mb-6">
              <li>modify or copy the materials;</li>
              <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>attempt to decompile or reverse engineer any software contained on the website;</li>
              <li>remove any copyright or other proprietary notations from the materials; or</li>
              <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
            <p>
              b. This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession whether in electronic or printed format.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">3. Disclaimer</h3>
            <p>
              a. The materials on the website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
            <p>
              b. Further, we do not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">4. Limitations</h3>
            <p>
              In no event shall we or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the website, even if we or an authorized representative has been notified orally or in writing of the possibility of such damage. Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">5. Accuracy of materials</h3>
            <p>
              The materials appearing on the website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its website are accurate, complete or current. We may make changes to the materials contained on its website at any time without notice. However, we do not make any commitment to update the materials.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">6. Links</h3>
            <p>
              We have not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any such linked website is at the user's own risk.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">7. Modifications</h3>
            <p>
              We may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">8. Refund policy</h3>
            <p>
              You may ask for a refund at any time for an order that is incomplete. An incomplete order is one that has never been unblocked. Once unblocked, by us or any other entity, it will be considered a complete job and no longer eligible for a refund.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">9. Governing Law</h3>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of Texas and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 text-brand-red">Cookie Policy</h2>
            <p>
              This cookie policy ("Policy") describes what cookies are and how Website Operator ("Website Operator", "we", "us" or "our") uses them on the our website and any of its products or services (collectively, "Website" or "Services").
            </p>
            <p>
              You should read this Policy so you can understand what type of cookies we use, the information we collect using cookies and how that information is used. It also describes the choices available to you regarding accepting or declining the use of cookies. For further information on how we use, store and keep your personal data secure, see our Privacy Policy.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">What are cookies?</h3>
            <p>
              Cookies are small pieces of data stored in text files that are saved on your computer or other devices when websites are loaded in a browser. They are widely used to remember you and your preferences, either for a single visit (through a "session cookie") or for multiple repeat visits (using a "persistent cookie").
            </p>
            <p>
              Session cookies are temporary cookies that are used during the course of your visit to the Website, and they expire when you close the web browser.
            </p>
            <p>
              Persistent cookies are used to remember your preferences within our Website and remain on your desktop or mobile device even after you close your browser or restart your computer. They ensure a consistent and efficient experience for you while visiting our Website or using our Services.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">What type of cookies do we use?</h3>

            <h4 className="text-xl font-bold mt-6 mb-3">Necessary cookies</h4>
            <p>
              Necessary cookies allow us to offer you the best possible experience when accessing and navigating through our Website and using its features. For example, these cookies let us recognize that you have created an account and have logged into that account to access the content.
            </p>

            <h4 className="text-xl font-bold mt-6 mb-3">Functionality cookies</h4>
            <p>
              Functionality cookies let us operate the Website and our Services in accordance with the choices you make. For example, we will recognize your username and remember how you customized the Website and Services during future visits.
            </p>

            <h4 className="text-xl font-bold mt-6 mb-3">Analytical cookies</h4>
            <p>
              These cookies enable us and third-party services to collect aggregated data for statistical purposes on how our visitors use the Website. These cookies do not contain personal information such as names and email addresses and are used to help us improve your user experience of the Website.
            </p>

            <h4 className="text-xl font-bold mt-6 mb-3">Social media cookies</h4>
            <p>
              Third-party cookies from social media sites (such as Facebook, Twitter, etc) let us track social network users when they visit our Website, use our Services or share content, by using a tagging mechanism provided by those social networks.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Contacting us</h3>
            <p>
              If you would like to contact us to understand more about this Policy or wish to contact us concerning any matter relating to our use of cookies, you may contact us.
            </p>

            <p className="text-sm text-gray-600 mt-8">
              This document was last updated on April 15, 2022
            </p>
          </div>
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
