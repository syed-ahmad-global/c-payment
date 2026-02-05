import React from "react";
import {Route, Routes, useLocation} from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import IndexPage from "./pages/IndexPage";
import IndexPage2 from "./pages/IndexPage2";
import PageNotFound from "./pages/PageNotFound";
import IndexPage3 from "./pages/IndexPage3.jsx";
import InvoicePage from "./pages/InvoicePage.jsx";
import Footer from "./components/footer/Footer.jsx";
import BackToTop from "./components/backToTop/BackToTop.jsx";
import PluginPage from "./pages/PluginPage.jsx";
import SupportedCoinsPage from "./pages/SupportedCoinsPage.jsx";
import PlatformStatusPage from "./pages/PlatformStatusPage.jsx";
import MaintenanceStatusPage from "./pages/MaintenanceStatusPage.jsx";
import ConversionRateStatusPage from "./pages/ConversionRateStatusPage.jsx";
import CryptoServerStatusPage from "./pages/CryptoServerStatusPage.jsx";
import ApiServiceStatusPage from "./pages/ApiServiceStatusPage.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";
import SignIn from "./pages/SignInPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import Terms from "./pages/TermAndConditionsPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import NewPasswordPage from "./pages/NewPasswordPage.jsx";
import TopBar from "./adminPanel/components/topBar/TopBar.jsx";
import SideBar from "./adminPanel/components/sideBar/SideBar.jsx";

/*========
ADMIN PAGES
==========*/
import IndexAdminPage from "./adminPanel/pages/IndexAdminPage.jsx";
import IndexAdminPage2 from "./adminPanel/pages/IndexAdminPage2.jsx";
import Overview from "./adminPanel/pages/OverviewPage.jsx";
import Refund from "./adminPanel/pages/RefundDetailsPage.jsx";
import Payment from "./adminPanel/pages/PaymentPage.jsx";
import WalletIntegration from "./adminPanel/pages/WalletIntegrationPage.jsx";
import Withdrawal from "./adminPanel/pages/WithdrawalPage.jsx";
import Reports from "./adminPanel/pages/ReportsPage.jsx";
import InformationSetting from "./adminPanel/pages/InformationSettingPage.jsx";
import PasswordSetting from "./adminPanel/pages/PasswordSettingPage.jsx";
import TwoFactorSetting from "./adminPanel/pages/TwoFactorSettingPage.jsx";
import PaymentSetting from "./adminPanel/pages/PaymentSettingPage.jsx";
import SecuritySetting from "./adminPanel/pages/SecuritySettingPage.jsx";
import NotificationSetting from "./adminPanel/pages/NotificationSettingPage.jsx";
import ApiPluginSetting from "./adminPanel/pages/ApiPluginSettingPage.jsx";
import FAQ from "./adminPanel/pages/FAQ.jsx";
import Feedback from "./adminPanel/pages/FeedbackPage.jsx";
import SubmitTicket from "./adminPanel/pages/SubmitTicket.jsx";
import Contact from "./adminPanel/pages/ContactPage.jsx";
/*-----*/

// component to set documents title
import PageWithTitle from "./components/pageWithTite/PageWithTitle.jsx";

// hooks
import useBootstrapForAdminPages from "./hooks/useBootstrapForAdminPages.js";


const App = () => {
    const location = useLocation();

    // List of admin paths
    const adminPaths = ["/index-admin", "/index-admin-2", "/overview", "/refund", "/payment", "/wallet-integration", "/withdrawal", "/reports", "/information-setting", "/password-setting", "/2fa-setting", "/payment-setting", "/security-setting", "/notification-setting", "/api-plugin-setting", "/faq", "/feedback", "/feedback", "/submit-ticket", "/contact"];

    // Check if the current path is an admin path
    const isAdminPages = adminPaths.includes(location.pathname);

    // Custom Hooks
    useBootstrapForAdminPages(isAdminPages);

    return (
        <>
            {isAdminPages && <TopBar/>}
            {isAdminPages && <SideBar/>}
            {!isAdminPages && <Navbar/>}
            <Routes>
                <Route path="/" element={<PageWithTitle title="Home | My App" component={IndexPage}/>}/>
                <Route path="/index-2" element={<PageWithTitle title="Index 2 | My App" component={IndexPage2}/>}/>
                <Route path="/index-3" element={<PageWithTitle title="Index 3 | My App" component={IndexPage3}/>}/>
                <Route path="/invoice" element={<PageWithTitle title="Invoice | My App" component={InvoicePage}/>}/>
                <Route path="/plugin" element={<PageWithTitle title="Plugin | My App" component={PluginPage}/>}/>
                <Route path="/supported-coins"
                       element={<PageWithTitle title="Supported Coins | My App" component={SupportedCoinsPage}/>}/>
                <Route path="/platform-status"
                       element={<PageWithTitle title="Platform Status | My App" component={PlatformStatusPage}/>}/>
                <Route path="/maintenance-status" element={<PageWithTitle title="Maintenance Status | My App"
                                                                          component={MaintenanceStatusPage}/>}/>
                <Route path="/conversion-rate-status" element={<PageWithTitle title="Conversion Rate Status | My App"
                                                                              component={ConversionRateStatusPage}/>}/>
                <Route path="/crypto-server-status" element={<PageWithTitle title="Crypto Server Status | My App"
                                                                            component={CryptoServerStatusPage}/>}/>
                <Route path="/api-service-status"
                       element={<PageWithTitle title="API Service Status | My App" component={ApiServiceStatusPage}/>}/>
                <Route path="/about-us" element={<PageWithTitle title="About Us | My App" component={AboutUsPage}/>}/>
                <Route path="/contact-us"
                       element={<PageWithTitle title="Contact Us | My App" component={ContactUsPage}/>}/>
                <Route path="/sign-in" element={<PageWithTitle title="Sign In | My App" component={SignIn}/>}/>
                <Route path="/sign-up" element={<PageWithTitle title="Sign Up | My App" component={SignUpPage}/>}/>
                <Route path="/terms" element={<PageWithTitle title="Terms | My App" component={Terms}/>}/>
                <Route path="forgot-password"
                       element={<PageWithTitle title="Forgot Password" component={ForgotPasswordPage}/>}/>
                <Route path="new-password" element={<PageWithTitle title="New Password" component={NewPasswordPage}/>}/>

                {/*Admin Pages*/}
                <Route path="/index-admin" element={<PageWithTitle title="Dashboard | Cryptocurrency Payments"
                                                                   component={IndexAdminPage}/>}/>
                <Route path="/index-admin-2" element={<PageWithTitle title="Dashboard | Cryptocurrency Payments"
                                                                     component={IndexAdminPage2}/>}/>
                <Route path="/overview" element={<PageWithTitle title="Overview | Dashboard"
                                                                component={Overview}/>}/>
                <Route path="/refund" element={<PageWithTitle title="Refund | Dashboard"
                                                              component={Refund}/>}/>
                <Route path="/reports" element={<PageWithTitle title="Reports | Dashboard"
                                                               component={Reports}/>}/>
                <Route path="/information-setting" element={<PageWithTitle title="Information | Dashboard"
                                                                           component={InformationSetting}/>}/>
                <Route path="/password-setting" element={<PageWithTitle title="Password | Dashboard"
                                                                        component={PasswordSetting}/>}/>
                <Route path="/2fa-setting" element={<PageWithTitle title="2FA | Dashboard"
                                                                   component={TwoFactorSetting}/>}/>
                <Route path="/payment" element={<PageWithTitle title="Payment | Dashboard"
                                                               component={Payment}/>}/>
                <Route path="/wallet-integration" element={<PageWithTitle title="Wallet | Dashboard"
                                                                          component={WalletIntegration}/>}/>
                <Route path="/withdrawal" element={<PageWithTitle title="Withdrawal | Dashboard"
                                                                  component={Withdrawal}/>}/>
                <Route path="/payment-setting" element={<PageWithTitle title="Payment | Dashboard"
                                                                       component={PaymentSetting}/>}/>
                <Route path="/security-setting" element={<PageWithTitle title="Security | Dashboard"
                                                                        component={SecuritySetting}/>}/>
                <Route path="/notification-setting" element={<PageWithTitle title="Notification | Dashboard"
                                                                            component={NotificationSetting}/>}/>
                <Route path="/api-plugin-setting" element={<PageWithTitle title="Api Plugin | Dashboard"
                                                                          component={ApiPluginSetting}/>}/>
                <Route path="/faq" element={<PageWithTitle title="FAQ | Dashboard"
                                                           component={FAQ}/>}/>
                <Route path="/feedback" element={<PageWithTitle title="Feedback | Dashboard"
                                                                component={Feedback}/>}/>
                <Route path="/submit-ticket" element={<PageWithTitle title="Ticket | Dashboard"
                                                                     component={SubmitTicket}/>}/>
                <Route path="/contact" element={<PageWithTitle title="Contact | Dashboard"
                                                               component={Contact}/>}/>
                {/*-----*/}

                <Route path="*" element={<PageWithTitle title="404 Not Found | My App" component={PageNotFound}/>}/>
            </Routes>
            {!isAdminPages && <Footer/>}
            {!isAdminPages && <BackToTop/>}
        </>
    );
};


export default App;
