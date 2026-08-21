import { Elysia } from "elysia";
import { getContactRequests } from "../controllers/contactRequestsController";
import { createContactRequest } from "../services/contactRequestService";
import { Client } from "../types/client";
import { verifyRecaptcha } from "../utils/recaptcha";

export const contactRequestsRoutes = new Elysia({prefix: "/contactRequests"})
  .get("/", async () => {
      return await getContactRequests();
  })
  .post("/", async (req: any) => {
      const { recaptchaToken, ...contactRequestData } = req.body;

      if (!recaptchaToken) {
          return { success: false, error: "Token de reCAPTCHA requerido" };
      }

      const isHuman = await verifyRecaptcha(recaptchaToken);
      if (!isHuman) {
          return { success: false, error: "Verificación reCAPTCHA fallida" };
      }

      const contactRequest: Client = contactRequestData;
      return await createContactRequest(contactRequest);
  });