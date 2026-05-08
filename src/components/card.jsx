import Tilt from "react-parallax-tilt";

export default function Card({ icon, title, desc }) {
  return (
    <Tilt
      glareEnable={true}
      glareMaxOpacity={0.2}
      scale={1.05}
      className="rounded-2xl"
    >
      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-green-300/50 hover:shadow-2xl transition duration-300">

        <div className="text-green-600 text-2xl">
          {icon}
        </div>

        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-gray-500 text-sm mt-1">{desc}</p>
        </div>

      </div>
    </Tilt>
  );
}