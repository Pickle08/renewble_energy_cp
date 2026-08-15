import { galleryImages } from "../../data/content";

export default function ImageGallery() {
    const images = [...galleryImages, ...galleryImages];

    return (
        <section className="w-full overflow-hidden bg-white py-4">
            <div className="marquee-track" style={{ animationDuration: "80s" }}>
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`relative flex-none overflow-hidden ${
                            img.ratio === "portrait"
                                ? "mr-4 aspect-[2/3] w-52 max-w-[25vw] rounded-card md:w-[25vw]"
                                : "mr-4 aspect-square w-52 max-w-[25vw] rounded-card-lg md:w-[25vw]"
                        }`}>
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover"
                        />
                        <div className="blur-pill absolute bottom-[2%] right-[2%]">
                            <p className="label-tiny font-semibold text-white">
                                FUTURE OF YOUR LIFE
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
