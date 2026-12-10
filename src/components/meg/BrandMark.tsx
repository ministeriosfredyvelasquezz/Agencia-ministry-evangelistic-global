import blanca from "@/assets/aguila-meg-blanca.png.asset.json";
import color from "@/assets/aguila-meg-color.png.asset.json";

/** The MEG eagle. "blanca" sits on the blue headers; "color" is for light backgrounds. */
export function BrandMark({
  className = "h-24 w-auto",
  tono = "blanca",
}: {
  className?: string;
  tono?: "blanca" | "color";
}) {
  return (
    <img
      src={tono === "blanca" ? blanca.url : color.url}
      alt="Ministry Evangelistic Global"
      width={512}
      height={512}
      className={`${className} shrink-0 object-contain drop-shadow-md`}
    />
  );
}
