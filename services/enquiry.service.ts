import { API_ENDPOINTS } from "@/constants/api";
import axiosFetch from "@/utils/axiosFetch";

export type EnquiryPayload = {
  fullName: string;
  businessEmail: string;
  companyName?: string;
  designation?: string;
  mobile?: string;
  whatsapp?: string;
  country?: string;
  areaOfInterest: string[];
  requirements?: string;
};

export const submitEnquiry = async (payload: EnquiryPayload) => {
  try {
    const res = await axiosFetch({
      url: API_ENDPOINTS.ENQUIRIES,
      method: "post",
      data: payload,
    });

    return res.data?.data;
  } catch (error) {
    console.error("Submit Enquiry Error:", error);
    throw error;
  }
};