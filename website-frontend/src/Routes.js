import { Route, Routes, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { matchPath } from "react-router";
import { Helmet } from "react-helmet";
import MyPdf from "./views/wp-pdfiles/myPdf"
import CardPrint from "./views/cardPrint/CardPrint";
import DownloadLogos from "./helpers/download";
import CardPrintInfo from "./views/CardPrintInfo/CardPrintInfo"

import LoadingSpinner from "./components/loadingSpinner/loadingSpinner";

const SingleNews = lazy(() => import("./views/news/singleNews"));
const Dataset = lazy(() => import("./views/dataset/dataset"));
const Gallery = lazy(() => import("./views/gallery/gallery"));
const Strategies = lazy(() => import("./views/strategies/strategies"));
const Career = lazy(() => import("./views/career"));
const Resources = lazy(() => import("./views/resources/resources"));
const Media = lazy(() => import("./views/media/media"));
const ContactUs = lazy(() => import("./views/contactus/contactus"));
const IdServices = lazy(() => import("./views/idServices/idServices"));
const AboutPage = lazy(() => import("./views/about/about"));
const UpdateCenters = lazy(() => import("./views/updateCenters/UpdateCenters"));
const Landing = lazy(() => import("./views/landing/landing"));
const FooterTerms = lazy(() => import("./views/footer pages/footerTerms"));
const FooterCopyright = lazy(() => import("./views/footer pages/footerCopyright"));
const FooterPolicies = lazy(() => import("./views/footer pages/footerPolicies"));
const Enrollment = lazy(() => import("./views/enrollment/enrollment"));
const Proof = lazy(() => import("./views/proof/proof"));
// import GrievanceForm from "./views/grievance/grievance";
//import Help from "./views/grievance/help";
const Qrcode = lazy(() => import("./views/QRCode/qrcode"));
const GetId = lazy(() => import("./views/getId/getId"));
const UserId = lazy(() => import("./views/userId/userId"))
const Principles = lazy(() => import("./views/principles/principles"));
const Contact = lazy(() => import("./views/Contact/contact"));
const Benefits = lazy(() => import("./views/benefits/benefits"));
const Faqpage = lazy(() => import("./views/faq page/singleFaq"));
const Locations = lazy(() => import("./views/locations"));
const Page404 = lazy(() => import("./views/404/404"));
const AppTerms = lazy(() => import("./views/apps/AppTerms"));
//import CountDown from "./components/countdown/countDown";
const Temp = lazy(() => import("./views/temp/Temp"));
const CardNew = lazy(() => import("./views/cardNew/cardNew"));
const Help = lazy(() => import("./views/help"));
const Partners = lazy(() => import("./views/partners/partners"));


const Worldbank = lazy(() => import("./views/worldbank/Worldbank"));
const BlogContainer = lazy(() => import("./views/blog/BlogContainer"));
const CardPrice = lazy(() => import("./views/cardPrice"));
const APIRequest = lazy(() => import("./views/apiRequest"));
const Podcast = lazy(() => import("./views/podcast/components/podcast"));
const PrintRequest = lazy(() => import("./views/printRequest"));
const Credentials = lazy(() => import("./views/credentials/credentials"));

const EthiopianMap = lazy(() => import("./components/EthiopiaMap/EthiopiaMap"));
const Mesob = lazy(() => import("./views/mesob/mesob"));
const AppPrivacy = lazy(() => import("./views/apps/AppPrivacy"));
const ApiIntegration = lazy(() => import("./views/api-documentation"));
const ResendHelp = lazy(() => import("./views/resendHelp/resendHelp"));
const Training = lazy(() => import("./views/tutorial/training"));
const PartyRegistrationForm = lazy(() => import("./views/relyingPartyRegistrationForm/partyRegistrationForm"));
const EthioPostLocations = lazy(() => import("./views/Ethiopostlocations/EthioPostLocations"));
const Authentication = lazy(() => import("./views/authentication/authentication"));


function RedirectToFaqWithQuery({ id }) {
  const faqNumber = id.substr(1); // remove the leading "+" character

  return <Navigate to={`/faq?faq=${faqNumber}`} replace />;
}
function RedirectToCardPrint() {
  window.location.replace('https://card-order.fayda.et/')

  // useEffect(() => {
  //   navigate('https://card-order.fayda.et/', { replace: true });
  // }, [navigate]);

  // return null;
}

function RedirectResidentPortal() {
  window.location.replace('https://resident.fayda.et/')

  // useEffect(() => {
  //   navigate('https://card-order.fayda.et/', { replace: true });
  // }, [navigate]);

  // return null;
}

function RedirectEthioTelePrint() {
  window.location.replace('https://teleprint.fayda.et')

  // useEffect(() => {
  //   navigate('https://card-order.fayda.et/', { replace: true });
  // }, [navigate]);

}
const RoutesComponent = () => {
  const faqRoutes = [];

  for (let i = 1; i <= 24; i++) {
    const path = `/faq${i}`;
    const route = (
      <Route
        key={i}
        path={path}
        element={
          <>
            <Helmet>
              <title>National ID | Faq</title>
            </Helmet>
            <Faqpage />
          </>
        }
      />
    );
    faqRoutes.push(route);
  }
  // credentials
  return (
    <Routes>
      {/* credentials */}

      <Route
        path="/ethiopost-locations"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">

            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Ethiopost Locations</title>
              </Helmet>
              <EthioPostLocations />
            </>
          </Suspense>
        }
      />



      <Route
        path="/updatecenters"
        element={


          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">

            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Update Centers</title>
              </Helmet>
              <UpdateCenters />
            </>
          </Suspense>
        }
      />
      <Route
        path="/learning-hub"
        element={


          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">

            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Fayda learning hub</title>
              </Helmet>
              <Training />
            </>
          </Suspense>
        }
      />
      <Route
        path="/credentials"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Credentials</title>
              </Helmet>
              <Credentials />
            </>
          </Suspense>
        }
      />
      <Route
        path="/authentication"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Authentication</title>
              </Helmet>
              <Authentication />
            </>
          </Suspense>
        }
      />
      <Route
        path="/"
        element={
          <Suspense
            fallback={
              <div className="min-h-dvh h-screen w-full flex items-center justify-center">
                <LoadingSpinner />
              </div>
            }
          >
            <>
              <Helmet>
                <title>National ID | Home</title>

                {/* Open Graph tags */}
                <meta property="og:title" content="National ID | Home" />
                <meta property="og:description" content="Welcome to the National ID homepage." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | Home" />
                <meta name="twitter:description" content="Welcome to the National ID homepage." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>

              <Landing />
            </>
          </Suspense>
        }
      />


      {/* <Route
        path="/cardNew"
        element={
          <>
            <Helmet>
              <title>National ID | Webinar</title>
            </Helmet>
            <CardNew />
          </>
        }
      /> */}
      <Route
        path="/about"
        element={


          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | About Us</title>
                <Helmet>
                  <title>National ID | About Us</title>

                  {/* Open Graph tags */}
                  <meta property="og:title" content="National ID | About Us" />
                  <meta property="og:description" content="Learn more about the National ID project and team." />
                  <meta property="og:image" content="https://id.et/logo_only.png" />
                  <meta property="og:url" content="https://id.et/about" />
                  <meta property="og:type" content="website" />

                  {/* Twitter Card tags */}
                  <meta name="twitter:card" content="summary_large_image" />
                  <meta name="twitter:title" content="National ID | About Us" />
                  <meta name="twitter:description" content="Learn more about the National ID project and team." />
                  <meta name="twitter:image" content="https://id.et/logo_only.png" />
                </Helmet>

              </Helmet>
              <AboutPage />
            </>
          </Suspense>
        }
      />
      <Route
        path="/api"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Api Integration</title>
              </Helmet>
              <ApiIntegration />
            </>
          </Suspense>
        }
      />

      <Route
        path="/worldbank"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | World Bank</title>
              </Helmet>
              <Worldbank />
            </>
          </Suspense>
        }
      />
      <Route
        path="/services"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Services</title>
              </Helmet>
              <IdServices />
            </>
          </Suspense>
        }
      />
      <Route
        path="/zones"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">

            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>Ethiopia Map</title>
              </Helmet>
              <EthiopianMap />
            </>
          </Suspense>
        }
      />
      <Route
        path="/faq"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | FAQ</title>
                {/* Open Graph tags */}
                <meta property="og:title" content="National ID | FAQ" />
                <meta property="og:description" content="Find answers to frequently asked questions about National ID." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et/faq" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | FAQ" />
                <meta name="twitter:description" content="Find answers to frequently asked questions about National ID." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>
              <ContactUs />
            </>
          </Suspense>
        }
      />

      <Route
        path="/news"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | News</title>
              </Helmet>
              <Media />
            </>
          </Suspense>
        }
      />
      <Route
        path="/relying-party"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Relying Party</title>
              </Helmet>
              <PartyRegistrationForm />  </>
          </Suspense>
        }
      />
      <Route
        path="/press"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Press</title>
              </Helmet>
              <Media />
            </>
          </Suspense>
        }
      />

      <Route
        path="/tender"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Tender</title>
              </Helmet>
              <Media />  </>
          </Suspense>
        }
      />

      <Route
        path="/webinar"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Webinar</title>
              </Helmet>
              <Media />  </>
          </Suspense>
        }
      />

      <Route
        path="/events"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Events</title>
              </Helmet>
              <Media />
            </>
          </Suspense>
        }
      />

      <Route
        path="/proof"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Proof of Identity</title>
              </Helmet>
              <Proof />
            </>
          </Suspense>
        }
      />

      <Route
        path="/resources"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Resources</title>
              </Helmet>
              <Resources title={"All"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/media"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Media Gallery</title>
              </Helmet>
              <Gallery title="Pictures" />
            </>
          </Suspense>
        }
      />
      <Route
        path="/videos"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Media Gallery</title>
              </Helmet>
              <Gallery title={"Videos"} />
            </>
          </Suspense>

        }
      />

      <Route
        path="/enrollment"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Enrollment</title>
              </Helmet>
              <Enrollment />
            </>
          </Suspense>
        }
      />

      <Route
        path="/strategies"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Strategies</title>
              </Helmet>
              <Strategies />
            </>
          </Suspense>
        }
      />

      <Route
        path="/mou"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | MoU</title>
              </Helmet>
              <Resources title={"MoU"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/decks"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Decks</title>
              </Helmet>
              <Resources title={"Decks"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/policies"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Policies and Strategies</title>
              </Helmet>
              <Resources title={"Policies and Strategies"} />
            </>
          </Suspense>

        }
      />

      <Route
        path="/documents"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Publications</title>
              </Helmet>
              <Resources title={"Publications"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/nidspecifications"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Specifications</title>
              </Helmet>
              <Resources title={"Specifications"} />
            </>
          </Suspense>
        }
      />
      <Route
        path="/procurement"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Procurement</title>
              </Helmet>
              <Resources title={"Procurement"} />
            </>
          </Suspense>
        }
      />
      <Route
        path="/law"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Law</title>
              </Helmet>
              <Resources title={"Law"} />
            </>
          </Suspense>
        }
      />
      <Route
        path="/manuals"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Manuals</title>
              </Helmet>
              <Resources title={"Manuals"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/career"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Career</title>
                <meta property="og:title" content="National ID | Career" />
                <meta property="og:description" content="Explore career opportunities with National ID." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et/career" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | Career" />
                <meta name="twitter:description" content="Explore career opportunities with National ID." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>
              <Career title={"Career"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/dataset"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Dataset</title>
              </Helmet>
              <Dataset title={"Dataset"} />
            </>
          </Suspense>
        }
      />

      <Route
        path="/updates/:type/:title"
        element={


          <Suspense fallback={
            <div className="min-h-dvh h-screen w-full flex items-center justify-center">
              <LoadingSpinner />
            </div>}>
            <SingleNews />
          </Suspense>
        }
      />

      <Route
        path="/websitepolicies"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Website Policies</title>
              </Helmet>
              <FooterPolicies />
            </>
          </Suspense>
        }
      />

      <Route
        path="/websitecopyright"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Website Copyright</title>
              </Helmet>
              <FooterCopyright />
            </>
          </Suspense>
        }
      />

      <Route
        path="/websiteterms"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Website Terms</title>
              </Helmet>
              <FooterTerms />
            </>
          </Suspense>
        }
      />

      <Route
        path="/appterms"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>Fayda App | App Terms</title>
              </Helmet>
              <AppTerms />
            </>
          </Suspense>
        }
      />
      <Route
        path="/appprivacy"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>Fayda App | App Privacy</title>
              </Helmet>
              <AppPrivacy />
            </>
          </Suspense>
        }
      />

      <Route
        path="/wp-content/uploads/2023/03/Biometrics-registration-kit-specification-March.pdf"
        element={
          <>
            <MyPdf />
          </>
        }
      />
      <Route
        path="/wp-content/uploads/2023/02/Biometric-Device-Specifications-V2.0.docx.pdf"
        element={
          <>
            <MyPdf />
          </>
        }
      />

      <Route
        path="/pilot"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Pilot</title>
              </Helmet>
              <AboutPage />
            </>
          </Suspense>
        }
      />

      <Route
        path="/partners"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Partners</title>
              </Helmet>
              <Partners />

              {/* <AboutPage /> */}  </>
          </Suspense>
        }
      />
      {/* <Route
        path="/partnerss"
        element={
          <>
            <Helmet>
              <title>National ID | Partners</title>
            </Helmet>
          </>
        }
      /> */}
      {/* <Route
        path="/cardprint"
        element={
          <>
            <Helmet>
              <title>National ID | Card Print</title>
            </Helmet>
            <CardPrint />
          </>
        }
      /> */}

      <Route
        path="/history"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | History</title>
              </Helmet>
              <AboutPage />
            </>
          </Suspense>
        }
      />

      {/* <Route
        path="/authentication"
        element={
          <>
            <Helmet>
              <title>National ID | Authentication</title>
            </Helmet>
            <AboutPage />
          </>
        }
      /> */}

      {/* <Route
        path="/strategy"
        element={
          <>
            <Helmet>
              <title>National ID | Strategy</title>
              <meta name="description" content="Helmet application" />
  </Helmet>
            <AboutPage />
          </>
        }
      /> */}

      <Route
        path="/faydanumber"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Fayda Number</title>
              </Helmet>
              <IdServices />
            </>
          </Suspense>
        }
      />
      <Route
        path="/mesob"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Mesob</title>
                <meta
                  name="description"
                  content="MESOB is a modern One-Stop Shop platform that simplifies access to essential government services by integrating multiple federal agencies into one digital and physical center for faster, more convenient, and reliable public service delivery."
                />
              </Helmet>
              <Mesob />
            </>
          </Suspense>
        }
      />


      <Route
        path="/app"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | App</title>
              </Helmet>
              <IdServices />
            </>
          </Suspense>
        }
      />

      <Route
        path="/faq"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | FAQ</title>
              </Helmet>
              <ContactUs />
            </>
          </Suspense>
        }
      />
      <Route
        path="/faq:id"
        element={<RedirectToFaqWithQuery id={matchPath} />}
      />

      <Route
        path="/en/faq16"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | FAQ</title>
              </Helmet>
              <ContactUs />
            </>
          </Suspense>
        }
      />
      <Route
        path="/faq2amharic"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | FAQ</title>
              </Helmet>
              <ContactUs />
            </>
          </Suspense>
        }
      />

      <Route
        path="/contact"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Contact</title>
              </Helmet>
              <Contact />
            </>
          </Suspense>
        }
      />
      <Route
        path="/locations"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Locations</title>
              </Helmet>
              <Locations />
            </>
          </Suspense>
        }
      />
      <Route
        path="/principles"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Principles</title>
              </Helmet>
              <Principles />
            </>
          </Suspense>
        }
      />
      <Route
        path="/help"
        element={
          <Suspense
            fallback={
              <div className="min-h-dvh h-screen w-full flex items-center justify-center">
                <LoadingSpinner />
              </div>
            }
          >
            <>
              <Helmet>
                <title>National ID | Help</title>

                {/* Open Graph tags */}
                <meta property="og:title" content="National ID | Help" />
                <meta property="og:description" content="Get assistance with your National ID issues and questions." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et/help" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | Help" />
                <meta name="twitter:description" content="Get assistance with your National ID issues and questions." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>

              <ResendHelp />
            </>
          </Suspense>
        }
      />
      <Route
        path="/call"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Help</title>
              </Helmet>
              <ResendHelp />
            </>
          </Suspense>
        }
      />
      {/* <Route
        path="/6R04mVB5sd2bJxSmhI6Cg76eJUb2mgw5Jk0T4zL8H29TYo8mXU*Yn"
        element={
          <>
            <ResendHelp/>
          </>
        }
      /> */}
      <Route path="/logos" element={<DownloadLogos />} />

      {/* <Route
        path="/grievance"
        element={
          <>
            <Helmet>
              <title>National ID | Help</title>
              <meta name="description" content="Helmet application" />
  </Helmet>
            <GrievanceForm/>
          </>
        }
      /> */}

      <Route
        path="*"
        element={
          <>
            <Helmet>
              <title>National ID | 404 Not Found</title>
            </Helmet>
            <Page404 />
          </>
        }
      />
      <Route
        path="/userId"
        element={
          <>
            <Helmet>
              <title>National ID | 404 Not Found</title>
            </Helmet>
            <UserId />
          </>
        }
      />

      <Route
        path="/benefits"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Benefits</title>
              </Helmet>
              <Benefits />
            </>
          </Suspense>
        }
      />
      <Route
        path="/getId"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Get ID</title>
              </Helmet>
              <GetId />    </>
          </Suspense>
        }
      />
      <Route
        path="/scanId"
        element={
          <>
            <Helmet>
              <title>National ID | Scan ID</title>
            </Helmet>
            <Qrcode />
          </>

        }
      />
      {/* <Route
        path="/cardprint"
        element={
          <>
            <Helmet>
              <title>National ID | Print</title>
            </Helmet>
            <PrintRequest />
          </>
        }
      /> */}

      <Route
        path="/podcast"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Podcast</title>
              </Helmet>
              <Podcast />
            </>
          </Suspense>
        }
      />

      <Route
        path="/podcast"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Podcast</title>
              </Helmet>
              <Podcast />
            </>
          </Suspense>
        }
      />
      <Route
        path="/apirequest"
        element={

          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | API Request</title>
              </Helmet>
              <APIRequest />
            </>
          </Suspense>
        }
      />
      <Route
        path="/cardprice"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Card Price</title>
              </Helmet>
              <CardPrice />
            </>
          </Suspense>
        }
      />
      <Route
        path="/temp"
        element={
          <Suspense fallback={<div className="min-h-dvh h-screen w-full flex items-center justify-center">
            <LoadingSpinner />
          </div>}>
            <>
              <Helmet>
                <title>National ID | Card Price</title>
              </Helmet>
              <Temp />
            </>
          </Suspense>
        }
      />
      <Route
        path="/updates"
        element={
          <RedirectResidentPortal />

        }
      />
      <Route
        path="/update"
        element={
          <RedirectResidentPortal />
        }
      />
      <Route
        path="/cardprint"
        element={
          <Suspense
            fallback={
              <div className="min-h-dvh h-screen w-full flex items-center justify-center">
                <LoadingSpinner />
              </div>
            }
          >
            <>
              <Helmet>
                <title>National ID | Card Print Info</title>

                {/* Open Graph tags */}
                <meta property="og:title" content="National ID | Card Print Info" />
                <meta property="og:description" content="Information about National ID card printing." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et/cardprint" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | Card Print Info" />
                <meta name="twitter:description" content="Information about National ID card printing." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>

              <CardPrintInfo />
            </>
          </Suspense>
        }
      />


      <Route
        path="/card"
        element={
          <Suspense
            fallback={
              <div className="min-h-dvh h-screen w-full flex items-center justify-center">
                <LoadingSpinner />
              </div>
            }
          >
            <>
              <Helmet>
                <title>National ID | Card Print Info</title>

                {/* Open Graph tags */}
                <meta property="og:title" content="National ID | Card Print Info" />
                <meta property="og:description" content="Information about National ID card printing." />
                <meta property="og:image" content="https://id.et/logo_only.png" />
                <meta property="og:url" content="https://id.et/cardprint" />
                <meta property="og:type" content="website" />

                {/* Twitter Card tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="National ID | Card Print Info" />
                <meta name="twitter:description" content="Information about National ID card printing." />
                <meta name="twitter:image" content="https://id.et/logo_only.png" />
              </Helmet>

              <CardPrintInfo />
            </>
          </Suspense>
        }
      />

      <Route
        path="/ethiotele"
        element={
          <RedirectEthioTelePrint />
        }
      />
      <Route
        path="/tele"
        element={
          <RedirectEthioTelePrint />
        }
      />
      <Route
        path="/print"
        element={
          <CardPrintInfo />
        }
      />
      {/* <Route
        path="/partners"
        element={
          <>
            <Helmet>
              <title>National ID | Partners</title>
            </Helmet>
           <Partners/>
          </>
        }
      /> */}
      {/* <Route
        path="/blog"
        element={
          <>
            <Helmet>
              <title>National ID | Blog</title>
            </Helmet>
            <BlogContainer/>
          </>
        }
      /> */}


      {/* <Route
        path="/users/:userId"
        element={
          <>
            <Helmet>
              <title>National ID | verify</title>
              <meta name="description" content="Helmet application" />
  </Helmet>
            <Verify />
          </>
        }
      /> */}

      {faqRoutes}

      {/* <Route
        path="/faq"
        element={
          <>
            <Helmet>
              <title>National ID | Faq</title>
              <meta name="description" content="Helmet application" />
  </Helmet>
            <Faqpage />
          </>
        }
      /> */}
    </Routes>
  );
};

export default RoutesComponent;
