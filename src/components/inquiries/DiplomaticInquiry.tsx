import ServiceInquiry, { type ServiceInquiryProps } from "./ServiceInquiry";

export default function DiplomaticInquiry(props: ServiceInquiryProps) {
  return <ServiceInquiry variant="diplomatic" {...props} />;
}
