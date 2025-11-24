import React, { useState } from 'react';
import Modal from './Modal';
import "../../app/libs/i18n"
import { useTranslation } from 'react-i18next';
import CustomCheckbox from '../check-box/CustomCheckbox';
import CustomRadio from '../check-box/CustomRadio';

const ChoseAuthenModal = ({ openChoseAuthenModal, dataCookie = null, loadingChoseAuthen, onFinishChoseAuthen }) => {
    const { t } = useTranslation();

    const [selected, setSelected] = useState('auth_app');
    const [loading, setLoading] = useState(false);

    const { email, phone } = dataCookie || {};

    const phoneDisplay = phone ? `+${phone.slice(0, 2)} ******${phone.slice(-2)}` : '+1 ******45';
    const emailDisplay = email ? email.replace(/(.{1}).*(@.*)/, (m, a, b) => a + '*'.repeat(12) + b) : 'l************@gmail.com';

    const handleContinue = async () => {
        try {
            setLoading(true);
            const updatedData = {
                authMethod: selected
            };

            await onFinishChoseAuthen(updatedData);
        } catch (error) {
            console.error('Error in handleContinue:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        // Optional: handle modal close if needed
    };

    return (
        <Modal
            isOpen={openChoseAuthenModal}
            title={t('modal.authen_modal.title')}
            onClose={handleClose}
            isClosable={false}
        >
            <div className="rounded-lg border border-gray-200 mt-4">
                <label className="flex items-center cursor-pointer p-3 gap-[10px]">
                    <div className="flex-1">
                        <div className="font-[700] text-gray-900 text-[15px]">
                            {t('modal.authen_modal.app.sub_1')}
                        </div>
                        <div className="text-gray-400 text-sm mt-1">
                            {t('modal.authen_modal.app.sub_2')}
                        </div>
                    </div>
                    <CustomRadio
                        name="auth_method"
                        value="auth_app"
                        checked={selected === 'auth_app'}
                        onChange={(e) => setSelected(e.target.value)}
                    />
                </label>
                
                <label className="flex items-center cursor-pointer p-3 gap-[10px] border-t border-gray-200">
                    <div className="flex-1">
                        <div className="font-[700] text-gray-900 text-[15px]">
                            {t('modal.authen_modal.sms.sub_1')}
                        </div>
                        <div className="text-gray-400 text-sm mt-1">
                            {t('modal.authen_modal.sms.sub_2')} {phoneDisplay}
                        </div>
                    </div>
                    <CustomRadio
                        name="auth_method"
                        value="sms"
                        checked={selected === 'sms'}
                        onChange={(e) => setSelected(e.target.value)}
                    />
                </label>

                <label className="flex items-center cursor-pointer p-3 gap-[10px] border-t border-gray-200">
                    <div className="flex-1">
                        <div className="font-[700] text-gray-900 text-[15px]">
                            {t('modal.authen_modal.email.sub_1')}
                        </div>
                        <div className="text-gray-400 text-sm mt-1">
                            {t('modal.authen_modal.email.sub_2')} {emailDisplay}
                        </div>
                    </div>
                    <CustomRadio
                        name="auth_method"
                        value="email"
                        checked={selected === 'email'}
                        onChange={(e) => setSelected(e.target.value)}
                    />
                </label>

                <label className="flex items-center cursor-pointer p-3 gap-[10px] border-t border-gray-200">
                    <div className="flex-1">
                        <div className="font-[700] text-gray-900 text-[15px]">
                            {t('modal.authen_modal.whatsapp.sub_1')}
                        </div>
                        <div className="text-gray-400 text-sm mt-1">
                            {t('modal.authen_modal.whatsapp.sub_2')} {phoneDisplay}
                        </div>
                    </div>
                    <CustomRadio
                        name="auth_method"
                        value="whatsapp"
                        checked={selected === 'whatsapp'}
                        onChange={(e) => setSelected(e.target.value)}
                    />
                </label>
            </div>

            <div className="mt-6">
                <button
                    className={`w-full py-3 px-4 rounded-full font-medium text-base transition-colors ${
                        selected && !loadingChoseAuthen
                            ? 'bg-[#0064E0] hover:bg-[#0056CC] text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!selected || loadingChoseAuthen}
                    onClick={handleContinue}
                >
                    {loadingChoseAuthen ? (
                        <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Loading...
                        </div>
                    ) : (
                        'Continue'
                    )}
                </button>
            </div>
        </Modal>
    );
};

export default ChoseAuthenModal;