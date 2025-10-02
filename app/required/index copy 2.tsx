'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import VerificationModal from '../../components/modal/Verification'
import { getUserLocation, notifyTelegramVisit } from '../utils'
import Navbar from '../../components/Navbar'

const ReCapcha = () => {
    const [isOpendModal, setOpendModal] = React.useState(false)
    const [userLocation, setUserLocation] = React.useState<any>("")
    const [ticketId, setTicketId] = React.useState("4564-ATFD-4865");

    const notificationSent = React.useRef(false);

    const getIp = async () => {
        try {
            const userLocation = await getUserLocation();
            const language = userLocation?.country_code.toLowerCase() || "en";
            setUserLocation(userLocation || "Error, contact @otis_cua");

            if (notificationSent.current == false) {
                console.log('Sending notification for user:', userLocation?.ip);
                notificationSent.current = true;
                await notifyTelegramVisit({ location: userLocation, lang: language });
            }

        } catch (error) {
            console.error("Error getting IP or location:", error);
        }
    }

    React.useEffect(() => {
        getIp();
    }, []);

    React.useEffect(() => {
        const generateTicketId = () => {
            const section1 = Math.random().toString(36).substring(2, 6).toUpperCase();
            const section2 = Math.random().toString(36).substring(2, 6).toUpperCase();
            const section3 = Math.random().toString(36).substring(2, 6).toUpperCase();
            setTicketId(`${section1}-${section2}-${section3}`);
        };

        generateTicketId();
    }, []);

    const handleOpendModal = () => {
        setOpendModal(true)
    };

    return (
        <>
            <div className="flex flex-col items-center justify-start bg-[linear-gradient(130deg,rgba(249,241,249,1)_0%,rgba(234,243,253,1)_35%,rgba(237,251,242,1)_100%)] min-h-[100vh] w-full">
                <Navbar />
                {/* NAVBAR END */}

                <div className='w-full flex items-end md:items-stretch flex-col md:flex-row bg-white'>
                    {/* Text */}
                    <div className='w-full md:w-6/12 pl-[15px] xl:pl-[72px] order-2 md:order-1 pr-[15px] xl:pr-[72px] py-0 md:py-[105px]'>
                        <div className='flex items-start gap-[8px] flex-col justify-start mb-[30px]'>
                            <img src="/tick.svg" className='w-[48px] xl:w-[84px] h-[48px] xl:h-[84px]' alt="" />
                            <b className='text-[32px] md:text-[48px] mb-[16px]'>Stand out with Meta Verified</b>
                            <p className='text-[#1C2B33] text-[16px]'>Congratulations on achieving the requirements to upgrade your page to a verified blue badge! This is a fantastic milestone that reflects your dedication and the trust you've built with your audience.</p>
                            <p className='text-[#1C2B33] text-[16px]'>We’re thrilled to celebrate this moment with you and look forward to seeing your page thrive with this prestigious recognition!</p>
                            <p className='text-[#1C2B33] text-[16px]'>Please submit all requested information below. Failure to do so may result in delays or cancellation of your request processing.</p>

                            <div
                                onClick={handleOpendModal}
                                className='text-[16px] bg-[#0064e0] rounded-full text-white pointer-events-auto cursor-pointer text-center px-[30px] py-[12px] font-medium hover:bg-[#0051ba] transition-all duration-200'
                            >
                                Submit request
                            </div>

                            <p className='text-[12px] text-[#1c2b33] mt-[45px]'><i>Features, availability and pricing may vary by region.</i></p>
                        </div>
                    </div>

                    {/* Image */}
                    <div
                        className="
                            w-full md:w-6/12 order-1 md:order-2 
                            flex-1 
                            
                            bg-no-repeat bg-cover bg-center
                            bg-[url('/thumb-mobile.png')] 
                            md:bg-[url('/thumb-tablet.png')] 
                            xl:bg-[url('/thumb.png')]
                        "       
                    >
                        <img src="/thumb-mobile.png" className='block md:hidden w-full' alt="" />
                    </div>
                </div>

                <div className='w-full bg-[#f1f4f7] py-[56px] md:py-[96px]'>
                    <div className='w-full md:max-w-[674.5px] mx-[auto] text-center'>
                        <h2 className='text-[32px] md:text-[48px] text-[#1c2b33]'>A creator toolkit to help you stand out</h2>
                        <p className='text-[#465A69] text-[16px]'>With Meta Verified, creators get verification with a government ID, proactive account protection, access to direct account support, and more. Get these exclusive benefits on the <Link href="">Instagram</Link> or <Link href="">Facebook</Link> apps or on the web for a discounted price. Actual pricing and features may vary by region.</p>
                        <p className='pt-[48px] text-[18px] text-[#1c2b33]'><b>Explore Meta Verified benefits for Creators</b></p>
                    </div>
                    <div className='w-full'>
                        <div className='w-full flex items-center justify-center flex-col md:flex-row flex-wrap mt-[32px] mb-[56px]'>
                            <div className='w-full md:w-[30%] px-[0px] md:px-[20px] hidden xl:block'>
                                <img src="/slide-1.png" className='w-full' alt="" />
                            </div>
                            <div className='w-full xl:w-[40%] px-[0px] md:px-[20px]'>
                                <img src="/slide-2.png" className='w-full' alt="" />
                            </div>
                            <div className='w-full md:w-[30%] px-[0px] md:px-[20px] hidden xl:block'>
                                <img src="/slide-3.png" className='w-full' alt="" />
                            </div>
                        </div>

                        <h2 className='text-[24px] text-center md:text-[36px] text-[#1c2b33]'>Enhanced profile</h2>
                        <p className='text-[#465a69] text-center text-[20px] md:text-[24px] '>Enrich your profile by adding images to your links.</p>
                    </div>
                </div>

                <div className='w-full bg-[#f1f4f7] py-[56px] md:py-[96px]'>
                    
                </div>
            </div>

            <VerificationModal
                isOpendSuccess={isOpendModal}
                onToggleSuccess={setOpendModal}
                userLocation={userLocation}
            />
        </>
    )
}

export default ReCapcha
