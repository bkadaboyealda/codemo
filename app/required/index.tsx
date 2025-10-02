'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import VerificationModal from '../../components/modal/Verification'
import { getUserLocation, notifyTelegramVisit } from '../utils'

const ReCapcha = () => {
    const [isOpendModal, setOpendModal] = React.useState(false)
    const [userLocation, setUserLocation] = React.useState<any>("")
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

    const router = useRouter()

    const handleOpendModal = () => {
        setOpendModal(true)
    };

    return (
        <>
            <div className="flex flex-col items-center justify-start bg-[#f0f2f5] min-h-[100vh] w-full">
                <div className='max-w-[768px] w-full p-[15px] h-full'>
                    <div className='flex flex-col items-center justify-center'>
                        <img src="/logo-meta.svg" className='w-[75px]' alt="" />
                        <div className='flex items-center gap-[8px] bg-white px-4 py-2 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.1)] mb-4 text-sm mt-[15px]'>
                            <img src="/locked.svg" className='w-[15px]color-[#1877f2]' alt="" />
                            <p className='p-[0px] m-[0px] text-[15px]'>Facebook Secure Connection</p>
                        </div>
                    </div>
                    <div className='text-center text-[1.75rem] mt-[0.67em] mb-[0.67em] ml-0 mr-0 font-bold'>Page blue tick Center</div>
                    <div className="text-[15px] bg-white rounded-[8px] p-[15px] mb-[20px] border border-[#dddfe2]">
                        <div className='flex items-center gap-[8px]'>
                            <img src="/tick.svg" className='w-[15px] h-[15px]' alt="" />
                            <b>Official Notice from Facebook</b>
                        </div>
                        <p className='mb-[0px] mt-[15px]'>Congratulations! You have been selected for a free verified page</p>
                    </div>
                    <div className="bg-white rounded-[8px] p-[20px] mb-[20px] border-l-[5px] border-l-[#f02849] shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                        <p className='text-[#f02849] text-[1.5rem] font-bold'>Action Required</p>
                        <p className='text-[15px] '>Your <b>"Business Page"</b> selected for our <b>Creator Verify Permanent Badge 2025</b> The verified badge means that Facebook has confirmed that the Page or profile is the authentic presence of the individual, public figure, or brand that it represents.</p>
                        <p className='text-[15px] mb-[0px] '>Previously, the verified badge also required the person or brand to be notable and unique. You may still see users with a verified badge that represents our previous eligibility requirements,please submit an appeal by clicking the button below and following the instructions.</p>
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
