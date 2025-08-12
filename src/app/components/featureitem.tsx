type Props = {
  icon: string;
  title: string;
  desc: string;
};

export default function FeatureItem({ icon, title, desc }: Props) {
  return (
    <div className="flex items-start space-x-3">
      <div className="text-2xl">{icon}</div>
      <div>
        <div className="font-semibold text-gray-800">{title}</div>
        <div className="text-gray-500 text-sm">{desc}</div>
      </div>
    </div>
  );
}
