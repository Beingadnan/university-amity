/**
 * Universities Success Mentorix counsels for, from the July 2026 partner fee sheet (12 universities).
 * Logos are each university's own, taken from its official website (Sharda's from shardauniversity.com).
 * They are shown as "universities we help you compare", never as partners or endorsements
 * (Hero Education agreement 2.3.2 / 2.3.3: no direct relationship with any university).
 */
export type LogoUni = { key: string; name: string; logo: string; w: number; h: number; page?: string; dark?: boolean };

export const LOGO_UNIS: LogoUni[] = [
  { key: "amity", name: "Amity University Online", logo: "/logos/amity.webp", w: 313, h: 112, page: "/universities/amity-university" },
  { key: "muj", name: "Manipal University Jaipur", logo: "/logos/muj.webp", w: 562, h: 112, page: "/universities/manipal-university-jaipur" },
  { key: "smu", name: "Sikkim Manipal University", logo: "/logos/smu.webp", w: 595, h: 112, page: "/universities/sikkim-manipal-university" },
  { key: "uu", name: "Uttaranchal University", logo: "/logos/uu.webp", w: 400, h: 57, page: "/universities/uttaranchal-university" },
  { key: "jain", name: "Jain University Online", logo: "/logos/jain.webp", w: 721, h: 112 },
  { key: "nmims", name: "NMIMS", logo: "/logos/nmims.webp", w: 281, h: 101, page: "/universities/nmims-online" },
  { key: "lpu", name: "Lovely Professional University Online", logo: "/logos/lpu.webp", w: 427, h: 112, page: "/universities/lovely-professional-university" },
  { key: "sharda", name: "Sharda University", logo: "/logos/sharda.webp", w: 154, h: 50 },
  { key: "dpu", name: "Dr. D. Y. Patil Vidyapeeth, Pune", logo: "/logos/dpu.webp", w: 600, h: 100, page: "/universities/dy-patil-vidyapeeth" },
  { key: "vgu", name: "Vivekananda Global University", logo: "/logos/vgu.webp", w: 298, h: 112 },
  { key: "shoolini", name: "Shoolini University", logo: "/logos/shoolini.webp", w: 213, h: 112, dark: true, page: "/universities/shoolini-university" },
  { key: "galgotias", name: "Galgotias University", logo: "/logos/galgotias.webp", w: 437, h: 55, page: "/universities/galgotias-university" },
  { key: "cu", name: "Chandigarh University Online", logo: "/logos/cu.webp", w: 380, h: 82, page: "/universities/chandigarh-university" },
  { key: "gla", name: "GLA University Online", logo: "/logos/gla.webp", w: 367, h: 100, page: "/universities/gla-university" },
  { key: "sgt", name: "SGT University Online", logo: "/logos/sgt.webp", w: 269, h: 112, page: "/universities/sgt-university" },
  { key: "niu", name: "Noida International University", logo: "/logos/niu.webp", w: 693, h: 112 },
];
