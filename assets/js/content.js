/* ============================================================
   EDITABLE CONTENT — Renata's portfolio
   Edit this file to update location, video, CV, contact and projects.
   Anything marked TODO is waiting for confirmation.
   ============================================================ */
window.SITE = {
  name: "Renata María Martins Oliva",
  shortName: "Renata",
  location: "Vietnam", // current residence (confirmed by Renata)

  home: {
    titleLine1: "Art education",
    titleLine2: "for young learners",
    intro: "I’m Renata, an art educator based in Vietnam.",
    introSecondary: "Arts and English education",
    // Intro video (16:9). Leave src empty until the real file exists:
    // the play button only appears when a playable video is set.
    // Photo shown in the 16:9 frame while there is no video (set video.src to show a video instead)
    photo: { src: "assets/img/home-photo.jpg", position: "50% 22%", alt: "A group of young people and adults around a long table, placing coloured bottle caps on cardboard to build a mosaic" },
    video: {
      src: "",            // e.g. "assets/video/intro.mp4"
      poster: "",         // a frame from the video, e.g. "assets/video/intro-poster.jpg"
      captions: "",       // English captions, e.g. "assets/video/intro.en.vtt"
      title: "Introduction video"
    }
  },

  cv: {
    pdf: "assets/cv/Renata-Martins-Oliva-CV.pdf",
    // Profile text from the CV (typos corrected)
    profile: "Visual Arts teacher with experience in early childhood and elementary school, as well as with adolescents and adults with disabilities. I specialise in designing educational activities that promote creativity, participation and the holistic development of each student. I also teach English through art. I am currently pursuing a degree in Educational Management, strengthening my training in institutional and pedagogical practice.",
    // Titles, institutions and dates copied exactly from the English CV.
    teaching: [
      { dates: "2025 – 2026", role: "Visual Arts Teacher", place: "EP N° 2", location: "Tigre, Buenos Aires Province, Argentina", note: "Art teacher for fifth grade." },
      { dates: "2025 – 2026", role: "Visual Arts Teacher", place: "Master College", location: "Belgrano, Buenos Aires, Argentina", note: "Art teacher in early childhood education and across all primary school grades." },
      { dates: "2023 – 2026", role: "School Inclusion Support Professional", place: "S. M. de Luján – Andalican", location: "Belgrano, Buenos Aires, Argentina", note: "Support for school inclusion in primary education." },
      { dates: "2023 – 2024", role: "Teacher, Support Educator and Workshop Facilitator", place: "Lumos Day Centre", location: "Parque Chacabuco, Buenos Aires, Argentina", note: "Workshops for adolescents and adults." },
      { dates: "2022 – 2024", role: "Teacher and Support Educator", place: "Un Lugar Day Centre and Residential Home", location: "Don Torcuato, Buenos Aires Province, Argentina", note: "Art workshops for adults." },
      { dates: "2021", role: "Art Teacher", place: "Colegio Manuel Belgrano", location: "Villa Martelli, Buenos Aires Province, Argentina", note: "Art teacher for the first cycle of primary education." }
    ],
    education: [
      { dates: "2025 – Present", title: "Bachelor’s degree in Educational Management", place: "Universidad Nacional de Tres de Febrero", note: "In progress." },
      { dates: "2019 – 2024", title: "Teaching Qualification in Visual Arts", place: "Instituto Superior de Formación Artística “Manuel Belgrano”", note: "Tertiary-level teacher education programme." }
    ],
    training: [
      { title: "Teacher Training Seminar in Education through Art", place: "IMEPA" },
      { title: "Diploma in Comprehensive Sexuality Education", place: "UNSAM" },
      { title: "University Extension Course: Legal and Social Aspects of Disability", place: "UBA, Faculty of Philosophy and Letters" },
      { title: "Photography Training (two-year technical programme)", place: "Escuela N° 31 Quinquela Martín" },
      { title: "Muralism Seminar", place: "Marcelo Carpita" },
      { title: "School Integration and Inclusion Course", place: "Centro PsicoSocial Argentino" },
      { title: "Comprehensive Sexuality Education and Disability", place: "Redprodis" }
    ],
    languages: [
      { language: "Spanish", level: "Native" },
      { language: "English", level: "Advanced" }
    ]
  },

  contact: {
    email: "renatamar.edu@gmail.com",   // chosen by Renata for the website
    linkedin: "https://www.linkedin.com/in/renata-martins-0b7376190/",
    whatsapp: "https://wa.me/5491150963168",
    // LINE (most used in Vietnam). When Renata has her LINE ID, add the add-friend link here,
    // e.g. "https://line.me/ti/p/~YOUR_LINE_ID", and the card becomes a direct link.
    line: "",
    linePhone: "+54 9 11 5096 3168"   // shown while there is no LINE link
  },

  // Teaching projects. Each one gets its own page: project.html?p=<slug>
  // images: { src, alt, caption, w, h }  — keep original proportions.
  // Sections of the Work page. Each project points to one of these with `group`.
  // `moments` are extra photos with the group (shown at the end of the section).
  groups: [
    { id: "kindergarten", title: "Kindergarten", card: { src: "assets/img/projects/leaves-1-sm.jpg", alt: "Young children painting leaves at a table" }, intro: "Art classes with young children: paint, natural materials and big shared surfaces." },
    { id: "elementary", title: "Elementary school", card: { src: "assets/img/projects/masks-3-sm.jpg", alt: "A child holding a painted jaguar mask" }, intro: "Art classes in elementary school, where children design and make their own pieces." },
    { id: "adults", title: "Adults with disabilities", card: { src: "assets/img/projects/adults-cover-1.jpg", alt: "A group sorting coloured bottle caps for a mosaic" }, intro: "Art workshops in day centres for adults with disabilities, where everyone works on their own piece or on a shared one.",
      covers: [
        { src: "assets/img/projects/adults-cover-1.jpg", w: 720, h: 720, alt: "A group around a long table sorting coloured bottle caps into a mosaic on cardboard, one making a peace sign", caption: "Sorting bottle caps by colour for a group mosaic." },
        { src: "assets/img/projects/adults-cover-2.jpg", w: 960, h: 1280, alt: "A group posing in front of a painted column with a globe, a palette, a flower and the words 'con arte transformamos'", caption: "In front of a mural that reads “con arte transformamos” (with art, we transform)." }
      ],
      moments: [
        { src: "assets/img/projects/with-2.jpg", w: 960, h: 1280, alt: "Renata smiling with a participant wearing an Argentina football shirt, both with painted faces", caption: "Celebrating together, faces painted." },
        { src: "assets/img/projects/with-9.jpg", w: 622, h: 622, alt: "Renata and a participant outdoors in a sunny courtyard during an activity", caption: "An outdoor activity in the courtyard." },
        { src: "assets/img/projects/with-3.jpg", w: 960, h: 1280, alt: "Renata and a smiling participant in a colourful hat outdoors", caption: "A break outside." },
        { src: "assets/img/projects/with-4.jpg", w: 960, h: 1280, alt: "Renata sitting next to a participant on a bench", caption: "Time to talk between activities." },
        { src: "assets/img/projects/with-6.jpg", w: 960, h: 1280, alt: "Renata and a participant in a paint-stained work coat, heads together, in front of a painted mural", caption: "In front of the workshop's painted wall." },
        { src: "assets/img/projects/with-7.jpg", w: 960, h: 1280, alt: "Renata and a participant giving a thumbs up at the workshop table", caption: "Thumbs up at the workshop table." },
        { src: "assets/img/projects/with-5.jpg", w: 960, h: 1280, alt: "Renata and a participant smiling close together in front of a colourful mural", caption: "Together in front of a mural." },
        { src: "assets/img/projects/with-8.jpg", w: 960, h: 1280, alt: "Renata smiling next to a man in a work apron in the art room", caption: "In the art room." }
      ] }
  ],

  projects: [
    {
      slug: "leaf-printing",
      group: "kindergarten",
      title: "Printing with autumn leaves",
      summary: "Young children brushed paint onto fallen leaves and pressed them onto paper to print their shapes and veins.",
      age: "Kindergarten",
      context: "Kindergarten class",
      materials: "Fallen leaves, paint, brushes, paper",
      proposed: "Real leaves, small bowls of paint in a few colours and large sheets of paper, shared between pairs of children at the table.",
      studentsDid: "The children painted the leaves, pressed them face down on the paper and lifted them to see the print. Some went on to paint the leaf itself or the paper around it.",
      observe: "Each sheet mixes complete leaf prints with brush marks and colour tests, so you can follow how each child tried the technique in their own way.",
      cover: { src: "assets/img/projects/leaves-1-sm.jpg", alt: "Overhead view of young children at a table, brushing purple, blue and pink paint onto leaves laid on white paper", w: 800, h: 431 },
      images: [
        { src: "assets/img/projects/leaves-1.jpg", w: 1280, h: 690, stage: "Process", alt: "Overhead view of children in checked smocks painting leaves with brushes, with bowls of paint between them", caption: "Painting the leaves before printing." },
        { src: "assets/img/projects/leaves-2.jpg", w: 1280, h: 550, stage: "Results", alt: "Sheets of paper covered in pink, green and purple leaf prints, with painted leaves and paint bowls on the table", caption: "Leaf prints in pink, green and purple." }
      ]
    },
    {
      slug: "paper-roll-drawing",
      group: "kindergarten",
      title: "Drawing together on a long paper roll",
      summary: "A group of children drew side by side on one long strip of kraft paper laid out on the floor, adding cut-outs from magazines and leaflets.",
      age: "Kindergarten",
      materials: "Kraft paper roll, markers, magazines and leaflets, scissors, glue",
      proposed: "One long sheet of paper on the floor instead of individual sheets, with markers and printed images to cut out.",
      studentsDid: "The children sat around the paper and drew suns, plants, faces and patterns, some working alone and some next to each other, and chose images to cut and stick.",
      observe: "Several drawings growing on the same surface, and children moving around the paper to find their own space on it.",
      cover: { src: "assets/img/projects/roll-1-sm.jpg", alt: "A long strip of brown paper on the floor covered in green marker drawings of suns, plants and faces, with magazine cut-outs nearby", w: 800, h: 471 },
      images: [
        { src: "assets/img/projects/roll-1.jpg", w: 900, h: 530, stage: "Process", alt: "Children kneeling around a long brown paper roll on a tiled floor, drawing with markers next to scattered magazine pages", caption: "Drawings and cut-outs spreading along the paper." }
      ]
    },
    {
      slug: "animal-masks",
      group: "elementary",
      title: "Animal masks on sticks",
      summary: "Elementary school children designed and coloured their own animal masks in cardboard, mounted them on sticks and used them to play in class.",
      age: "Elementary school",
      context: "Elementary school class",
      materials: "Cardboard, markers, coloured pencils, paint, sticks",
      proposed: "Making a mask of an animal of their choice, cut from cardboard and held on a stick.",
      studentsDid: "Each child chose an animal — cats, rabbits, a tiger, a fox, a jaguar — drew its face and coloured it. Then they held the masks up and played their animals in the classroom.",
      observe: "Very different solutions for the same idea: some masks are fully coloured with patterns, others keep the cardboard showing and add only a few details.",
      cover: { src: "assets/img/projects/masks-3-sm.jpg", alt: "A child in a school uniform holding an orange jaguar mask with a long red tongue in front of their face", w: 360, h: 800 },
      images: [
        { src: "assets/img/projects/masks-1.jpg", w: 345, h: 270, stage: "Results", alt: "A group of children holding cardboard rabbit, cat and fox masks in front of their faces", caption: "Rabbits, cats and foxes, each one different." },
        { src: "assets/img/projects/masks-2.jpg", w: 576, h: 950, stage: "In use", alt: "One child holding a mask coloured with blue and green patterns while another crawls on the floor wearing a fox mask", caption: "Playing with the masks in the classroom." },
        { src: "assets/img/projects/masks-3.jpg", w: 576, h: 1280, stage: "Results", alt: "A child holding an orange jaguar mask with black spots and a red tongue", caption: "A jaguar mask with painted spots." }
      ]
    },
    {
      slug: "meeting-artists",
      group: "elementary",
      title: "Meeting artists",
      summary: "Short presentations that introduce one artist at a time: Fernando Botero, Grete Stern, Abel Rodríguez and Romare Bearden, plus an under-the-sea presentation with illustrators Isol and Fátima Ordinola.",
      age: "Elementary school",
      materials: "Slide presentations (in Spanish), reproductions of artworks",
      proposed: "Getting to know one artist at a time: where they came from, a short biography, a selection of works to look at closely together and a quote to talk about.",
      observe: "Four very different ways of making images: Botero’s full, rounded figures in painting and sculpture, Grete Stern’s dream photomontages, Abel Rodríguez’s detailed drawings of the Amazon rainforest and Romare Bearden’s collages of everyday life. “Under the sea” starts from real deep-sea creatures filmed by CONICET researchers and moves on to how two illustrators draw the sea.",
      cover: { src: "assets/img/projects/artists-cover.jpg", w: 720, h: 533, alt: "Comic strip by Quino: a small child holding a pencil next to a wall full of drawings says, “Isn’t it amazing everything a pencil can have inside?”" },
      coverCredit: "Comic strip © Quino",
      galleryTitle: "From the presentations",
      images: [
        { src: "assets/img/projects/artists-botero-1.jpg", w: 1280, h: 720, stage: "Fernando Botero", alt: "Title slide: Fernando Botero, Colombia, 1932–2023, with a portrait of the artist and his version of the Mona Lisa", caption: "Colombia, 1932–2023." },
        { src: "assets/img/projects/artists-botero-2.jpg", w: 1280, h: 720, stage: "Fernando Botero", alt: "Slide with three Botero paintings: dancers at the bar, a sewing workshop and a man taking a siesta", caption: "Looking at his paintings together." },
        { src: "assets/img/projects/artists-stern-1.jpg", w: 1280, h: 720, stage: "Grete Stern", alt: "Title slide: Grete Stern, Los sueños, photomontage, Germany–Argentina, 1904–1999, with a photomontage of a woman facing a mirror", caption: "“Los sueños” (Dreams), photomontage. Germany–Argentina, 1904–1999." },
        { src: "assets/img/projects/artists-stern-2.jpg", w: 1280, h: 720, stage: "Grete Stern", alt: "Slide with a black and white photomontage of a woman pulling a huge rock with a rope", caption: "One of her dream photomontages." },
        { src: "assets/img/projects/artists-rodriguez-1.jpg", w: 1280, h: 720, stage: "Abel Rodríguez", alt: "Title slide: Abel Rodríguez, Amazon ecosystem, Colombia, 1941–2025, with a portrait of the artist", caption: "The Amazon ecosystem. Colombia, 1941–2025." },
        { src: "assets/img/projects/artists-rodriguez-2.jpg", w: 1280, h: 720, stage: "Abel Rodríguez", alt: "Slide with a long, detailed drawing of the rainforest with trees and animals", caption: "His drawings of the rainforest, tree by tree." },
        { src: "assets/img/projects/artists-bearden-1.jpg", w: 1280, h: 720, stage: "Romare Bearden", alt: "Title slide: Romare Bearden, United States, 1911–1988, with a portrait of the artist and one of his collages", caption: "United States, 1911–1988." },
        { src: "assets/img/projects/artists-bearden-2.jpg", w: 1280, h: 720, stage: "Romare Bearden", alt: "Slide with Bearden's collage Outside Refrain, 1979, showing jazz musicians in bright colours", caption: "“Outside Refrain”, 1979: jazz musicians in collage." },
        { src: "assets/img/projects/artists-sea-1.jpg", w: 1280, h: 720, stage: "Under the sea", alt: "Title slide: Debajo del mar, Investigación Conicet, with an illustration of a small blue creature", caption: "“Debajo del mar” (Under the sea), starting from CONICET deep-sea research." },
        { src: "assets/img/projects/artists-sea-2.jpg", w: 1280, h: 720, stage: "Under the sea", alt: "Photograph of a transparent glass octopus floating in dark blue water", caption: "Real creatures first: a glass octopus filmed in the deep sea." },
        { src: "assets/img/projects/artists-sea-3.jpg", w: 1280, h: 720, stage: "Isol", alt: "Slide about Argentine illustrator Isol, with her portrait and a short biography", caption: "Isol, Argentine illustrator and author of picture books." },
        { src: "assets/img/projects/artists-sea-4.jpg", w: 1280, h: 720, stage: "Fátima Ordinola", alt: "Slide about Peruvian illustrator Fátima Ordinola, with her portrait and one of her sea illustrations", caption: "Fátima Ordinola, Peruvian illustrator who studied in Argentina." }
      ]
    },
    {
      slug: "painted-trays",
      group: "adults",
      title: "Painting wooden trays and boxes",
      summary: "Adults in a day centre workshop sanded, primed and decorated wooden trays, boxes and small pieces with acrylic paint.",
      age: "Adults with disabilities",
      context: "Day centre art workshop",
      materials: "Wooden trays and boxes, sandpaper, acrylic paint, brushes",
      proposed: "Turning plain wooden objects into decorated pieces, step by step: sanding, a base coat, then drawing and painting a design.",
      studentsDid: "Participants worked on their own piece at a shared table, each at a different stage: one applying a white base coat, another filling in a drawn butterfly, others painting small shapes one by one.",
      observe: "The whole sequence on one table — sanding, priming, outlining and colour — and one-to-one support where someone needed it.",
      cover: { src: "assets/img/projects/trays-1-sm.jpg", alt: "A hand painting an orange butterfly with purple and green wings on the base of a grey wooden tray", w: 600, h: 800 },
      images: [
        { src: "assets/img/projects/trays-2.jpg", w: 960, h: 520, stage: "Process", alt: "A round table with a purple tray being primed white, a turquoise box being decorated and an orange tray with a painted design", caption: "Different pieces at different stages on the same table." },
        { src: "assets/img/projects/trays-1.jpg", w: 960, h: 1280, stage: "Process", alt: "Close-up of a hand painting a butterfly inside a grey tray, with jars of acrylic paint nearby", caption: "Filling in a butterfly drawn on the tray." },
        { src: "assets/img/projects/trays-3.jpg", w: 580, h: 290, stage: "Support", alt: "Two pairs of hands at a dark table: one holding a brush to show a stroke on a small painted piece, the other resting beside it", caption: "Working together on a small painted piece." },
        { src: "assets/img/projects/trays-4.jpg", w: 700, h: 510, stage: "Process", alt: "Small white cut-out shapes laid in rows on a table while a participant paints them one by one", caption: "Painting small pieces one at a time." },
        { src: "assets/img/projects/trays-5.jpg", w: 610, h: 355, stage: "Process", alt: "A participant painting a terracotta-coloured wooden box next to jars of paint and a green box", caption: "Painting a wooden box." },
        { src: "assets/img/projects/with-1.jpg", w: 960, h: 1280, stage: "Support", alt: "Renata leaning over the table to guide a participant who is painting a small piece", caption: "Working side by side with a participant." },
        { src: "assets/img/projects/trays-7.jpg", w: 1280, h: 960, stage: "Process", alt: "A long table of participants painting wooden boxes and drawing, with jars of paint between them", caption: "The whole group at work." },
        { src: "assets/img/projects/trays-6.jpg", w: 1280, h: 960, stage: "Process", alt: "Participants around a table painting trays and boxes while a colleague holds up a primed board", caption: "Painting and priming around one table." }
      ]
    },
    {
      slug: "group-panels",
      group: "adults",
      title: "Large painted panels and banners",
      summary: "Adults in a day centre painted large panels outdoors and lettered a long banner together, each person working on part of one shared piece.",
      age: "Adults with disabilities",
      context: "Day centre art workshop",
      materials: "Large boards, paint, brushes, coloured paper",
      proposed: "Shared large-format pieces, where everyone contributes to the same panel or banner.",
      studentsDid: "Participants painted figures, flames and lettering on boards propped against an outside wall, and cut and painted letters and borders for a banner indoors.",
      observe: "Working at full body scale, standing or seated, with the result displayed where everyone could see it.",
      cover: { src: "assets/img/projects/panels-1-sm.jpg", alt: "Two large painted boards against a brick wall, one with colourful figures and flames and one with red lettering, with participants painting them", w: 800, h: 551 },
      images: [
        { src: "assets/img/projects/panels-1.jpg", w: 1060, h: 730, stage: "Process", alt: "Participants painting large blue boards outdoors, one standing to paint red lettering and one seated", caption: "Painting the panels outdoors." },
        { src: "assets/img/projects/panels-2.jpg", w: 580, h: 400, stage: "Process", alt: "A long banner on a table with large cut-out blue and purple letters and a wavy painted border", caption: "Lettering and borders for a shared banner." },
        { src: "assets/img/projects/panels-4.jpg", w: 960, h: 1280, stage: "Process", alt: "Participants seated around a table working on a pastel banner with large letters", caption: "Working on the banner as a group." }
      ]
    }
  ]
};
