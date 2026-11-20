// import { useRef } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";



import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const testimonials = [
  {
    review:
      "RAKOTA has made it easier to keep track of my daily sales. I no longer have to search through notebooks.",
    name: "Olivia Richardson",
    business: "Retail Business Owner",
    image:
      "https://res.cloudinary.com/rur5cqsg/image/upload/retail.jpg",
  },
  {
    review:
      "Recording expenses and checking my business records is now much easier. Everything is in one place.",
    name: "Sophia Mitchell",
    business: "Fashion Business Owner",
    image:
      "https://res.cloudinary.com/rur5cqsg/image/upload/fashion_designer.jpg",
  },
  {
    review:
      "I can easily see what comes in and what goes out of my business. It makes record-keeping less stressful.",
    name: "David James",
    business: "Mini-Mart Owner",
    image:
      "https://res.cloudinary.com/rur5cqsg/image/upload/man.jpg",
  },
  {
    review:
      "A simple tool that helps me stay organised and understand my business transactions.",
    name: "Emily Sanders",
    business: "Beauty Business Owner",
    image:
      "https://res.cloudinary.com/rur5cqsg/image/upload/beauty.jpg",
  },
  {
    review:
      "Managing my everyday business records has become much more organised and straightforward.",
    name: "Daniel Peters",
    business: "Grocery Store Owner",
    image:
      "https://res.cloudinary.com/rur5cqsg/image/upload/market.jpg",
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const stageRef = useRef(null);
  const pointerStart = useRef(null);
  const wasDragged = useRef(false);

  const total = testimonials.length;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setStageWidth(entry.contentRect.width);
    });

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const layoutWidth = stageWidth || 320;
  const isMobile = layoutWidth < 640;

  // carousel timing movement
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  
  const getDistance = (index) => {
    const difference = (index - activeIndex + total) % total;

    return difference > total / 2 ? difference - total : difference;
  };

  const activeWidth = Math.min(316, layoutWidth * (isMobile ? 0.84 : 0.5));
  // const inactiveWidth = Math.max(48, Math.min(130, layoutWidth * 0.12));
  const inactiveWidth = Math.min(88, Math.max(64, layoutWidth * 0.085));

  const gap = isMobile ? 8 : 16;
  const nearPosition = activeWidth / 2 + gap + inactiveWidth / 2;

  // swipe and mouse drag
  const handlePointerDown = (event) => {
    wasDragged.current = false;
    pointerStart.current = event.clientX;
    setIsPaused(true);
    event.target.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (pointerStart.current === null) return;

    const difference = event.clientX - pointerStart.current;

    if (Math.abs(difference) > 40) {
      wasDragged.current = true;
      setActiveIndex((current) => {
        return difference < 0
          ? (current + 1) % total
          : (current - 1 + total) % total;
      });
    }

    pointerStart.current = null;
    setIsPaused(false);
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
    setIsPaused(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % total);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + total) % total);
    }
  };

  return (
    <section className="overflow-hidden bg-[#F5F6F4] py-20">
      
      <div className="mb-12 px-5 text-center">
        <p className="font-sans mb-3 text-sm font-medium text-[#07865A]">
          CUSTOMER STORIES
        </p>

        <h2 className="font-heading text-3xl font-bold text-gray-900 md:text-4xl">
          Trusted by everyday business owners
        </h2>

        {/* <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
          See how simpler record-keeping can make a difference in managing
          everyday business activities.
        </p> */}
      </div>

      
      <div
        ref={stageRef}
        role="region"
        aria-label="Customer testimonials"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
       
        className=" relative mx-auto h-[210px] w-[calc(100%-1rem)] overflow-hidden sm:h-[230px] sm:w-[90vw] lg:h-[245px] lg:w-[90vw] lg:max-w-[1200px] touch-pan-y cursor-grab active:cursor-grabbing select-none"

        style={{ touchAction: "pan-y" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {testimonials.map((item, index) => {
          const distance = getDistance(index);

          const isActive = distance === 0;
          const isNear = Math.abs(distance) === 1;
          const positionX =
            distance === 0
              ? 0
              : Math.sign(distance) *
                (nearPosition +
                  (Math.abs(distance) - 1) * (inactiveWidth + gap));
          const cardWidth = isActive ? activeWidth : inactiveWidth;
          const isVisible =
            Math.abs(positionX) <= (layoutWidth + cardWidth) / 2;

            
          const cardHeight = isActive
            ? isMobile
              ? 190
              : 207
            : isNear
              ? isMobile
                ? 155
                : 175
              : isMobile
                ? 125
                : 145;

          return (
            <motion.button
              key={index}
              type="button"
              aria-label={`Show testimonial from ${item.name}`}
              aria-pressed={isActive}
              aria-hidden={!isVisible}
              tabIndex={isActive || isVisible ? 0 : -1}
              initial={false}
              animate={{
                x: positionX - cardWidth / 2,
                y: "-50%",
                width: cardWidth,
                height: cardHeight,
                opacity: isVisible ? 1 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 24,
                mass: 0.8,
              }}
              onClick={() => {
                if (!wasDragged.current) setActiveIndex(index);
              }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                zIndex: isActive ? 3 : isNear ? 2 : 1,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              // className={`flex shrink-0 appearance-none items-center justify-center overflow-hidden rounded-2xl border-0 text-left font-[inherit] ${ isActive ? "bg-white p-2" : "bg-[#F0EAEA] p-2" }`}
                className={` flex shrink-0 appearance-none items-center justify-center overflow-hidden rounded-2xl border-0 text-left font-[inherit] p-2 ${isActive ? "bg-white" : "bg-white"} `}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isActive ? (
                  /* ACTIVE REVIEW CARD */
                  <motion.div
                    key="review"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="
                      flex h-full w-full flex-col
                      justify-between rounded-xl
                      bg-[#F0EAEA] p-3 sm:p-4
                    "
                  >
                    <p className="font-heading font-medium text-xs leading-[1.45] text-gray-900 sm:text-sm">
                      "{item.review}"
                    </p>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        draggable="false"
                        className="
                          h-10 w-10 shrink-0 rounded-full
                          border-2 border-white object-cover
                          sm:h-12 sm:w-12
                        "
                      />

                      <div className="min-w-0">
                        <h3 className="font-heading truncate text-xs font-semibold text-gray-900 sm:text-sm">
                          {item.name}
                        </h3>

                        <p className=" font-heading text-[10px] text-gray-600 sm:text-xs">
                          {item.business}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* INACTIVE IMAGE CARD */
                  <motion.div
                    key="image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="
                     

                      h-full w-full overflow-hidden rounded-xl bg-white
                    "
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      draggable="false"
                      className="
                        h-full w-full rounded-lg object-cover object-center
                      "
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};

export default Testimonial;
