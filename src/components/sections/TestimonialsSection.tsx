"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS_LIST } from "@/data/portfolio";

export function TestimonialsSection() {
  return (
    <section className="sub-section" id="our-clients">
      <div className="container">
        <SectionHeading title="Our Clients" />

        <Swiper
          className="client-swiper"
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          loop
          autoplay={{ delay: 6000, disableOnInteraction: true }}
          pagination={{ clickable: true }}
          navigation
        >
          {TESTIMONIALS_LIST.map((client) => (
            <SwiperSlide key={client.id}>
              <article className="client-slide">
                <div className="client-img">
                  <Image
                    src={client.image}
                    alt={`${client.name} - ${client.role}`}
                    width={230}
                    height={230}
                  />
                </div>

                <div className="client-details">
                  <p>{client.quote}</p>
                  <h3>{client.name}</h3>
                  <span>{client.role}</span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
