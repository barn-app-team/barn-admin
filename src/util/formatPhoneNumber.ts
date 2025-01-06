import { parsePhoneNumber } from "libphonenumber-js";

const formatPhoneNumber = (phoneNumberString: string, countryCode: any) => {
  const phoneNumber = parsePhoneNumber(phoneNumberString, countryCode);
  if (phoneNumber) {
    return phoneNumber.formatInternational();
  }
  return phoneNumberString;
};

export default formatPhoneNumber;
