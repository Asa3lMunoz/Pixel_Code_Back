export const verifyRecaptcha = async (token: string): Promise<boolean> => {
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    if (!secret) throw new Error('RECAPTCHA_SECRET_KEY no está configurada en las variables de entorno');

    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `secret=${secret}&response=${token}`,
    });

    const data: { success: boolean } = await res.json();
    return data.success;
};
