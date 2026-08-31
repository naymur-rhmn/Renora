"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y } from "swiper/modules";
import Lightbox from "yet-another-react-lightbox";
import { IPropertyImage } from "../../_interface/interface";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";
import "yet-another-react-lightbox/styles.css";
import { Camera } from "lucide-react";

interface PropertyGalleryProps {
    images: IPropertyImage[];
}

export default function PropertyGallery({ images }: PropertyGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
    const totalImages = images.length;

    return (
        <div className="w-full max-w-6xl mx-auto py-6">
            <Swiper
                slidesPerView={1}
                centeredSlides={true}
                spaceBetween={0}
                loop={false}
                modules={[Pagination, A11y]}
                pagination={{ clickable: true }}
                breakpoints={
                    {
                        // 640: {
                        //     slidesPerView: 1.3,
                        //     spaceBetween: 24,
                        // },
                        // 1024: {
                        //     slidesPerView: 1.5,
                        //     spaceBetween: 32,
                        // },
                    }
                }
                className="w-full"
            >
                {images.map((img, idx) => (
                    <SwiperSlide
                        key={idx}
                        className="transition-all duration-300"
                    >
                        {({ isActive }) => (
                            <div
                                onClick={() => setLightboxIndex(idx)}
                                className={`relative w-full aspect-16/10 overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${
                                    isActive
                                        ? "scale-100 opacity-100 shadow-xl"
                                        : "scale-90 opacity-60"
                                }`}
                            >
                                <Image
                                    src={img.url}
                                    alt={`Property image ${idx + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 1000px"
                                    className="object-cover"
                                    loading="eager"
                                />
                                <div className="absolute bottom-2 right-2 bg-gray-600 text-white text-sm px-2 py-1 rounded">
                                    <div className="flex items-center gap-1">
                                        <Camera size={20} />
                                        <span>
                                            {idx + 1} of {totalImages}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Full-screen Lightbox Modal */}
            <Lightbox
                open={lightboxIndex >= 0}
                index={lightboxIndex}
                close={() => setLightboxIndex(-1)}
                slides={images.map((img) => ({ src: img.url }))}
            />
        </div>
    );
}
