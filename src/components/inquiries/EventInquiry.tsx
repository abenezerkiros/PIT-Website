import ServiceInquiry, { type ServiceInquiryProps } from "./ServiceInquiry";

export default function EventInquiry(props: ServiceInquiryProps) {
  return <ServiceInquiry variant="events" {...props} />;
}
