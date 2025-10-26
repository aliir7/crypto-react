import { SupportsItems } from "@/constants/constants";

function FeaturesSupport() {
  return SupportsItems.map((peak, index) => (
    <div className="flex flex-col items-center gap-3">
      <img src={peak.icon} alt={`peak-icon-${index}`} width={60} height={60} />
      <h3 className="font-unbounded mt-5 text-lg">{peak.title}</h3>
      <p className="text-center">{peak.description}</p>
    </div>
  ));
}

export default FeaturesSupport;
