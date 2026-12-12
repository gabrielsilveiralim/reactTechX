export default function NameDraw() {
  return (
    <div className="name-draw flex flex-col">
      <svg
        className="block w-full overflow-visible"
        style={{
          height: "1.3em",
          fontSize: "clamp(3.5rem, 12vw, 10rem)",
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
        <text
          x="0"
          y="70%"
          dominantBaseline="middle"
          stroke="#f2f2f2"
          style={{ animationDelay: "0s" }}>
          Gabriel
        </text>
      </svg>

      <svg
        className="-mt-[0.1em] block w-full overflow-visible"
        style={{
          height: "1.3em",
          fontSize: "clamp(3.5rem, 12vw, 10rem)",
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
        <text
          x="0"
          y="70%"
          dominantBaseline="middle"
          stroke="#f2f2f2"
          style={{ animationDelay: "0.3s" }}>
          Lima
        </text>
      </svg>
    </div>
  );
}