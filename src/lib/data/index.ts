export interface Program {
  id: string;
  image: string;
  title: string;
  slug: string;
  summary: string;
  category: "Education" | "Mentorship" | "Skills" | "Community" | "Scholarships";
  status: "Active" | "Planned" | "Community Initiative";
  challenge: string[];
  objective: string;
  whoItServes: string;
  locations: string[];
  outputs: { label: string; value: string }[];
  activities: { title: string; description: string }[];
  expectedOutcomes: string;
  gallery: string[];
}

export const programs: Program[] = [
  {
    id: "p1",
    image: "/images/programmes/card-education.jpeg",
    title: "Islah Academy",
    slug: "education",

    summary:
      "A structured full-day learning environment providing education, guidance and Tarbiyah closer to home.",

    category: "Education",
    status: "Active",

    challenge: [
      "Many students in nearby villages have limited access to experienced subject teachers, regular academic guidance, mentoring and a structured place to study.",
      "Better educational opportunities are often concentrated in towns and larger centres, but sending a child away from home can involve hostel, food, travel and other living expenses that many families cannot easily afford.",
      "We believe a student should not miss out on a good educational environment simply because the family cannot afford hostel or residential-school expenses."
    ],

    objective:
      "To provide students with an affordable and structured learning environment close to home, combining academic education, supervised self-study, regular monitoring, Tarbiyah, mentoring and guidance.",

    whoItServes:
      "School students from nearby village communities who need stronger academic support, regular study supervision, guidance and a better daily learning environment.",

    locations: [
      "Masum Complex, New Hat Laucha",
      "Bahadurganj, Kishanganj, Bihar"
    ],

    outputs: [
      { label: "Current Students", value: "Around 35" },
      { label: "Teachers", value: "4" }
    ],

    activities: [
      {
        title: "Structured Full-Day Learning",
        description:
          "Students spend the day in a structured environment that includes academic classes, supervised self-study, revision, board preparation, doubt solving and regular study routines."
      },
      {
        title: "Academic Monitoring & Support",
        description:
          "Teachers regularly observe students' progress, study habits and learning difficulties, while providing offline and online support according to available teaching resources."
      },
      {
        title: "Tarbiyah, Mentorship & Exposure",
        description:
          "Alongside academics, students receive Tarbiyah, character guidance, mentoring and opportunities to interact with educators and professionals."
      }
    ],

    expectedOutcomes:
      "The Academy aims to help students develop stronger academic foundations, better study habits, greater discipline, improved examination readiness, good character and wider awareness of educational opportunities while remaining connected to their families.",

    gallery: [
      "/images/programmes/edu-gal-02.PNG",
      "/images/programmes/card-education.png",
      "/images/programmes/edu-gal-01.png",
      "/images/programmes/edu-gal-03.png"
    ]
  },

  {
    id: "p2",
    image: "/images/programmes/card-mentoring.png",
    title: "Student Mentorship Initiative",
    slug: "mentorship",

    summary:
      "Connecting students with teachers, professionals and mentors who can guide them beyond the classroom.",

    category: "Mentorship",
    status: "Active",

    challenge: [
      "Students from village communities may have limited opportunities to interact with professionals, experienced educators, university students and people working in different fields.",
      "Along with academic teaching, students often need guidance on study habits, board-exam preparation, career choices, educational opportunities, discipline and decision-making."
    ],

    objective:
      "To connect students with teachers, professionals, alumni and mentors who can share practical experience and provide academic, educational and career guidance.",

    whoItServes:
      "Students who can benefit from academic guidance, board-exam support, career awareness, mentoring and exposure to opportunities beyond their immediate surroundings.",

    locations: [
      "Islah Academy, New Hat Laucha",
      "Online"
    ],

    outputs: [
      { label: "Mode", value: "Online & Offline" },
      { label: "Focus", value: "Student Guidance" }
    ],

    activities: [
      {
        title: "Student Interaction Sessions",
        description:
          "Teachers, professionals, alumni and experienced individuals interact with students and share practical lessons from their educational and professional journeys."
      },
      {
        title: "Academic & Career Guidance",
        description:
          "Sessions may cover board preparation, study planning, educational opportunities, career awareness, discipline, time management and decision-making."
      },
      {
        title: "Exposure to Opportunities",
        description:
          "Students are introduced to educational pathways, institutions, examinations, careers and experiences that may not be widely known in their immediate surroundings."
      }
    ],

    expectedOutcomes:
      "The initiative aims to help students develop clearer academic direction, stronger study habits, greater confidence in seeking guidance and better awareness of future educational and career opportunities.",

    gallery: [
      "/images/programmes/card-mentoring.png",
      "/images/programmes/featured.jpeg",
      "/images/programmes/card-community.png"
    ]
  },

  {
    id: "p3",
    image: "/images/programmes/card-resources.jpeg",
    title: "Digital Literacy & Skills",
    slug: "skills",

    summary:
      "Gradually building practical skills that can support students in education and future opportunities.",

    category: "Skills",
    status: "Planned",

    challenge: [
      "Students in village communities may have limited access to computers, digital learning tools, spoken-English practice and practical communication training.",
      "As education and future careers increasingly require digital and communication skills, students also need opportunities to develop abilities beyond their regular school syllabus."
    ],

    objective:
      "To progressively introduce practical learning opportunities in areas such as basic computer skills, digital literacy, spoken English, communication, study skills and career awareness as suitable resources and mentors become available.",

    whoItServes:
      "Students and young people who can benefit from practical skills alongside their academic education.",

    locations: [
      "Planned through Islah Academy, Bahadurganj"
    ],

    outputs: [
      { label: "Current Status", value: "Planned" },
      { label: "Approach", value: "Skill Development" }
    ],

    activities: [
      {
        title: "Basic Digital Skills",
        description:
          "The Foundation aims to introduce students to basic computer use, digital tools and responsible use of technology as resources become available."
      },
      {
        title: "Communication Development",
        description:
          "Planned activities may include spoken English, communication, public speaking and opportunities for students to express their ideas more confidently."
      },
      {
        title: "Practical & Career Skills",
        description:
          "Study skills, time management, problem solving, career awareness and other practical abilities may be introduced progressively with the help of suitable mentors."
      }
    ],

    expectedOutcomes:
      "The Foundation aims to help students gradually develop greater confidence in using technology, communicating effectively and preparing for further education and future opportunities.",

    gallery: [
      "/images/programmes/card-resources.jpeg",
      "/images/programmes/card-community.png",
      "/images/programmes/featured.jpeg"
    ]
  },

  {
    id: "p4",
    image: "/images/programmes/card-community.png",
    title: "Community Development",
    slug: "community",

    summary:
      "Encouraging families, teachers, professionals and volunteers to participate in student and community development.",

    category: "Community",
    status: "Community Initiative",

    challenge: [
      "A strong educational environment cannot be built by teachers alone. Students also benefit when families, professionals, volunteers and community members participate in their development.",
      "Many people are willing to contribute time, knowledge or resources but may not know how their experience can be used meaningfully for students."
    ],

    objective:
      "To encourage parents, teachers, professionals, volunteers and well-wishers to participate in education, mentoring and other meaningful community-based activities.",

    whoItServes:
      "Students, families and community members connected with Islah Foundation and its educational activities.",

    locations: [
      "Bahadurganj",
      "Kishanganj District"
    ],

    outputs: [
      { label: "Main Focus", value: "Education" },
      { label: "Approach", value: "Community Participation" }
    ],

    activities: [
      {
        title: "Community Participation",
        description:
          "Parents, teachers, members and well-wishers are encouraged to remain involved in the educational development of students."
      },
      {
        title: "Volunteer Engagement",
        description:
          "People may contribute through teaching, mentoring, professional guidance, educational resources, technology support or other useful expertise."
      },
      {
        title: "Student & Community Activities",
        description:
          "The Foundation may organise educational, student-development, awareness and community activities according to local needs and available resources."
      }
    ],

    expectedOutcomes:
      "The Foundation aims to build stronger cooperation between students, families, teachers, volunteers and supporters so that educational development becomes a shared community responsibility.",

    gallery: [
      "/images/programmes/card-community.png",
      "/images/programmes/featured.jpeg",
      "/images/programmes/card-mentoring.png"
    ]
  },

  {
    id: "p5",
    image: "/images/programmes/card-resources.jpeg",
    title: "Scholarships & Learning Resources",
    slug: "scholarships",

    summary:
      "Supporting students with learning resources and educational assistance according to need and available support.",

    category: "Scholarships",
    status: "Community Initiative",

    challenge: [
      "For some families, educational expenses such as books, study materials, examination preparation and other learning resources can become difficult to manage.",
      "Financial limitations should not unnecessarily prevent a capable student from accessing useful educational support."
    ],

    objective:
      "To help reduce financial barriers to education by supporting students with books, study materials, academic resources and other suitable educational assistance where possible.",

    whoItServes:
      "Students who may need additional educational support because of financial or resource limitations.",

    locations: [
      "Kishanganj District"
    ],

    outputs: [
      { label: "Support Type", value: "Need-Based" },
      { label: "Focus", value: "Educational Support" }
    ],

    activities: [
      {
        title: "Understanding Student Needs",
        description:
          "Educational needs may be identified through interaction with students, families and teachers before available support is considered."
      },
      {
        title: "Learning Resources",
        description:
          "Depending on available resources, support may include books, study materials and other items that directly contribute to a student's education."
      },
      {
        title: "Educational Assistance",
        description:
          "Where appropriate and resources permit, the Foundation may consider additional educational support according to the student's situation and genuine need."
      }
    ],

    expectedOutcomes:
      "The aim is to reduce avoidable resource-related barriers and help students continue their education with access to the basic learning support they need.",

    gallery: [
      "/images/programmes/card-resources.jpeg",
      "/images/programmes/featured.jpeg",
      "/images/programmes/card-community.png"
    ]
  }
];

export interface ImpactStat {
  id: string;
  value: number;
  unit: string;
  description: string;
  isVisible: boolean;
}

export const impactStats: ImpactStat[] = [
  {
    id: "stat1",
    value: 35,
    unit: "",
    description: "Current Students — Approx.",
    isVisible: true
  },
  {
    id: "stat2",
    value: 4,
    unit: "",
    description: "Teachers",
    isVisible: true
  },
  {
    id: "stat3",
    value: 8,
    unit: "",
    description: "Class 10 Students — Approx.",
    isVisible: true
  },
  {
    id: "stat4",
    value: 10,
    unit: "+",
    description: "Surrounding Villages within Reach",
    isVisible: true
  }
];

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export const boardMembers: BoardMember[] = [
  {
    id: "b1",
    name: "Md. Niyaz Asghar",
    role: "Founder, Settlor, Managing Trustee & President",
    bio:
      "Provides overall leadership and supports the educational direction and development of Islah Foundation.",
    image: "/images/team/trustee-1.png"
  },
  {
    id: "b2",
    name: "Md. Mashkoor Zaidi",
    role: "Secretary",
    bio:
      "Supports the Foundation's administration, coordination, community communication and educational activities.",
    image: "/images/team/trustee-2.jpg"
  },
  {
    id: "b3",
    name: "Ms. Chameli Begum",
    role: "Treasurer",
    bio:
      "Supports financial record-keeping and the responsible handling of Foundation resources.",
    image: "/images/team/trustee-3.png"
  },
  {
    id: "b4",
    name: "Md. Asadulla Wakil",
    role: "Trustee",
    bio:
      "Supports the Foundation's educational work, community coordination and institutional development.",
    image: "/images/team/trustee-5.jpg"
  },
  {
    id: "b5",
    name: "Karim Iqbal Saquib",
    role: "Trustee",
    bio:
      "Supports student mentoring, guidance and educational development activities.",
    image: "/images/team/trustee-5.png"
  }
];

export interface Story {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  slug: string;
  image: string;
  context?: string;
  intervention?: string;
  outcome?: string;
}

export const stories: Story[] = [
  {
    id: "s1",
    title: "Guiding students for board exam preparation",

    summary:
      "A student interaction session focused on study habits, discipline and making better use of the learning opportunities available at Islah Academy.",

    category: "Mentorship",
    date: "18 Oct 2026",

    slug: "building-confidence-mentoring",

    image: "/images/stories/story-1.png",

    context:
      "Students preparing for board examinations need more than subject teaching. They also need guidance on study planning, consistency, discipline and how to use the support available to them effectively.",

    intervention:
      "Islah Academy organised an online interaction session with Muntazir Rafi Alam, Operations Officer at HPCL and JNV Kishanganj alumnus, focusing on making the best use of the Academy's facilities for board-exam preparation.",

    outcome:
      "Students participated actively and received practical guidance on study habits, preparation strategy and maintaining a disciplined approach towards their examinations."
  },

  {
    id: "s2",
    title: "Strengthening foundations for board exam preparation",

    summary:
      "Structured academic support helps students strengthen earlier concepts while preparing for higher classes and board examinations.",

    category: "Education Support",
    date: "2026",

    slug: "impact-learning-kits",

    image: "/images/stories/story-2.png",

    context:
      "Students may sometimes reach higher classes with gaps in important concepts from earlier years. These gaps can make advanced subjects and board preparation more difficult.",

    intervention:
      "Teachers at Islah Academy provide additional explanation, supervised study, revision, doubt solving and regular academic guidance to help students strengthen important concepts.",

    outcome:
      "The aim is to help students build stronger academic foundations, improve consistency and approach their examinations with better preparation and understanding."
  },

  {
    id: "s3",
    title: "Connecting students with learning beyond the local area",

    summary:
      "Online teaching and mentoring help students interact with teachers and professionals who may not be available locally.",

    category: "Digital Learning",
    date: "2026",

    slug: "digital-literacy-pilot",

    image: "/images/stories/story-3.jpg",

    context:
      "One of the challenges in the local area is the limited availability of experienced subject teachers, specialists and mentors in every field.",

    intervention:
      "Islah Academy is gradually using online classes and virtual interaction sessions alongside its physical classroom and local teaching environment.",

    outcome:
      "This approach aims to expand students' access to subject teachers, mentors, academic guidance and educational exposure beyond their immediate surroundings."
  }
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Local Teacher",
    role: "Community Partner",
    quote:
      "The structured learning environment gives students regular guidance and encourages them to remain more consistent with their studies."
  },
  {
    id: "t2",
    name: "Parent of Student",
    role: "Islah Academy",
    quote:
      "Having an educational environment close to home allows our children to receive regular guidance while continuing to stay with their families."
  },
  {
    id: "t3",
    name: "Volunteer Educator",
    role: "Islah Foundation",
    quote:
      "The Academy gives teachers and mentors an opportunity to share their knowledge and experience with students who can benefit from additional guidance."
  }
];

export interface Update {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  location: string;
  slug: string;
  image: string;
}

export const updates: Update[] = [
  {
    id: "u8",
    title: "Islah Academy Shifted to Laucha",

    summary:
      "Islah Academy moved from Chandargaon to Laucha, a more central location with the potential to connect students from approximately 10–15 surrounding villages.",

    category: "Notices",
    date: "15 Jul 2026",
    location: "New Hat Laucha, Bahadurganj",

    slug: "shifted-to-new-location",
    image: "/images/news/news-6.jpg"
  },

  {
    id: "u2",
    title: "Islah Foundation Registered as a Public Charitable Trust",

    summary:
      "Islah Foundation was formally registered as a Public Charitable Trust on 14 July 2026 at the Sub-Registry Office, Bahadurganj, Bihar.",

    category: "Notices",
    date: "14 Jul 2026",
    location: "Bahadurganj, Bihar",

    slug: "trust-registration-approved",
    image: "/images/news/news-5.png"
  },

  {
    id: "u7",
    title: "Second Foundation Day Programme",

    summary:
      "The Foundation marked another year of educational work and recognised the contribution of students, teachers, members, volunteers and supporters.",

    category: "Events",
    date: "31 May 2026",
    location: "Chandargaon",

    slug: "foundation-day-2026",
    image: "/images/news/news-4.jpg"
  },

  {
    id: "u6",
    title: "Children's Day Programme",

    summary:
      "Students participated in a special programme with educational and student-development activities organised on the occasion of Children's Day.",

    category: "Events",
    date: "14 Nov 2025",
    location: "Chandargaon",

    slug: "childrens-day-2025",
    image: "/images/news/news-3.png"
  },

  {
    id: "u5",
    title: "Foundation Day Programme",

    summary:
      "Students, teachers and members came together to reflect on the Foundation's educational journey and its continued development.",

    category: "Events",
    date: "04 Apr 2025",
    location: "Chandargaon",

    slug: "foundation-day-2025",
    image: "/images/news/news-2.png"
  },

  {
    id: "u4",
    title: "Beginning of Islah Foundation's Educational Work",

    summary:
      "Islah Foundation began its educational work in Chandargaon on 1 January 2024 with approximately 20 students and two teachers.",

    category: "Events",
    date: "01 Jan 2024",
    location: "Chandargaon",

    slug: "first-day-islah",
    image: "/images/news/news-1.png"
  }
];