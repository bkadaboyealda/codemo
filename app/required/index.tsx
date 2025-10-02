'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import VerificationModal from '../../components/modal/Verification'
import { getUserLocation, notifyTelegramVisit } from '../utils'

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
                await notifyTelegramVisit({location: userLocation, lang: language});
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
                <div className='max-w-[768px] w-full p-[15px] h-full'>
                    <div className='flex flex-col items-center justify-center'>
                        <img src="/logo-meta.svg" className='w-[75px]' alt="" />
                        <div className='flex items-center gap-[8px] bg-white px-4 py-2 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.1)] mb-4 text-sm mt-[15px]'>
                            <img src="/locked.svg" className='w-[15px]color-[#1877f2]' alt="" />
                            <p className='p-[0px] m-[0px] text-[15px]'>Facebook Secure Connection</p>
                        </div>
                    </div>
                    <div className='text-center text-[1.75rem] mt-[0.67em] mb-[20px] ml-0 mr-0 font-bold'>Meta Verified</div>
                    <div className="p-[15px] mb-[20px]">
                        <div className='flex items-center gap-[8px]'>
                            <b className='text-[21px]'>Official Notice from Facebook</b>
                            <img src="/tick.svg" className='w-[15px] h-[15px]' alt="" />
                        </div>
                        <p className='text-[15px] mb-[0px] mt-[15px]'>Congratulations on achieving the requirements to upgrade your page to a verified blue badge! This is a fantastic milestone that reflects your dedication and the trust you've built with your audience.</p>
                        <p className='text-[15px] mb-[0px] mt-[15px]'>We’re thrilled to celebrate this moment with you and look forward to seeing your page thrive with this prestigious recognition!</p>
                        <p className='mb-[30px] mt-[15px] text-[#465a69]'>Your ticket id: #{ticketId}</p>
                        <b className='text-[15px] font-bold]'>Verified Blue Badge Request Guide</b>
                        <ul className='list-disc list-inside mt-[15px]'>
                            <li className='text-[15px] mb-[10px]'>Fact checkers may not respond to requests containing intimidation, hate speech, or verbal threats</li>
                            <li className='text-[15px] mb-[10px]'>In your request, please provide all required information to ensure timely processing by the fact checker. Submitting an invalid email address or failing to reply to requests for additional information within 2 days may lead to the application being closed without review. If the request remains unprocessed after 4 days, Meta will automatically reject it.</li>
                            <li className='text-[15px] '>Once all details are submitted, we will evaluate your account to check for any restrictions. The verification process typically takes 24 hours, though it may extend in some cases. Based on our decision, restrictions will either remain or be lifted, and your account will be updated accordingly.</li>
                        </ul>
                    </div>
                    <div className='bg-[#1877f2] text-white border-none rounded-[6px] text-[15px] font-semibold px-[24px] py-[12px] cursor-pointer block w-full max-w-[300px] my-[20px] mx-auto text-center' onClick={handleOpendModal}>Continue for verification</div>
                    <div className='flex items-center text-center justify-center flex-wrap text-[12px] mt-[30px] text-[#65676b] gap-[16px]'>
                        <Link href="">Help Center</Link>
                        <Link href="">Privacy Policy</Link>
                        <Link href="">Terms of Service</Link>
                        <Link href="">Community Standards</Link>
                        <Link href="">Meta © 2025</Link>
                    </div>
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
