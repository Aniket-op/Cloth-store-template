/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ABOUT CONTENT — Generic demo data for the "About" section pages.
 * ─────────────────────────────────────────────────────────────────────────────
 * Replace the placeholder text below with your actual company content.
 * Each key maps to a URL segment:  /about/category/<key>
 *
 * Images: swap out the imports below for your own brand images.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Demo images — replace with your own ──────────────────────────────────────
import image1 from "@/assets/Our-Legacy-1.png";
import image2 from "@/assets/Our-Legacy-2.png";
import image3 from "@/assets/Our-Legacy-4.png";
import image5 from "@/assets/Our-Legacy-5.png";
import infra1 from "@/assets/infra1.png";
import infra2 from "@/assets/infra2.png";
import infra3 from "@/assets/infra3.png";

export interface AboutSectionData {
  title: string;
  description: {
    heading: string;
    content: string;
    hideImage?: boolean;
    customImage?: string[];
    logo?: string;
  }[];
  images: string[];
}

export const aboutContent: Record<string, AboutSectionData> = {
  // ── Our Legacy ─────────────────────────────────────────────────────────────
  "our-legacy": {
    title: "Our Legacy & Our Brands",
    description: [
      {
        heading: "Overview",
        content:
          "Your Company was established in [Year], when our founding team began building a tradition of craftsmanship, consistency, and customer trust. Over the decades, this legacy has grown into a recognized name in the industry.",
      },
      {
        heading: "Our Approach",
        content:
          "Today, Your Company specializes in [your product categories], catering to diverse market needs with dedication and professionalism. We pride ourselves on quality, innovation, and a deep understanding of our customers.",
      },
      {
        heading: "Commitment",
        content:
          "Since inception, we have believed that true success lies not only in production capacity but in a strong commitment to quality assurance, timely delivery, and customer satisfaction. Whether handling small or large orders, we maintain the same high standards.",
      },
      {
        heading: "Our Infrastructure",
        content:
          "We operate with advanced, state-of-the-art facilities designed to deliver international-standard products with precision and efficiency. Our infrastructure is continuously upgraded to meet evolving industry requirements.",
        customImage: [infra1, infra2, infra3],
      },
      {
        heading: "Our Flagship Brand",
        content:
          "Your Store is our flagship consumer brand — representing premium quality and modern design. Built on the manufacturing expertise of Your Company, it delivers products that combine style, comfort, and durability.",
      },
      {
        heading: "",
        content:
          "Together, our brands reflect our commitment to combining manufacturing excellence with modern trends.",
        hideImage: true,
      },
    ],
    images: [image1, image2, image3, image5],
  },

  // ── Mission, Vision & Philosophy ───────────────────────────────────────────
  "mission-vision": {
    title: "Philosophy, Mission & Vision",
    description: [
      {
        heading: "Philosophy",
        content:
          "At Your Company, our philosophy is rooted in precision, durability, and uncompromising attention to detail. From the careful selection of materials to the final stages of finishing, each product is developed through a disciplined, quality-driven process.",
      },
      {
        heading: "Core Values",
        content:
          "We believe that true excellence lies in consistency, process discipline, and continuous improvement. Our core values emphasize trust, reliability, and long-term relationships — earning the confidence of clients who value enduring quality.",
      },
      {
        heading: "Our Mission",
        content:
          "Our mission is to manufacture high-quality products that combine comfort, durability, and reliable craftsmanship. We are committed to maintaining strong production standards, ensuring timely delivery, and building lasting relationships with our customers.",
      },
      {
        heading: "Our Vision",
        content:
          "Our vision is to grow as a trusted brand known for quality, consistency, and innovation. We aim to deliver premium products while continuing to build on the legacy of craftsmanship and reliability.",
      },
    ],
    images: [image2, image3, image1],
  },

  // Alias for mission-vision
  "philosophy-core-values": {
    title: "Philosophy, Mission & Vision",
    description: [
      {
        heading: "Philosophy",
        content:
          "At Your Company, our philosophy is rooted in precision, durability, and uncompromising attention to detail. From the careful selection of materials to the final stages of finishing, each product is developed through a disciplined, quality-driven process.",
      },
      {
        heading: "Core Values",
        content:
          "We believe that true excellence lies in consistency, process discipline, and continuous improvement. Our core values emphasize trust, reliability, and long-term relationships.",
      },
      {
        heading: "Our Mission",
        content:
          "Our mission is to manufacture high-quality products that combine comfort, durability, and reliable craftsmanship. We are committed to maintaining strong production standards and building lasting customer relationships.",
      },
      {
        heading: "Our Vision",
        content:
          "Our vision is to grow as a trusted brand known for quality, consistency, and innovation — delivering premium products while building on our legacy of reliability.",
      },
    ],
    images: [image3, image1, image2],
  },

  // ── Our Leadership ─────────────────────────────────────────────────────────
  "our-leadership": {
    title: "Our Leadership",
    description: [
      {
        heading: "Guiding Vision",
        content:
          "At Your Company, leadership is guided by a vision of quality, responsibility, and continuous growth. Our leadership philosophy focuses on maintaining strong production standards while adapting to evolving industry trends and customer expectations. With extensive experience in our sector, the leadership team emphasizes precision, reliability in delivery, and long-term partnerships with clients.",
      },
      {
        heading: "",
        content:
          "Through strategic direction and commitment to innovation, the leadership continues to strengthen Your Company's legacy while guiding the organization toward sustainable growth and expanding brand presence.",
        hideImage: true,
      },
    ],
    images: [image2, image1, image3],
  },

  // ── Company Credentials ────────────────────────────────────────────────────
  "company-credentials": {
    title: "Company Credentials",
    description: [
      {
        heading: "",
        content:
          "Your Company operates as a legally registered business entity and complies with all applicable regulatory requirements. We hold official registrations and certifications that reflect our commitment to transparent and compliant business operations. Replace this section with your actual certifications, awards, and credentials.",
        // ── Replace with your own certificate images ──
        // customImage: [cert1, cert2, cert3],
      },
    ],
    images: [image3, image2, image1],
  },
};
