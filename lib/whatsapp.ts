export function generateWhatsAppLink(phoneNumber: string, message: string) {
    const encodedMessage = encodeURIComponent(message);
    // Remove non-numeric characters from phone number for the link
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export type NotificationPreferences = {
    email: boolean;
    appContext: boolean;
    whatsapp: boolean;
    whatsappNumber?: string;
}

export const defaultPreferences: NotificationPreferences = {
    email: true,
    appContext: true,
    whatsapp: false,
}
