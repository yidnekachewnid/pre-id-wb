import OIDC_flow from "../../../assets/OIDC_FLOW2.png";
import { Link } from "react-router-dom";
const Body = () => {
    return (
        <>
            <div className='w-full justify-center px-5 md:px-10 lg:px-48 py-10 pb-20 space-y-5'>
                <div className='flex flex-col gap-y-3'>
                    <p className='text-4xl md:text-5xl font-semibold text-MetallicBlue'>
                        Welcome to Fayda Digital ID SSO API
                    </p>
                    <p>
                        Our API makes it simple for developers to connect with
                        our platform and seamlessly integrate our services into
                        their applications. Designed for reliability and
                        scalability, it supports both small applications and
                        large-scale projects, ensuring robust performance at any
                        level. With strong security protocols, Your data remains
                        secure throughout every stage.
                    </p>
                    <p>
                        We also provide modern authentication and identity
                        management solutions, including OAuth 2.0 and OpenID
                        Connect (OIDC). These industry-standard protocols ensure
                        secure access to resources and make it easier for users
                        to authenticate safely. Whether you're starting with
                        basic integration or implementing advanced identity
                        solutions like Fayda eSignet, We’re here to support you
                        every step of the way..
                    </p>
                </div>
                <div>
                    <p className='font-bold pl-3.5 text-2xl'>
                        Steps to integrate with Fayda
                    </p>
                    <ol className='ps-6 space-y-1 list-decimal marker:font-bold'>
                        <li>
                            <p>
                                Are you an NBE-licensed financial institution?
                            </p>
                            <p>
                                If yes, Go to ETswitch customer relationship
                                manager
                                <a
                                    href='tel://+251910095148'
                                    className='text-[blue]'
                                >
                                    {" "}
                                    Betelhem Hailu.
                                </a>
                            </p>
                            <p></p>
                        </li>
                        <li className='flex flex-col gap-y-2'>
                            <p>
                                If No, fill out this form & upload the necessary
                                documents then proceed to step 2
                            </p>
                            <div className='flex flex-wrap items-center gap-3'>
                                <Link
                                    to='https://docs.google.com/forms/d/1uFFQQ9Ls6sd02bzhMFqxkSVTvBXhWE_90gCdC-ZSWD0/preview'
                                    className='bg-MetallicBlue text-white px-5 py-1.5 rounded-md'
                                >
                                    Fill out the form if you're non-gov't entity
                                </Link>
                                <Link
                                    to='https://docs.google.com/forms/d/1Curm-ZWdjjNsX2e7KlgkBiOd1lURUzcYW4uJVcYWWQ8/preview'
                                    className='bg-MetallicBlue text-white px-5 py-1.5 rounded-md'
                                >
                                    Fill out the form if you're a gov't entity
                                </Link>
                                <Link
                                    to='https://docs.google.com/forms/d/e/1FAIpQLSdP-xhUHP5kuYHVvko0boPXkmgPnEvEpldR7KwSsfrua-q-9g/viewform'
                                    className='bg-MetallicBlue text-white px-5 py-1.5 rounded-md'
                                >
                                    Foreign Entities Relying Party Form
                                </Link>
                            </div>
                        </li>
                        <li>
                            <p>
                                With in 2 working days you will get a response
                                from Fayda team on next actions.{" "}
                            </p>
                        </li>
                        <li>
                            <p>
                                {" "}
                                Below are the necessary doc's to get you
                                technically ready.
                            </p>
                        </li>
                    </ol>
                </div>
                <div className='flex flex-col gap-y-3'>
                    <p className='text-3xl font-semibold text-MetallicBlue'>
                        Getting Started
                    </p>
                    <p className=''>
                        To begin integrating our Api, start by reviewing our
                        documentation. It covers all the essential steps,
                        including authentication, available endpoints, and usage
                        examples.
                    </p>
                    <a
                        href='https://nidp.atlassian.net/wiki/spaces/~712020e898f1e6ab3543aabe17e0865c3305f5/pages/845905921/Fayda+eSignet+Relying+Party+Integration+Documentation'
                        target='_blank'
                        className='w-fit'
                    >
                        <p className='text-white bg-MetallicBlue w-fit px-5 py-2 rounded-md  hover:scale-105 ease-in-out duration-300'>
                            Read API Documentation (Online)
                        </p>
                    </a>
                </div>
                <div className='flex flex-col gap-y-3'>
                    <p className='text-3xl font-semibold  text-MetallicBlue'>
                        Authentication and Identity Management
                    </p>
                    <p>
                        Our Api uses modern, secure methods for authentication
                        and identity management to ensure your application's
                        safety and reliability.
                    </p>
                    <ul className='list-disc ps-6 space-y-1'>
                        <li>
                            <span className='font-semibold'>OAuth 2.0: </span>
                            OAuth 2.0 is an industry-standard protocol designed
                            for secure, delegated access to web resources. It
                            allows applications to access user data on another
                            system without requiring the user to share their
                            password directly. Instead, OAuth 2.0 issues tokens
                            after users authenticate, which the application can
                            then use to make requests on behalf of the user. To
                            use OAuth 2.0, developers must register their
                            applications to receive client credentials, then
                            implement the token exchange process. This includes
                            obtaining an authorization code, exchanging it for
                            an access token, and then using that token to access
                            protected resources. By using OAuth 2.0,
                            applications can securely interact with a user’s
                            account while minimizing the risk of exposing
                            sensitive credentials.
                        </li>
                        <li>
                            <span className='font-semibold'>
                                OpenID Protocol:{" "}
                            </span>
                            OpenID is a decentralized authentication protocol
                            that allows users to use a single set of credentials
                            across multiple sites. Through OpenID, users can log
                            in to various services without needing a separate
                            username and password for each one. Instead, they
                            authenticate through a trusted OpenID provider,
                            which then verifies their identity to the requesting
                            application. To implement OpenID, developers need to
                            redirect users to the OpenID provider for
                            authentication, then handle the provider’s response
                            to confirm the user’s identity. This process
                            simplifies account management for users and enhances
                            security for applications by outsourcing
                            authentication to a secure, specialized provider.
                        </li>
                        <li>
                            <span className='font-semibold'>
                                OIDC with Fayda eSignet:{" "}
                            </span>
                            OpenID Connect (OIDC) is an identity layer built on
                            top of the OAuth 2.0 protocol, providing a way to
                            verify user identity in addition to handling access
                            authorization. When integrated with Fayda eSignet,
                            OIDC enables secure, streamlined user authentication
                            and access management tailored specifically for
                            Ethiopian users. Fayda eSignet serves as the OpenID
                            provider, managing user identity verification and
                            authorization in compliance with local standards. By
                            using OIDC with Fayda eSignet, applications can
                            authenticate users with a high degree of trust,
                            ensuring data security while facilitating easy,
                            centralized access to services across platforms in
                            the Ethiopian digital ecosystem.
                        </li>
                    </ul>
                    <div className='max-w-[900px] px-5 mt-5'>
                        <img
                            src={OIDC_flow}
                            alt='OIDC_flow'
                            className='object-cover'
                        />
                    </div>
                </div>
                <div className='flex flex-col gap-y-3'>
                    <p className='text-3xl font-semibold text-MetallicBlue'>
                        Resources for Developers
                    </p>
                    <ul className='list-disc ps-6 space-y-1'>
                        <li>
                            <span className='font-semibold'>
                                Quick Start Guide:
                            </span>{" "}
                            A step-by-step walkthrough to get your Api
                            integration up and running quickly.
                        </li>
                        <li>
                            <span className='font-semibold'>
                                Api Reference:{" "}
                            </span>
                            Detailed information on each endpoint, parameters,
                            and expected responses.
                        </li>
                        <li>
                            <span className='font-semibold'>Code Samples:</span>{" "}
                            Explore examples to see how each endpoint functions
                            in real scenarios.
                        </li>
                    </ul>
                </div>

                <div className='flex flex-col gap-y-3'>
                    <p className='text-xl font-semibold text-MetallicBlue'>
                        Have Questions?{" "}
                    </p>

                    <p>
                        Our support team is here to help? If you have any
                        technical questions or need assistance, please reach out
                        to our team members{" "}
                        <a
                            href='mailto:API_support@id.et'
                            className='text-[blue]'
                        >
                            support@id.et.{" "}
                        </a>
                        If you have legal questions or need assistance, please
                        reach out to our team members at{" "}
                        <a
                            href='mailto:legal@id.gov.et'
                            className='text-[blue]'
                        >
                            legal@id.gov.et.{" "}
                        </a>
                    </p>
                    <p className='text-xl font-semibold text-MetallicBlue'>
                        Reference{" "}
                    </p>
                    <p>
                        Implementations for VeriFayda 2.0 via eSignet can be
                        found in our GitHub page:
                        <li>
                            <a
                                href='https://github.com/National-ID-Program-Ethiopia/oidc-react-app'
                                className='text-[blue]'
                            >
                                https://github.com/National-ID-Program-Ethiopia/oidc-test-app
                            </a>
                        </li>
                        <li>
                            <a
                                href='https://github.com/National-ID-Program-Ethiopia/oidc-project'
                                className='text-[blue]'
                            >
                                https://github.com/National-ID-Program-Ethiopia/oidc-project
                            </a>
                        </li>
                    </p>
                </div>
            </div>
        </>
    );
};
export default Body;
