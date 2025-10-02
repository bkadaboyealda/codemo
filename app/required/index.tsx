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
                <Navbar/>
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
