import AuthCard from "../components/authcard";
import FeatureItem from "../components/featureitem";

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Section: Hero Text & Features */}
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-bold text-gray-800">
            Connect with Fellow <br />
            <span className="text-blue-600">Entrepreneurs</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Join the exclusive community where founders share insights, build
            connections, and grow together.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <FeatureItem
              icon="💬"
              title="Real-time Chat"
              desc="Discord-style channels"
            />
            <FeatureItem
              icon="📈"
              title="Growth Insights"
              desc="Share strategies"
            />
            <FeatureItem
              icon="🧑‍🤝‍🧑"
              title="Networking"
              desc="Find co-founders"
            />
            <FeatureItem
              icon="⭐"
              title="Exclusive Access"
              desc="Founder-only community"
            />
          </div>
        </div>

        {/* Right Section: Auth Card */}
        <AuthCard />
      </div>
    </div>
  );
}
