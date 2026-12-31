import HeroArchPosterMedia from "@/components/sections/hero/HeroArchPosterMedia";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import TeamArchGallery from "@/components/sections/team/TeamArchGallery";
import InstagramReelsSection from "@/components/sections/social/InstagramReelsSection";
import ContactVisitArch from "@/components/sections/contact/ContactVisitArch";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPosterMedia" data-webild-section-id="HeroArchPosterMedia-1" data-section="hero" className="contents" data-scene>
        <HeroArchPosterMedia videoSrc="https://storage.googleapis.com/webild/users/user_3NXkQvzCzodOpCCunHriFsxMAuy/generated/videos/first-build-d1aa2e11-6dff-4aaa-96a7-b50a31266250-1798646146561.mp4"
          title="Seasons"
          script="Mysuru"
          labelLeft="Living architecture"
          labelRight="for every season"
          marquee={[
            "In Mysuru",
            "In Bengaluru",
            "Every season"
          ]}
          storyBeats={[
            {
              eyebrow: "Est. 2021 · Mysuru & Bengaluru",
              title: "A legacy written",
              script: "in green",
              body: "Bespoke landscape architecture, tranquil courtyards, and living vertical gardens shaped to honor sunlight, stone, and soil."
            },
            {
              eyebrow: "Dasara 2024 Award Winner",
              title: "Designed to mature",
              script: "every season",
              body: "From careful site study and native planting to smart irrigation and year-round horticultural care—outdoor rooms built to thrive."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/lush-indoor-oasis-with-skylight-living-wall_23-2152008187.jpg?_wi=1"
          imageAlt="lush indoor oasis with living wall"
          cta={{
            text: "Book a visit",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Observe, nurture, thrive."
          items={[
            {
              value: 5,
              label: "Years since 2021"
            },
            {
              value: 1,
              label: "Dasara 2024 Award Winner"
            },
            {
              value: 2,
              label: "Cities: Mysuru & Bengaluru"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Lawn & Softscape",
              description: "Professional grading, Mexican carpet grass, border planting, and automated sprinklers.",
              imageSrc: "https://img.b2bpic.net/free-photo/people-helping-each-other-community_23-2149139733.jpg",
              imageAlt: "man using a lawn mower"
            },
            {
              title: "Terrace Sanctuaries",
              description: "Lightweight FRP and concrete planters styled with statement foliage, river pebbles, and seating.",
              imageSrc: "/terrace-sanctuaries.jpg",
              imageAlt: "Illuminated terrace sanctuary with timber pergola, outdoor seating, stone accent wall, and potted palms at dusk"
            },
            {
              title: "Vertical Gardens",
              description: "Rust-proof frames with air-purifying plants, soilless mix, and integrated drip irrigation.",
              imageSrc: "https://img.b2bpic.net/free-photo/lush-indoor-oasis-with-skylight-living-wall_23-2152008187.jpg?_wi=2",
              imageAlt: "lush indoor oasis with living wall"
            },
            {
              title: "Hardscaping & Water",
              description: "Natural stone pathways, custom planters, and serene waterfalls crafted for lasting calm.",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-plants-growing-greenhouse_23-2147918856.jpg",
              imageAlt: "fresh green plants in a greenhouse"
            },
            {
              title: "Maintenance Pro",
              description: "Scheduled year-round pruning, feeding, mowing, and pest care by trained horticulturalists.",
              imageSrc: "https://img.b2bpic.net/free-photo/hands-planting_23-2148128764.jpg",
              imageAlt: "hands pruning a small potted plant"
            },
            {
              title: "Irrigation Audit",
              description: "Drip line inspections, sprinkler calibration, and smart timer tuning for water efficiency.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-couple-decorating-home_23-2150633295.jpg",
              imageAlt: "woman watering garden plants"
            },
            {
              title: "Plant Styling",
              description: "Curated indoor and outdoor foliage selected to suit light, airflow, and architecture.",
              imageSrc: "https://img.b2bpic.net/free-photo/many-pots-with-variety-plants-interior-room_169016-17840.jpg",
              imageAlt: "many potted plants on shelves"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/yellow-white-wooden-fence_250224-276.jpg"
          imageAlt="Yellow and white wooden fence"
          cta={{
            text: "View care plans",
            href: "#pricing"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Mysuru"
          quote="We read the light and soil first, letting stone and foliage settle naturally."
          credit="Imogen Hughes, landscape designer"
          imageSrc="https://img.b2bpic.net/free-photo/minimalist-patio-bench_23-2151934192.jpg"
          imageAlt="Minimalist patio bench"
          items={projects.map((project) => ({
            id: project.id,
            title: project.title,
            imageSrc: project.coverSrc,
            imageAlt: `${project.title} landscape project`,
            category: project.category,
            description: project.description,
            media: project.media,
          }))}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Plans by garden type"
          script="care"
          items={[
            {
              name: "Balcony & Potted",
              price: "From ₹2,500",
              period: "/mo",
              description: "Weekly nutrition and pest care for up to 25 pots, with our free Plant Replacement Guarantee.",
              specs: [
                {
                  label: "Scope",
                  value: "Up to 25 pots"
                },
                {
                  label: "Care",
                  value: "Feed & pest"
                },
                {
                  label: "Guarantee",
                  value: "Free replace"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/photorealistic-sustainable-garden-with-home-grown-plants_23-2151479066.jpg",
              imageAlt: "Photorealistic sustainable garden with home grown plants",
              cta: {
                text: "Choose plan",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Villa & Lawn",
              price: "From ₹6,500",
              period: "/mo",
              description: "Weekly 2-person mowing, pruning, aeration, and waste removal, backed by our Plant Replacement Guarantee.",
              specs: [
                {
                  label: "Scope",
                  value: "2-person team"
                },
                {
                  label: "Care",
                  value: "Mow & aerate"
                },
                {
                  label: "Guarantee",
                  value: "Free replace"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-panorama-green-city-park-dawn_1127-3213.jpg",
              imageAlt: "Beautiful panorama of green city park at dawn",
              cta: {
                text: "Choose plan",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Vertical Garden",
              price: "₹30–₹50",
              period: "/sq.ft/mo",
              description: "Drip audits, timer calibration, pruning, and gap-fills, backed by our free Plant Replacement Guarantee.",
              specs: [
                {
                  label: "Scope",
                  value: "Drip & timers"
                },
                {
                  label: "Care",
                  value: "Prune & fill"
                },
                {
                  label: "Guarantee",
                  value: "Free replace"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/vibrant-autumn-leaves-decorate-forest-floor-generated-by-ai_188544-31014.jpg",
              imageAlt: "Vibrant autumn leaves decorate the forest floor generated by AI",
              cta: {
                text: "Choose plan",
                href: "#contact-visit-arch"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine
          aside="Our process"
          items={[
            {
              title: "Site & soil",
              description: "Step 01",
              detail: "We study sun paths, drainage slopes, and soil health first—reading what your space naturally supports before drawing a single line.",
              imageSrc: "https://img.b2bpic.net/free-photo/arranged-spade-with-soil-plant_23-2148028966.jpg",
              imageAlt: "Arranged spade with soil and plant"
            },
            {
              title: "Plant curation",
              description: "Step 02",
              detail: "Hardy native trees, statement foliage, and layered textures selected for light, airflow, and year-round calm.",
              imageSrc: "https://img.b2bpic.net/free-photo/greenhouse-oasis-lush-indoor-garden_23-2151984705.jpg",
              imageAlt: "Greenhouse oasis: a lush indoor garden"
            },
            {
              title: "Execution",
              description: "Step 03",
              detail: "Precision grading, natural stonework, custom planters, and discreet drip irrigation installed by our experienced field crew.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-gardening-concept_23-2148127923.jpg",
              imageAlt: "Still life with gardening concept"
            },
            {
              title: "Ongoing care",
              description: "Step 04",
              detail: "Scheduled pruning, organic feeding, irrigation audits, and seasonal renewal so your garden deepens and thrives over time.",
              imageSrc: "https://img.b2bpic.net/free-photo/gardener-s-cutting-plant-twig-with-secateurs_23-2148165291.jpg",
              imageAlt: "Gardener's cutting the plant twig with secateurs"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="From a mother's terrace"
          label="Rooted in patient, hands-on craft"
          placeTitle="Concrete to shade"
          description="Childhood memories of tending a mother's terrace garden shaped our craft, pairing hands-on horticulture with practical smart irrigation for thriving gardens across Mysuru and Bengaluru."
          note="Daily habits, lasting shade"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-modern-plants-deco_23-2149198554.jpg",
              imageAlt: "Beautiful and modern plants deco"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/gardening_23-2148020439.jpg",
              imageAlt: "Gardening"
            }
          ]}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="The practice"
          title="Calm outdoor rooms shaped by natural stone, layered planting, and quiet water built to mature."
          description="Each site begins with sun paths and drainage, pairing hardy local plants with discreet watering so the garden thrives year after year."
        />
      </div>

      <div id="team" data-webild-section="TeamArchGallery" data-webild-section-id="TeamArchGallery-1" data-section="team">
        <TeamArchGallery
          label="Mysuru & Bengaluru"
          title="Team"
          description="Architects, horticulturalists, and field specialists working together from soil study through year-round garden care."
          members={[
            {
              name: "Clifford Prasad",
              role: "Founder",
              bio: "Founded Seasons Landscapers in 2021, turning childhood roots in terrace gardening into living outdoor sanctuaries across Mysuru and Bengaluru.",
              imageSrc: "/team/clifford-prasad.jpg",
              imageAlt: "Clifford Prasad, Founder of Seasons Landscapers"
            },
            {
              name: "Kevin Prasad",
              role: "Founder",
              bio: "Leads design direction, site execution, and client relationships—blending architectural precision with practical horticulture on every landscape build.",
              imageSrc: "/team/kevin-prasad.jpg",
              imageAlt: "Kevin Prasad, Founder of Seasons Landscapers"
            },
            {
              name: "Sharon Prasad",
              role: "Plant Stylist",
              bio: "Award-winning plant stylist recognized at the Mysuru Dasara Flower Show, curating lush foliage, seasonal blooms, and balanced compositions for homes and spaces.",
              imageSrc: "/team/sharon-prasad.jpg",
              imageAlt: "Sharon Prasad, Plant Stylist at Seasons Landscapers"
            }
          ]}
          cta={{
            text: "Plan a site visit",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="instagram" data-webild-section="InstagramReelsSection" data-webild-section-id="InstagramReelsSection-1" data-section="instagram">
        <InstagramReelsSection
          handle="@seasonslandscapers"
          profileUrl="https://www.instagram.com/seasonslandscapers/"
          title="From the studio"
          script="reels"
          subtitle="Recent garden builds, living walls, and calm outdoor corners straight from our Instagram."
          reels={[
            { id: "DSpOzLlkTz6", url: "https://www.instagram.com/reel/DSpOzLlkTz6/" },
            { id: "DgkS_ozTDrH", url: "https://www.instagram.com/reel/DgkS_ozTDrH/" },
            { id: "DgNHnZ7sNCH", url: "https://www.instagram.com/reel/DgNHnZ7sNCH/" },
            { id: "DdRFf_Ss7VQ", url: "https://www.instagram.com/reel/DdRFf_Ss7VQ/" },
            { id: "DbTNBh7xi0H", url: "https://www.instagram.com/reel/DbTNBh7xi0H/" },
            { id: "DWtaeyUkeCd", url: "https://www.instagram.com/reel/DWtaeyUkeCd/" },
            { id: "DeBFtC1xK3y", url: "https://www.instagram.com/reel/DeBFtC1xK3y/" },
            { id: "DWRbQnDzKga", url: "https://www.instagram.com/reel/DWRbQnDzKga/" }
          ]}
        />
      </div>

      <div id="contact-visit-arch" data-webild-section="ContactVisitArch" data-webild-section-id="ContactVisitArch-1" data-section="contact-visit-arch">
        <ContactVisitArch
          title="Plan a site visit"
          script="welcome"
          openTitle="Visit our studio"
          nameLabel="Name"
          emailLabel="Email"
          dayLabel="Preferred day"
          timeLabel="Preferred time"
          messageLabel="Location, space & message"
          submitText="Request site visit"
          sentText="Thanks, we will confirm soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          address="5929, Opp. Pushkarni School, Vijaynagar 2nd Stage, Mysuru, Karnataka 570017"
          phone="+91 9900053707"
          email="seasonslandscapersinfo@gmail.com"
          hours={[
            {
              day: "Mon–Sun",
              hours: "8:00 AM – 9:00 PM"
            }
          ]}
          askTime
        />
      </div>
    </>
  );
}
