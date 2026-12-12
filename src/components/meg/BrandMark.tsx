import blanca from "@/assets/aguila-meg-blanca.png.asset.json";
import color from "@/assets/aguila-meg-color.png.asset.json";

/** The MEG eagle. */
export function BrandMark({
  className = "h-32 w-32",
  tono = "color",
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
      className={`${className} mx-auto block rounded-full border-2 border-amber-400 bg-white p-1 shrink-0 object-contain shadow-lg`}
    />
  );
}
