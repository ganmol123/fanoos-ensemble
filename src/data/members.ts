// Ensemble members: card on /the-ensemble and the text of each /bio-* page.
// Text is copied verbatim from the live site (including its spelling, e.g. "Ahmed"
// in Ahmad's bio heading and trailing spaces that Framer kept).

export type Member = {
  id: string;
  /** Name on the ensemble card. */
  name: string;
  instrument: string;
  /** Bio page route. */
  href: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  /** First line of the bio text (live spells Ahmad's as "Ahmed"). */
  bioName: string;
  /** Bio paragraphs, separated by one blank line on the page. */
  bio: string[];
  /** The live Mehran page ends its text with an extra empty line. */
  trailingBlankLine?: boolean;
};

// Card order on /the-ensemble.
export const MEMBERS: Member[] = [
  {
    id: "ahmad",
    name: "Ahmad Fanoos",
    instrument: "Vocal/Harmonium",
    href: "/bio-ahmadfanoos",
    photo: "/images/member-ahmad.jpeg",
    photoWidth: 2048,
    photoHeight: 1282,
    bioName: "Ahmed Fanoos",
    bio: [
      "Ahmad Fanoos is a well-known vocalist and harmonium player, having headlined and performed in live and televised performances in Afghanistan, Pakistan, India, and Russia. Recognized with many prestigious awards including the Best Artist Award in (2008) and the Golden Voice Award (2012). He has served for 3 years as a coach and a judge for Afghan Star, the influential television program showcasing talented young Afghan performing artists which served as a catalyst for social and cultural change in Afghanistan by spanning all ethnic, language, and gender lines. ",
      "Ahmad Fanoos has also appeared in films and radio, and enjoys a significant international following on social media including YouTube and Facebook. Because of his notoriety as a musician and exponent of progressive ideals, his life, livelihood and family were threatened by the Taliban. He had to leave Kabul on a Fox News evacuation flight in the closing weeks of the US presence in Afghanistan in late August, 2021 and reunited with his sons later that year. He held a fellowship at The New School in 2023, where he was also an Artist in Residence at Artistic Freedom Initiative.",
    ],
  },
  {
    id: "elham",
    name: "Elham Fanoos",
    instrument: "Piano",
    href: "/bio-elhamfanoos",
    photo: "/images/member-elham.jpeg",
    photoWidth: 2048,
    photoHeight: 1502,
    bioName: "Elham Fanoos",
    bio: [
      "Elham Fanous is a leading Afghan pianist of his generation. His life’s work is to embody a positive face of Afghanistan’s future and to provide hope to musicians and artists living under threats to their creative expression all around the world. Elham graduated from Manhattan School of Music in 2021 with a Master's Degree in piano performance, and from Hunter College in 2019 with a Bachelor’s Degree in music, magna cum laude. He also studied at the Franz Liszt Conservatory of Music in Weimar, Germany. Elham has performed as a soloist in major US venues including Carnegie Hall, the Kennedy Center, the Library of Congress; for members of the diplomatic corps of Australia, China, Germany, Italy, and Korea; and in solo recital appearances in Germany, Holland, Italy, and Poland. He has performed for former Afghan President, Hamid Karzai and international dignitaries in Kabul and at the Afghan Embassy in Washington DC through the Embassy Series: Uniting People Through Music Diplomacy. He was also one of the featured artists on New York’s Classical Music radio station WQXR “20 for 2020,” Artists to Watch.",
      "Elham has been profiled and interviewed on National Public Radio’s Morning Edition by host Renee Montagne, on the BBC, on NBC Nightly News with Lester Holt, the Military Times (US), New York Post, Boston Globe, in the media in Italy, Britain, India, Pakistan, Taiwan and China, and as the subject of a documentary for ZDFtivi (Germany). Grants and awards include a Young Musical Scholars Foundation grant, Anna Sosenko Assist Trust Fund grant, and the Prince Claus Culture and Development grant. He performed the Tchaikovsky Piano Concerto with the Hunter College Orchestra as winner of the college’s Concerto Competition in 2018, and a prize winner in the Golden Key International Piano Competition in Frankfurt in 2012.",
    ],
  },
  {
    id: "mehran",
    name: "Mehran Fanoos",
    instrument: "Violin",
    href: "/bio-mehranfanoos",
    photo: "/images/member-mehran.jpeg",
    photoWidth: 2048,
    photoHeight: 1502,
    bioName: "Mehran Fanoos",
    bio: [
      "Mehran Fanoos is currently a scholarship student in the Bachelor of Music program at the Jacobs School of Music, Indiana University (US), where he studies with the legendary violin pedagogue Mimi Zweig. Mehran started his violin studies at the age of 8 with Juilliard graduate William Harvey at the Afghanistan National Institute of Music (ANIM) and also briefly studied with Raja Singh while living in New Delhi, India. ",
      "Mehran has performed as a soloist at the U.S Embassy and German Embassy; for the former president of Afghanistan, Ashraf Ghani and German president, Frank-Walter Steinmeier at the German Embassy in Kabul; and as a featured soloist with the Afghanistan National Institute of Music Orchestra at the Royal Opera House Muscat, Oman. He has also collaborated with the two-time Grammy winning artist, Ricky Kej. In 2019, while living and studying in New Delhi, India under UNHCR protection, Mehran performed with the Kolkata Youth Orchestra at the Alliance Francaise.",
    ],
    trailingBlankLine: true,
  },
  {
    id: "sohail",
    name: "Sohail Karimi",
    instrument: "Tabla",
    href: "/bio-sohailkarimi",
    photo: "/images/member-sohail.jpeg",
    photoWidth: 2048,
    photoHeight: 1460,
    bioName: "Sohail Karimi",
    bio: [
      "Sohail Karimi was born and raised in the cultural city of Herat, and has more than 15 years of experience performing tabla with some of the most notable artists, including Ahmad Fanoos as a duo. As a former translator for the American troops, Afghanistan was not a safe place for him. Therefore, at 19, he immigrated and lived in Austria for almost four years before embarking on his journey to the States in 2018.",
      "He studied tabla with Ustad Ghafoori and Haider Khan Gorau. His dedication to the performing arts and ability to speak five languages has led him to be able to collaborate with individuals from different ethnic groups in the Bay Area, where he currently resides. Sohail has performed at the Patricia Reser Center for the Arts, Kirkland Performing Arts Center and Kravis Center for the Performing Arts with the Fanoos Ensemble.",
    ],
  },
];

export function getMember(id: string): Member {
  const m = MEMBERS.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown member: ${id}`);
  return m;
}
