export const TREATMENT_PAGES = [
  {
    name: "Braces & Orthodontics",
    slug: "braces",
    enquiry: false,
    topic: "Straightening crowded teeth",
    desc: "Fixed braces use brackets and a wire to move crowded or spaced teeth gradually and improve how the upper and lower teeth meet.",
    heading: "What happens at an orthodontic visit?",
    detail:
      "Your orthodontist checks your bite and may take photographs or X-rays to plan the movement of your teeth. Once the brackets are fitted, regular visits allow the orthodontist to check progress and adjust the wire.",
    question: "How would braces fit into my daily routine?",
    answer:
      "Food can collect around the brackets. Allow extra time to brush around each one and clean between your teeth. After treatment, a retainer helps keep your teeth in their new positions.",
    source: "https://www.nhs.uk/tests-and-treatments/braces/",
    related: ["invisalign", "cleaning-scaling", "smile-design"],
  },
  {
    name: "Invisalign / Clear Aligners",
    slug: "invisalign",
    enquiry: false,
    topic: "Removable trays for everyday wear",
    desc: "Invisalign is a type of clear aligner. A series of custom trays moves teeth in small steps, with each tray shaped for the next stage.",
    heading: "Braces or clear aligners?",
    detail:
      "Fixed braces stay on your teeth. With clear aligners, you take the trays out for meals and put them back after cleaning your teeth. The choice depends on the movements your teeth need and how consistently you can wear the trays.",
    question: "How often will I switch trays?",
    answer:
      "Many people change trays every week or two. Your orthodontist sets the schedule and checks the fit. If a tray stops fitting properly, ask about it before moving to the next one.",
    source: "https://aaoinfo.org/treatments/aligners/",
    related: ["braces", "smile-design", "cleaning-scaling"],
  },
  {
    name: "Dental Implants",
    slug: "dental-implants",
    enquiry: false,
    topic: "Replacing a missing tooth",
    desc: "A dental implant is a small support placed in the jawbone. For a single missing tooth, a connector holds a replacement crown on the implant.",
    heading: "From assessment to the final crown",
    detail:
      "Your dentist will review your health and assess the bone at the gap. After placement, healing can take several months. Ask what you can wear in the gap during this stage and when the final crown can be fitted.",
    question: "How does an implant compare with a bridge?",
    answer:
      "A traditional bridge relies on nearby teeth for support. An implant sits in the jaw and requires surgery. Compare healing time, the condition of nearby teeth and whether the estimate covers the connector and crown.",
    source:
      "https://www.fda.gov/medical-devices/dental-devices/dental-implants-what-you-should-know",
    related: ["crowns-bridges", "gum-disease", "cleaning-scaling"],
  },
  {
    name: "Root Canal Treatment",
    slug: "root-canal-treatment",
    enquiry: false,
    topic: "Treating infection inside a tooth",
    desc: "Root canal treatment, often called RCT, removes infected tissue inside a tooth so the dentist can clean and seal the canals and try to save the tooth.",
    heading: "What happens during RCT?",
    detail:
      "After numbing the area, the dentist makes a small opening in the tooth, removes the affected pulp and cleans the root canals. A temporary filling may protect the tooth between visits before the final seal.",
    question: "Will I need a crown afterwards?",
    answer:
      "It depends on how much strong tooth structure remains. A badly damaged tooth may need a crown for protection. Ask whether the quoted fee includes the final filling or crown.",
    source: "https://www.nhs.uk/tests-and-treatments/root-canal-treatment/",
    related: ["crowns-bridges", "dental-implants", "gum-disease"],
  },
  {
    name: "Crowns & Bridges",
    slug: "crowns-bridges",
    enquiry: true,
    topic: "Restoring a tooth or filling a gap",
    desc: "A dental crown covers a damaged tooth. A fixed bridge fills a gap with a replacement tooth supported by neighbouring teeth.",
    heading: "Which option fits my situation?",
    detail:
      "If you still have the tooth, your dentist can assess whether a crown would protect it. If the tooth is missing, the health of the teeth beside the gap matters when considering a traditional bridge.",
    question: "What should I compare before deciding?",
    answer:
      "Ask which teeth would need reshaping, how to clean beneath a bridge and how the colour will match your smile. If you are replacing a tooth, you can also discuss an implant.",
    source: "https://www.mouthhealthy.org/all-topics-a-z/bridges",
    related: ["dental-implants", "root-canal-treatment", "smile-design"],
  },
  {
    name: "Cosmetic & Smile Designing",
    slug: "smile-design",
    enquiry: true,
    topic: "Planning changes to your smile",
    desc: "Smile design starts with what you want to change, such as a chipped edge, uneven colour or a gap between two teeth.",
    heading: "How do veneers differ from whitening?",
    detail:
      "Whitening changes the shade of natural teeth. Veneers are thin coverings for the fronts of teeth and can change their appearance and shape. A dentist checks for decay and gum problems before planning cosmetic work.",
    question: "Can I see what might change first?",
    answer:
      "Ask whether a preview is available and how much enamel each option would remove. Some veneer preparations permanently change the tooth, so discuss alternatives and future maintenance first.",
    source: "https://www.mouthhealthy.org/all-topics-a-z/veneers",
    related: ["teeth-whitening", "invisalign", "crowns-bridges"],
  },
  {
    name: "Teeth Whitening",
    slug: "teeth-whitening",
    enquiry: true,
    topic: "Lightening natural teeth",
    desc: "Professional teeth whitening uses a bleaching gel to lighten natural teeth. A dental check helps determine whether your teeth and gums are healthy enough for whitening.",
    heading: "Will existing dental work change colour?",
    detail:
      "Crowns, fillings and veneers keep their existing shade. If you have dental work near the front of your mouth, ask how the difference might look after whitening.",
    question: "What if I already have sensitive teeth?",
    answer:
      "Tell your dentist what triggers the sensitivity before you start. Whitening can temporarily make teeth more sensitive to cold or sweet foods, and the gel can irritate gums.",
    source: "https://www.nhs.uk/tests-and-treatments/teeth-whitening/",
    related: ["smile-design", "cleaning-scaling", "crowns-bridges"],
  },
  {
    name: "Teeth Cleaning & Scaling",
    slug: "cleaning-scaling",
    enquiry: true,
    topic: "Removing plaque and tartar",
    desc: "Dental scaling removes hardened deposits around teeth and along the gumline. It targets buildup that a toothbrush cannot remove once it has hardened.",
    heading: "Routine cleaning or deep cleaning?",
    detail:
      "A routine cleaning focuses on deposits around the gumline. When gum disease creates deeper pockets, a dentist may recommend scaling below the gums and smoothing the root surfaces. This is called root planing.",
    question: "How do I know what cleaning I need?",
    answer:
      "Ask your dentist to show you where deposits collect and explain your gum measurements. These findings help guide the type of cleaning and when your gums should be checked again.",
    source: "https://www.mouthhealthy.org/all-topics-a-z/scaling-and-root-planing",
    related: ["gum-disease", "teeth-whitening", "braces"],
  },
  {
    name: "Gum Disease Treatment",
    slug: "gum-disease",
    enquiry: true,
    topic: "Understanding bleeding gums",
    desc: "Gums that bleed during brushing, persistent bad breath or a receding gumline can be signs of gum disease. A dental examination helps identify the cause.",
    heading: "How are gums checked?",
    detail:
      "A dentist uses a small measuring instrument to check the spaces between teeth and gums. X-rays may help reveal changes in the bone that supports the teeth. Mention smoking, diabetes and any changes in your health.",
    question: "What happens after the first cleaning?",
    answer:
      "Depending on the findings, deeper cleaning or specialist care may be needed. Follow-up measurements help your dentist see how the gums are responding and which areas still need attention.",
    source: "https://www.nidcr.nih.gov/health-info/gum-disease",
    related: ["cleaning-scaling", "dental-implants", "crowns-bridges"],
  },
  {
    name: "Wisdom Tooth Removal",
    slug: "wisdom-tooth",
    enquiry: true,
    topic: "Assessing a troublesome back tooth",
    desc: "Wisdom teeth are the last molars at the back of your mouth. A partly erupted tooth can trap food and cause repeated gum infections.",
    heading: "Does every wisdom tooth need removing?",
    detail:
      "A wisdom tooth that causes no problems can often be monitored. If you have repeated pain or swelling, your dentist may take an X-ray to check the tooth’s position and its effect on the neighbouring molar.",
    question: "How much time should I set aside for recovery?",
    answer:
      "Recovery depends on how complex the extraction is and the anaesthetic used. Ask about time off work, transport home and eating while your jaw feels sore. Seek urgent dental advice for bleeding that will not stop or worsening pain and swelling.",
    source: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/",
    related: ["tmj-jaw-disorder", "gum-disease", "cleaning-scaling"],
  },
  {
    name: "Pediatric Dentistry",
    slug: "pediatric-dentistry",
    enquiry: true,
    topic: "A child’s first dental check",
    desc: "A child’s first visit gives parents a chance to ask about brushing, feeding and caring for baby teeth as they come through.",
    heading: "When should a baby see a dentist?",
    detail:
      "The American Dental Association recommends a first visit when the first tooth appears and by the first birthday at the latest. The dentist checks the teeth, gums and development of the mouth.",
    question: "How can I help my child feel comfortable?",
    answer:
      "Choose a time when your child is usually rested. Practise opening wide together and describe the appointment as a chance to count teeth. Bring any questions you have about brushing or thumb sucking.",
    source: "https://www.mouthhealthy.org/life-stages/babies-and-kids/first-dental-visit-for-baby/",
    related: ["braces", "cleaning-scaling", "gum-disease"],
  },
  {
    name: "TMJ / Jaw Disorder",
    slug: "tmj-jaw-disorder",
    enquiry: true,
    topic: "Understanding jaw pain and clicking",
    desc: "The temporomandibular joints, or TMJs, connect your jaw to your skull. Pain involving these joints or the chewing muscles can make eating or yawning difficult.",
    heading: "Does a clicking jaw need treatment?",
    detail:
      "Painless clicking is common and usually needs no treatment. Painful clicking, locking or difficulty opening your mouth is worth discussing with a dentist or doctor. Several conditions can cause similar discomfort.",
    question: "What should I note before my appointment?",
    answer:
      "Write down when the discomfort started, where you feel it and whether it changes while chewing or on waking. Mention any recent injuries and whether the jaw has ever locked.",
    source: "https://www.nidcr.nih.gov/health-info/tmd",
    related: ["wisdom-tooth", "braces", "invisalign"],
  },
];
