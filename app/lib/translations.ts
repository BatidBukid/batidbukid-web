export type Lang = "en" | "tl";

export const translations = {
  en: {
    nav: {
      home: "Home",
      community: "Community",
      howItWorks: "How It Works",
      knowledge: "Knowledge",
      about: "About Us",
      translateLabel: "Translate website",
      translateBtn: "Translate",
      donate: "Donate",
      openNav: "Open navigation",
      closeNav: "Close navigation",
      english: "English",
      filipino: "Filipino",
      chooseLanguage: "Choose language",
    },
    hero: {
      line1: "Connecting Farmers.",
      line2: "Growing Opportunities.",
      p1: "From the hands that grow our food to the markets that bring it to people, BatidBukid helps farmers, suppliers, and buyers create meaningful connections.",
      p2: "We're building more accessible opportunities for the agricultural community.",
      ctaPrimary: "Explore BatidBukid",
      ctaSecondary: "Meet SULONG-TECH",
    },
    community: {
      headingLead: "Bringing the",
      headingAccent: "Agricultural Community",
      headingStrong: "Closer Together",
      p1: "Agriculture plays an important role in our communities, but connecting producers with buyers and market opportunities can still be challenging.",
      p2Before: "",
      p2Strong: "BatidBukid",
      p2After:
        " aims to make these connections easier by helping farmers and agricultural suppliers showcase produce, discover opportunities, and meet potential buyers.",
      p3: "Better connections can create better opportunities for everyone involved in agriculture.",
    },
    whatWeDo: {
      eyebrow: "WHAT WE DO",
      headingLead: "Making Agricultural",
      headingAccent: "Connections Easier",
      lead: "BatidBukid focuses on improving how farmers, suppliers, and buyers connect through a more accessible and organized platform.",
      features: [
        {
          icon: "handshake" as const,
          title: "Market Opportunities",
          text: "Helping farmers discover potential buyers and new opportunities to bring their produce to the market.",
        },
        {
          icon: "package" as const,
          title: "Supplier Visibility",
          text: "Providing farmers, cooperatives, and agricultural suppliers with a platform to showcase their available agricultural products.",
        },
        {
          icon: "basket" as const,
          title: "Buyer Connections",
          text: "Making it easier for commercial and institutional buyers to discover agricultural suppliers and available produce.",
        },
        {
          icon: "book" as const,
          title: "Agricultural Information",
          text: "Providing useful agricultural information to help farmers stay informed about crops, planting seasons, and market-related opportunities.",
        },
      ],
    },
    participants: {
      eyebrow: "WHO WE SERVE",
      headingLead: "Built for the",
      headingAccent: "Agricultural Community",
      lead: "BatidBukid is designed to serve different participants across the agricultural supply chain.",
      items: [
        {
          icon: "sprout" as const,
          title: "Farmers",
          text: "A platform to showcase available produce, discover market opportunities, and connect with potential buyers.",
        },
        {
          icon: "users" as const,
          title: "Cooperatives and Farmer Organizations",
          text: "An opportunity to improve member visibility and coordinate agricultural supply.",
        },
        {
          icon: "tractor" as const,
          title: "Agricultural Suppliers",
          text: "A space to present available agricultural products and connect with potential customers.",
        },
        {
          icon: "building" as const,
          title: "Commercial and Institutional Buyers",
          text: "A way to discover local suppliers and explore potential sourcing opportunities.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "HOW IT WORKS",
      headingLead: "From Farm to Market,",
      headingAccent: "Made More Connected.",
      steps: [
        {
          title: "Showcase Your Produce",
          text: "Create visibility for your available agricultural products.",
        },
        {
          title: "Discover Opportunities",
          text: "Find market needs and potential buyers suited to your produce.",
        },
        {
          title: "Connect and Coordinate",
          text: "Build direct conversations and coordinate supply with buyers.",
        },
        {
          title: "Bring Produce to Market",
          text: "Through these connections, BatidBukid aims to help agricultural products reach more potential markets.",
        },
      ],
    },
    knowledge: {
      eyebrow: "KNOWLEDGE BASE",
      headingLead: "Knowledge for a",
      headingAccent: "More Productive Farm",
      lead: "Agriculture is changing, and useful information can help farmers make better decisions.",
      intro:
        "BatidBukid aims to provide relevant agricultural information across different areas of farming.",
      categories: [
        {
          icon: "leaf" as const,
          title: "Crops and Vegetables",
          text: "Information about crops, growing conditions, and cultivation.",
        },
        {
          icon: "calendar" as const,
          title: "Planting Seasons",
          text: "Guidance on planting periods and seasonal considerations.",
        },
        {
          icon: "tractor" as const,
          title: "Agricultural Practices",
          text: "Useful knowledge for everyday farming.",
        },
        {
          icon: "beef" as const,
          title: "Livestock",
          text: "Information covering livestock production and management.",
        },
        {
          icon: "trend" as const,
          title: "Market Insights",
          text: "Information about agricultural demand and market opportunities.",
        },
      ],
    },
    footer: {
      description:
        "An agricultural platform connecting Filipino farmers with consumers and buyers through reliable agricultural knowledge, market opportunities, and access to quality local produce.",
      exploreHeading: "EXPLORE",
      community: "Community",
      whatWeDo: "What We Do",
      whoWeServe: "Who We Serve",
      howItWorks: "How It Works",
      knowledge: "Knowledge",
      orgHeading: "SULONG-TECH",
      aboutTeam: "About the Team",
      missionVision: "Mission & Vision",
      donations: "Donations (Coming Soon)",
      copyright: "© 2026 BatidBukid",
      tagline: "Smart Users Linking Opportunities Needing Growth",
    },
    sulong: {
      heroEyebrow: "About SULONG-TECH",
      heroLine1: "Moving Forward,",
      heroLine2: "Shaping the Future.",
      heroLead:
        "A team of young innovators bringing ideas to life through technology, collaboration, and meaningful solutions.",
      heroCta: "Support Our Initiative",
      acronymEyebrow: "What is SULONG",
      acronymHeading: "Technology that serves the land.",
      whoEyebrow: "Who Are We",
      whoP1:
        "is a team of young innovators driven by the desire to create technology-based solutions that address real-world challenges. We bring together different skills, ideas, and perspectives to develop projects that create meaningful opportunities and contribute to communities.",
      whoP2:
        "We believe that technology is more than just innovation. It is a way to connect people, solve problems, and make a difference.",
      purposeEyebrow: "What Guides Us",
      purposeHeading: "Our Purpose",
      purposeLead:
        "Our purpose keeps every idea grounded in a real need and every solution focused on lasting, shared progress.",
      missionTitle: "Mission",
      missionText:
        "To develop accessible and meaningful technology-driven solutions that address real needs, create opportunities, and empower communities. We turn practical insights into tools that people can understand, use, and sustain.",
      visionTitle: "Vision",
      visionText:
        "To become a team of innovators that creates lasting impact through technology, collaboration, and solutions that move communities forward. We envision progress that is inclusive, grounded, and shared.",
      valuesEyebrow: "How We Work",
      valuesHeading: "Our Core Values",
      valuesLead:
        "These values shape how we make decisions, work as a team, and turn promising ideas into responsible technology.",
      values: [
        {
          title: "Innovation",
          description:
            "We explore new ideas and use technology to find better ways of solving problems.",
        },
        {
          title: "Collaboration",
          description:
            "We believe meaningful solutions are built through shared knowledge, teamwork, and different perspectives.",
        },
        {
          title: "Purpose",
          description:
            "We develop projects with real people and real needs in mind.",
        },
        {
          title: "Growth",
          description:
            "We embrace learning, improvement, and every opportunity to move forward.",
        },
      ],
      teamEyebrow: "Our Team",
      teamHeadingLead: "The People",
      teamHeadingAccent: "Behind the Ideas",
      teamLead:
        "Behind every project is a team working together to make things happen.",
      teamQuoteTitle: "Different strengths, one shared direction",
      teamQuoteSub:
        "using technology to help useful agricultural knowledge travel further.",
      initiativeEyebrow: "Our Initiative",
      initiativeLine1: "Turning Ideas",
      initiativeLine2: "Into Action",
      initiativeLead:
        "We believe that good ideas should go beyond the drawing board. Through our initiatives, we aim to turn concepts into practical solutions that can make a difference.",
      initiativeTagline: "Connecting Farmers. Creating Opportunities.",
      initiativeP1:
        "BatidBukid is a farm-to-market platform designed to connect local farmers, cooperatives, and agricultural suppliers with commercial and institutional buyers.",
      initiativeP2:
        "By making agricultural supply more visible and facilitating connections between suppliers and buyers, BatidBukid aims to improve access to market opportunities and support a more connected agricultural community.",
      initiativeCredit: "A SULONG-TECH initiative.",
      ctaEyebrow: "Our Initiative",
      ctaLine1: "Every Step Forward",
      ctaLine2: "Starts with an Idea.",
      ctaLead:
        "We are constantly learning, building, and exploring new possibilities. With every initiative, we move closer to creating solutions that matter.",
      ctaNoteText: "Technological movement towards growth and innovation.",
      ctaButton: "Explore BatidBukid",
    },
    donate: {
      badge: "Donations · Coming Soon",
      titleLine1: "Support Filipino",
      titleLine2: "Agriculture Soon.",
      lead: "We're thoughtfully preparing BatidBukid's official donation portal so every contribution is transparent, secure, and directly supports local farmers, cooperatives, and SULONG-TECH initiatives.",
      primaryBtn: "Meet Team SULONG-TECH",
      secondaryBtn: "Read FAQ",
      previewEyebrow: "Looking Ahead",
      previewHeading: "Where Future Support Will Go",
      previewLead:
        "Once our donation channels launch, community contributions will focus on practical support that moves Filipino agriculture forward.",
      impactAreas: [
        {
          title: "Farmer Digital Access",
          description:
            "Helping local farmers, cooperatives, and suppliers gain visibility and showcase their produce online.",
        },
        {
          title: "Free Knowledge Resources",
          description:
            "Expanding accessible agricultural guides, best practices, and market updates for farming communities.",
        },
        {
          title: "Community Partnerships",
          description:
            "Supporting workshops and outreach programs that link local producers with dependable buyers.",
        },
      ],
      processEyebrow: "How It Will Work",
      processHeading: "A Simple, Transparent Process",
      processLead:
        "Every step is being designed so supporters know where their contribution goes and how it helps local communities.",
      processSteps: [
        {
          step: "01",
          title: "Choose Your Support",
          description:
            "Pick an agricultural initiative or make a general contribution once the portal opens.",
        },
        {
          step: "02",
          title: "Verified Channel",
          description:
            "Give safely through official, verified bank transfer or digital payment accounts only.",
        },
        {
          step: "03",
          title: "Impact Updates",
          description:
            "Follow clear monthly summaries showing how contributions support farmers and programs.",
        },
      ],
      statusEyebrow: "Portal Status",
      statusTitle: "We're Getting Things Ready",
      statusText:
        "No online payment channels are active just yet. Follow our official BatidBukid pages for launch announcements and partnership opportunities with SULONG-TECH.",
      checklist: [
        "Setting up verified donation channels",
        "Designing transparent impact reporting",
        "Coordinating with local agricultural partners",
      ],
      faq: {
        heading: "FAQ",
        items: [
          {
            question: "Where is my money going?",
            answer:
              "Once our donation portal launches, 100% of contributions will support BatidBukid's farmer digital access, free agricultural knowledge resources, and local community partnerships led by SULONG-TECH.",
          },
          {
            question: "Can I make a bank transfer?",
            answer:
              "Verified bank transfer and digital payment channels are currently being set up and are not active yet. We will post official details on this page and our social media once ready.",
          },
          {
            question: "How can I cancel my recurring donations?",
            answer:
              "Recurring donations are not active yet. When launched, every donor will have a straightforward option to manage or cancel recurring support anytime.",
          },
          {
            question: "How is the monthly total calculated?",
            answer:
              "Once live, the monthly total will reflect all verified contributions received during the calendar month, summarized transparently in our impact updates.",
          },
          {
            question:
              "I'm interested in a Corporate Sponsorship. Where can I find more information?",
            answerPrefix:
              "We'd love to explore partnership opportunities with you. Please reach out to us at ",
            email: "batidbukid@gmail.com",
            answerSuffix: " with details about your organization and proposed sponsorship.",
          },
          {
            question: "How can I display my name in the credits?",
            answer:
              "When the donation portal opens, supporters will be able to opt in to be recognized publicly in our credits or choose to remain anonymous.",
          },
          {
            question: "I have an issue not covered by this FAQ",
            answerPrefix: "Please send us an email to ",
            email: "batidbukid@gmail.com",
            answerSuffix: ", and make sure to include all relevant details directly.",
          },
        ],
      },
    },
  },
  tl: {
    nav: {
      home: "Home",
      community: "Komunidad",
      howItWorks: "Paano Ito",
      knowledge: "Kaalaman",
      about: "Tungkol sa Amin",
      translateLabel: "Isalin ang website",
      translateBtn: "Isalin",
      donate: "Mag-donate",
      openNav: "Buksan ang menu",
      closeNav: "Isara ang menu",
      english: "English",
      filipino: "Filipino",
      chooseLanguage: "Pumili ng wika",
    },
    hero: {
      line1: "Pinag-uugnay ang Magsasaka.",
      line2: "Pinapalago ang Oportunidad.",
      p1: "Mula sa mga kamay na nagtatanim ng ating pagkain hanggang sa mga pamilihang nagdadala nito sa tao, tinutulungan ng BatidBukid ang mga magsasaka, supplier, at mamimili na makabuo ng makabuluhang koneksyon.",
      p2: "Bumubuo kami ng mas madaling maabot na oportunidad para sa komunidad ng agrikultura.",
      ctaPrimary: "Tuklasin ang BatidBukid",
      ctaSecondary: "Kilalanin ang SULONG-TECH",
    },
    community: {
      headingLead: "Pinaglalapit ang",
      headingAccent: "Komunidad ng Agrikultura",
      headingStrong: "Nang Sama-Sama",
      p1: "Mahalaga ang papel ng agrikultura sa ating mga komunidad, ngunit maaari pa ring maging hamon ang pag-uugnay ng mga prodyuser sa mga mamimili at oportunidad sa merkado.",
      p2Before: "Layunin ng ",
      p2Strong: "BatidBukid",
      p2After:
        " na gawing mas madali ang mga koneksyong ito sa pamamagitan ng pagtulong sa mga magsasaka at supplier na maipakita ang ani, makahanap ng oportunidad, at makakilala ng mga mamimili.",
      p3: "Ang mas maayos na ugnayan ay nagbubukas ng mas magagandang oportunidad para sa lahat sa agrikultura.",
    },
    whatWeDo: {
      eyebrow: "ANG AMING GINAGAWA",
      headingLead: "Ginagawang Mas Madali ang",
      headingAccent: "Ugnayan sa Agrikultura",
      lead: "Nakatuon ang BatidBukid sa pagpapabuti ng koneksyon ng mga magsasaka, supplier, at mamimili sa mas organisado at madaling gamitin na plataporma.",
      features: [
        {
          icon: "handshake" as const,
          title: "Oportunidad sa Merkado",
          text: "Tinutulungan ang mga magsasaka na makatuklas ng potensyal na mamimili at bagong oportunidad upang madala ang kanilang ani sa merkado.",
        },
        {
          icon: "package" as const,
          title: "Visibility ng Supplier",
          text: "Nagbibigay sa mga magsasaka, kooperatiba, at agricultural supplier ng plataporma upang maipakita ang kanilang available na produktong pang-agrikultura.",
        },
        {
          icon: "basket" as const,
          title: "Koneksyon sa Mamimili",
          text: "Pinapadali para sa mga komersyal at institusyonal na mamimili na makatuklas ng mga agricultural supplier at available na ani.",
        },
        {
          icon: "book" as const,
          title: "Impormasyong Pang-agrikultura",
          text: "Nagbibigay ng kapaki-pakinabang na impormasyong pang-agrikultura upang manatiling may alam ang mga magsasaka tungkol sa mga pananim, panahon ng pagtatanim, at oportunidad sa merkado.",
        },
      ],
    },
    participants: {
      eyebrow: "PARA KANINO ITO",
      headingLead: "Binuo para sa",
      headingAccent: "Komunidad ng Agrikultura",
      lead: "Idinisenyo ang BatidBukid para maglingkod sa iba't ibang kalahok sa agricultural supply chain.",
      items: [
        {
          icon: "sprout" as const,
          title: "Mga Magsasaka",
          text: "Isang plataporma para maipakita ang ani, makahanap ng oportunidad, at makaugnayan ang mga mamimili.",
        },
        {
          icon: "users" as const,
          title: "Mga Kooperatiba at Samahan",
          text: "Pagkakataon upang mapalakas ang visibility ng mga miyembro at maisaayos ang suplay.",
        },
        {
          icon: "tractor" as const,
          title: "Mga Agricultural Supplier",
          text: "Isang espasyo para maipakita ang mga produktong pang-agrikultura at makahanap ng kliyente.",
        },
        {
          icon: "building" as const,
          title: "Komersyal at Institusyonal na Mamimili",
          text: "Paraan upang makatuklas ng lokal na supplier at mga bagong mapagkukunan ng produkto.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "PAANO ITO GUMAGANA",
      headingLead: "Mula Sakahan Hanggang Merkado,",
      headingAccent: "Mas Magkaugnay.",
      steps: [
        {
          title: "Ipakita ang Iyong Ani",
          text: "Bigyan ng visibility ang mga available mong produktong pang-agrikultura.",
        },
        {
          title: "Tumuklas ng Oportunidad",
          text: "Humanap ng pangangailangan sa merkado at mga mamimiling angkop sa iyong ani.",
        },
        {
          title: "Makipag-ugnayan at Magkoordinasyon",
          text: "Bumuo ng direktang usapan at ayusin ang suplay kasama ang mga mamimili.",
        },
        {
          title: "Dalhin ang Ani sa Merkado",
          text: "Sa tulong ng mga koneksyong ito, layunin ng BatidBukid na maabot ng ani ang mas maraming pamilihan.",
        },
      ],
    },
    knowledge: {
      eyebrow: "AKLATAN NG KAALAMAN",
      headingLead: "Kaalaman para sa",
      headingAccent: "Mas Masaganang Sakahan",
      lead: "Nagbabago ang agrikultura, at nakakatulong ang tamang impormasyon sa mas mahusay na desisyon ng mga magsasaka.",
      intro:
        "Layunin ng BatidBukid na magbigay ng makabuluhang impormasyon sa iba't ibang aspeto ng pagsasaka.",
      categories: [
        {
          icon: "leaf" as const,
          title: "Pananim at Gulay",
          text: "Impormasyon tungkol sa mga pananim, tamang kondisyon, at paglinang.",
        },
        {
          icon: "calendar" as const,
          title: "Panahon ng Pagtatanim",
          text: "Gabay sa tamang panahon at mga konsiderasyong pampanahon.",
        },
        {
          icon: "tractor" as const,
          title: "Kasanayan sa Pagsasaka",
          text: "Kapaki-pakinabang na kaalaman para sa pang-araw-araw na pagsasaka.",
        },
        {
          icon: "beef" as const,
          title: "Paghahayupan",
          text: "Impormasyon tungkol sa produksyon at pamamahala ng alagang hayop.",
        },
        {
          icon: "trend" as const,
          title: "Datos ng Merkado",
          text: "Impormasyon tungkol sa demand at mga oportunidad sa pamilihan.",
        },
      ],
    },
    footer: {
      description:
        "Isang platapormang pang-agrikultura na nag-uugnay sa mga Pilipinong magsasaka sa mga mamimili sa pamamagitan ng maaasahang kaalaman, oportunidad sa merkado, at de-kalidad na lokal na ani.",
      exploreHeading: "TUKLASIN",
      community: "Komunidad",
      whatWeDo: "Ang Aming Ginagawa",
      whoWeServe: "Para Kanino Ito",
      howItWorks: "Paano Ito Gumagana",
      knowledge: "Kaalaman",
      orgHeading: "SULONG-TECH",
      aboutTeam: "Tungkol sa Koponan",
      missionVision: "Misyon at Bisyon",
      donations: "Mga Donasyon (Malapit Na)",
      copyright: "© 2026 BatidBukid",
      tagline: "Smart Users Linking Opportunities Needing Growth",
    },
    sulong: {
      heroEyebrow: "Tungkol sa SULONG-TECH",
      heroLine1: "Sumusulong,",
      heroLine2: "Hinuhubog ang Kinabukasan.",
      heroLead:
        "Isang koponan ng mga batang innovator na nagbibigay-buhay sa mga ideya sa pamamagitan ng teknolohiya, kolaborasyon, at makabuluhang solusyon.",
      heroCta: "Suportahan ang Inisyatiba",
      acronymEyebrow: "Ano ang SULONG",
      acronymHeading: "Teknolohiyang naglilingkod sa lupa.",
      whoEyebrow: "Sino Kami",
      whoP1:
        "ay isang koponan ng mga batang innovator na hinuhubog ng hangaring lumikha ng mga solusyong nakabatay sa teknolohiya para sa mga totoong hamon. Pinagsasama-sama namin ang iba't ibang kakayahan, ideya, at pananaw upang bumuo ng mga proyektong nagbubukas ng oportunidad at nakakatulong sa komunidad.",
      whoP2:
        "Naniniwala kami na ang teknolohiya ay higit pa sa inobasyon. Ito ay paraan upang pag-ugnayin ang mga tao, lutasin ang mga problema, at gumawa ng pagbabago.",
      purposeEyebrow: "Ang Aming Gabay",
      purposeHeading: "Ang Aming Layunin",
      purposeLead:
        "Pinapanatili ng aming layunin na ang bawat ideya ay nakabatay sa totoong pangangailangan at nakatuon sa pangmatagalan at sama-samang pag-unlad.",
      missionTitle: "Misyon",
      missionText:
        "Bumuo ng mga madaling maabot at makabuluhang solusyong nakabatay sa teknolohiya na tumutugon sa totoong pangangailangan, lumilikha ng oportunidad, at nagbibigay-kakayahan sa mga komunidad.",
      visionTitle: "Bisyon",
      visionText:
        "Maging isang koponan ng mga innovator na lumilikha ng pangmatagalang epekto sa pamamagitan ng teknolohiya, kolaborasyon, at mga solusyong nagsusulong sa mga komunidad.",
      valuesEyebrow: "Paano Kami Kumikilos",
      valuesHeading: "Mga Pangunahing Prinsipyo",
      valuesLead:
        "Ito ang mga prinsipyong humuhubog sa aming pagdedesisyon, pagtutulungan, at pagbuo ng responsableng teknolohiya.",
      values: [
        {
          title: "Inobasyon",
          description:
            "Tuklasin ang mga bagong ideya at gamitin ang teknolohiya sa mas mahusay na paglutas ng problema.",
        },
        {
          title: "Kolaborasyon",
          description:
            "Naniniwala kami na ang makabuluhang solusyon ay nabubuo sa sama-samang kaalaman, pagtutulungan, at iba't ibang pananaw.",
        },
        {
          title: "Layunin",
          description:
            "Bumubuo kami ng mga proyekto na nakatuon sa totoong tao at totoong pangangailangan.",
        },
        {
          title: "Pag-unlad",
          description:
            "Tinatanggap namin ang pagkatuto, pagpapabuti, at bawat pagkakataon upang sumulong.",
        },
      ],
      teamEyebrow: "Ang Aming Koponan",
      teamHeadingLead: "Ang mga Tao",
      teamHeadingAccent: "sa Likod ng Ideya",
      teamLead:
        "Sa likod ng bawat proyekto ay isang koponang nagtutulungan upang maisakatuparan ito.",
      teamQuoteTitle: "Iba't ibang lakas, iisang direksyon",
      teamQuoteSub:
        "ginagamit ang teknolohiya upang mas mapalawak ang kapaki-pakinabang na kaalamang pang-agrikultura.",
      initiativeEyebrow: "Ang Aming Inisyatiba",
      initiativeLine1: "Isinasakatuparan",
      initiativeLine2: "ang mga Ideya",
      initiativeLead:
        "Naniniwala kami na ang magagandang ideya ay dapat lumampas sa papel. Sa pamamagitan ng aming mga inisyatiba, ginagawa naming praktikal na solusyon ang mga konsepto.",
      initiativeTagline: "Pinag-uugnay ang Magsasaka. Lumilikha ng Oportunidad.",
      initiativeP1:
        "Ang BatidBukid ay isang farm-to-market platform na nag-uugnay sa mga lokal na magsasaka, kooperatiba, at agricultural supplier sa mga komersyal at institusyonal na mamimili.",
      initiativeP2:
        "Sa pagpapalakas ng visibility ng suplay at pagpapadali ng koneksyon, layunin ng BatidBukid na mapabuti ang access sa merkado at suportahan ang mas magkaugnay na komunidad ng agrikultura.",
      initiativeCredit: "Isang inisyatiba ng SULONG-TECH.",
      ctaEyebrow: "Ang Aming Inisyatiba",
      ctaLine1: "Bawat Hakbang Pasulong",
      ctaLine2: "ay Nagsisimula sa Ideya.",
      ctaLead:
        "Patuloy kaming natututo, bumubuo, at tumutuklas ng mga bagong posibilidad upang makalikha ng mga solusyong may saysay.",
      ctaNoteText: "Kilusan ng teknolohiya tungo sa pag-unlad at inobasyon.",
      ctaButton: "Tuklasin ang BatidBukid",
    },
    donate: {
      badge: "Mga Donasyon · Malapit Na",
      titleLine1: "Suportahan ang Agrikulturang",
      titleLine2: "Pilipino Malapit Na.",
      lead: "Maingat naming inihahanda ang opisyal na portal ng donasyon ng BatidBukid upang ang bawat tulong ay maging malinaw, ligtas, at direktang makasuporta sa mga lokal na magsasaka, kooperatiba, at inisyatiba ng SULONG-TECH.",
      primaryBtn: "Kilalanin ang SULONG-TECH",
      secondaryBtn: "Basahin ang FAQ",
      previewEyebrow: "Sa Hinaharap",
      previewHeading: "Saan Mapupunta ang Suporta",
      previewLead:
        "Kapag nailunsad na ang aming mga channel ng donasyon, nakatuon ang tulong sa praktikal na suporta para sa agrikulturang Pilipino.",
      impactAreas: [
        {
          title: "Digital Access ng Magsasaka",
          description:
            "Pagtulong sa mga lokal na magsasaka, kooperatiba, at supplier na maipakita ang kanilang ani online.",
        },
        {
          title: "Libreng Kaalaman",
          description:
            "Pagpapalawak ng mga gabay sa pagsasaka, kasanayan, at impormasyon sa merkado para sa komunidad.",
        },
        {
          title: "Pakikipagtulungan sa Komunidad",
          description:
            "Pagsuporta sa mga workshop at programang nag-uugnay sa mga prodyuser at maaasahang mamimili.",
        },
      ],
      processEyebrow: "Paano Ito Gagana",
      processHeading: "Simple at Malinaw na Proseso",
      processLead:
        "Maingat naming dinidisenyo ang bawat hakbang upang malinaw sa mga tagasuporta kung saan napupunta ang kanilang tulong.",
      processSteps: [
        {
          step: "01",
          title: "Piliin ang Suporta",
          description:
            "Pumili ng inisyatibang pang-agrikultura o pangkalahatang donasyon kapag nagbukas na ang portal.",
        },
        {
          step: "02",
          title: "Beripikadong Channel",
          description:
            "Magbigay nang ligtas sa opisyal at beripikadong bank transfer o digital payment lamang.",
        },
        {
          step: "03",
          title: "Ulat ng Epekto",
          description:
            "Sundan ang malinaw na buwanang buod kung paano nakakatulong ang suporta sa mga magsasaka.",
        },
      ],
      statusEyebrow: "Estado ng Portal",
      statusTitle: "Inihahanda Pa Namin",
      statusText:
        "Wala pang aktibong online payment channel sa ngayon. Sundan ang mga opisyal na pahina ng BatidBukid para sa mga anunsyo ng paglulunsad.",
      checklist: [
        "Paghahanda ng beripikadong channel ng donasyon",
        "Pagdidisenyo ng malinaw na ulat ng epekto",
        "Pakikipag-ugnayan sa mga lokal na katuwang sa agrikultura",
      ],
      faq: {
        heading: "FAQ",
        items: [
          {
            question: "Saan napupunta ang aking donasyon?",
            answer:
              "Kapag nailunsad na ang portal ng donasyon, ang bawat tulong ay ilalaan sa digital access ng mga magsasaka, libreng gabay at kaalamang pang-agrikultura, at mga programang pangkomunidad ng SULONG-TECH.",
          },
          {
            question: "Maaari ba akong mag-bank transfer?",
            answer:
              "Inihahanda pa lamang namin ang mga beripikadong channel para sa bank transfer at digital payment. Ilalathala namin dito at sa aming opisyal na social media kapag handa na ito.",
          },
          {
            question: "Paano ko makakansela ang paulit-ulit na donasyon?",
            answer:
              "Wala pang aktibong recurring donation sa ngayon. Kapag inilunsad na ito, magkakaroon ng madaling opsyon ang bawat donor upang pamahalaan o kanselahin ito anumang oras.",
          },
          {
            question: "Paano kinakalkula ang kabuuang buwanang donasyon?",
            answer:
              "Kapag aktibo na ang portal, ipapakita ng buwanang kabuuan ang lahat ng beripikadong donasyong natanggap sa loob ng buwan sa malinaw naming ulat ng epekto.",
          },
          {
            question:
              "Interesado ako sa Corporate Sponsorship. Saan ako makakahanap ng impormasyon?",
            answerPrefix:
              "Ikinagagalak naming makipagtulungan sa inyo. Mag-email lamang sa ",
            email: "batidbukid@gmail.com",
            answerSuffix: " kasama ang detalye ng inyong organisasyon at panukalang sponsorship.",
          },
          {
            question: "Paano maipapakita ang pangalan ko sa credits?",
            answer:
              "Kapag nagbukas na ang portal ng donasyon, maaaring pumili ang mga tagasuporta kung nais nilang mailagay ang kanilang pangalan sa credits o manatiling anonymous.",
          },
          {
            question: "May tanong ako na wala sa FAQ na ito",
            answerPrefix: "Mangyaring magpadala ng email sa ",
            email: "batidbukid@gmail.com",
            answerSuffix: ", at ilakip nang direkta ang lahat ng mahahalagang detalye.",
          },
        ],
      },
    },
  },
} as const;
