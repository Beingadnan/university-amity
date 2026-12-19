/** Success Mentorix's own photographs (from the earlier successmentorix.com), served from /public/photos as WebP. */
export type Photo = { src: string; srcSet: string; alt: string; width: number; height: number };

const local = (name: string, widths: number[], ratio: number, alt: string): Photo => ({
  src: `/photos/${name}-${widths[widths.length - 1]}.webp`,
  srcSet: widths.map((w) => `/photos/${name}-${w}.webp ${w}w`).join(", "),
  alt,
  width: widths[widths.length - 1],
  height: Math.round(widths[widths.length - 1] * ratio),
});

const WIDE = 768 / 1376;
const CARD = 896 / 1200;

export const HERO_PHOTO = local("student-laptop", [640, 960, 1280], WIDE, "A student smiling at her laptop while studying outdoors");
export const HOME_OFFICE_PHOTO = local("student-library", [640, 960, 1280], WIDE, "A student taking notes beside her laptop in a library");

/** Photos for degree pages. Degrees without their own photo show none. */
export const COURSE_PHOTOS: Partial<Record<string, Photo>> = {
  mba: local("pro-woman", [640, 960, 1600], 1067 / 1600, "A working professional at her desk with a laptop"),
  bba: local("students-lawn", [640, 960, 1600], 1067 / 1600, "Students studying together on a campus lawn with a laptop"),
  bcom: local("course-bcom", [640, 960], CARD, "A young man reviewing accounts on his laptop"),
  mca: local("student-man", [640, 960, 1600], 1067 / 1600, "A young man studying on his laptop at a table"),
};

/** Free-licence photos from Pexels (pexels.com/license: free for commercial use, no attribution required). */
const px = (name: string, w: number, h: number, alt: string) => local(name, [640, 960, 1600], h / w, alt);
export const PX = {
  campus: px("campus", 1600, 905, "A university campus in India under a blue sky"),
  graduates: px("graduates", 1600, 1067, "Graduates in caps and gowns celebrating at a convocation"),
  graduateProud: px("graduate-proud", 1600, 1067, "A graduate in cap and gown smiling at convocation"),
  proWoman: px("pro-woman", 1600, 1067, "A working professional at her desk with a laptop"),
  studentMan: px("student-man", 1600, 1067, "A young man studying on his laptop at a table"),
  studentsLawn: px("students-lawn", 1600, 1067, "Students studying together on a campus lawn with a laptop"),
  studentWoman: px("student-woman", 1600, 2400, "A student smiling while studying on her laptop"),
  studentSmile: px("student-smile", 1600, 2400, "A student smiling at her desk"),
  studyDuo: px("study-duo", 1600, 2069, "Two students working together at a laptop"),
  campusRedbrick: px("campus-redbrick", 1600, 1200, "Red-brick university buildings and a campus road"),
};

/** One photo per degree, used on cards and degree pages. */
export const DEGREE_PHOTO: Record<string, Photo> = { mba: PX.proWoman, mca: PX.studentMan, mcom: PX.graduateProud, ma: PX.studyDuo, bba: PX.studentsLawn, bca: PX.studentSmile, bcom: PX.studentWoman, ba: PX.graduates };

/** High-resolution hero photos from Pexels (free licence). `pos` is the object-position that keeps faces in view. */
export const HERO = {
  onlineClass: { ...local("hero-online-class", [960, 1600, 2400], 1600 / 2400, "A smiling student in a headset attending an online class on her laptop"), pos: "60% 22%" },
  workingCouple: { ...local("hero-working-couple", [960, 1600, 2400], 1600 / 2400, "A working professional at his laptop with a colleague beside him"), pos: "62% 28%" },
  studentsBooks: { ...local("hero-students-books", [960, 1600, 2400], 1600 / 2400, "College students reading and talking together outdoors"), pos: "68% 16%" },
};
