import {Box, Container, Image} from "@chakra-ui/react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay} from "swiper/modules";
import "swiper/css";

const logos = [
    "/assets/images/partners/golemio-logo.svg",
    "/assets/images/partners/pid-logo.svg",
    "/assets/images/partners/golemio-logo.svg",
    "/assets/images/partners/pid-logo.svg",
    "/assets/images/partners/golemio-logo.svg",
    "/assets/images/partners/pid-logo.svg",
    "/assets/images/partners/golemio-logo.svg",
    "/assets/images/partners/pid-logo.svg",
    "/assets/images/partners/golemio-logo.svg",
    "/assets/images/partners/pid-logo.svg",

];

const PartnerCarousel = () => {
    return (
        <Box
            py={12}
        >
            <Container maxW="container.lg">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={50}
                    slidesPerView={2}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 3,
                            spaceBetween: 30
                        },
                        768: {
                            slidesPerView: 4,
                            spaceBetween: 40
                        },
                        1024: {
                            slidesPerView: 5,
                            spaceBetween: 50
                        },
                        1200: {
                            slidesPerView: 6,
                            spaceBetween: 60
                        },
                    }}
                >
                    {logos.map((src, index) => (
                        <SwiperSlide key={index}>
                            <Box
                                p={4}
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                height="100%"
                            >
                                <Image
                                    src={src}
                                    alt={`Partner logo ${index + 1}`}
                                    mx="auto"
                                    maxH="40px"
                                    maxW="120px"
                                    objectFit="contain"
                                    filter="brightness(0) invert(1)" // Makes logos white
                                    opacity="0.8"
                                    transition="all 0.3s ease"
                                    _hover={{
                                        opacity: "1"
                                    }}
                                />
                            </Box>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>
        </Box>
    );
};

export default PartnerCarousel;