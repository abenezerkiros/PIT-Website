import ServiceInquiry, { type ServiceInquiryProps } from "./ServiceInquiry";

export default function CorporateInquiry(props: ServiceInquiryProps) {
  return <ServiceInquiry variant="corporate" {...props} />;
}
