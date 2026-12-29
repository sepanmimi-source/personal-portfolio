"use strict";

const translations = {
  fa: {
    pageTitle: "نمونه‌کار شخصی",
    pageDescription: "پورتفولیوی شخصی",
    skipContent: "رفتن به محتوای اصلی",
    brandHome: "رفتن به بالای صفحه",
    menuOpen: "باز کردن ناوبری",
    menuClose: "بستن ناوبری",
    mainNavigation: "ناوبری اصلی",
    languageToggle: "تغییر زبان به انگلیسی",
    navAbout: "درباره",
    navStory: "داستان",
    navInterests: "علایق",
    navWork: "نمونه‌کارها",
    navJourney: "مسیر من",
    navContact: "ارتباط",
    personalArchive: "روایت شخصی",
    exploreWork: "دیدن کارها",
    aboutMe: "کمی درباره‌ی من",
    scrollExplore: "برای کشف بیشتر پیمایش کن",
    sectionCount: "۰۱ — ۰۸",
    yourPortrait: "تصویر شما",
    portraitFigure: "قاب ۰۱",
    inFocus: "در کانون توجه",
    manyThings: "از چیزهای بسیار ساخته شده",
    tickerLabel: "چیزهایی که برایم مهم‌اند",
    aboutIndex: "۰۱ / خودِ من",
    aboutEyebrow: "فراتر از معرفی کوتاه",
    storyEyebrow: "نقطه‌های به‌هم‌پیوسته",
    storyIndex: "۰۲ / داستان من",
    interestsEyebrow: "جرقه‌های پشت کارها",
    interestsIndex: "۰۳ / کنجکاوی‌ها",
    interestFeatureLabel: "چیزهایی که همیشه به آن‌ها برمی‌گردم",
    interestCaption: "صورت فلکیِ علایق من",
    hobbiesEyebrow: "بیرون از ساعت کار",
    skillsEyebrow: "ابزارهای جعبه‌ابزار من",
    workEyebrow: "چند ایده که واقعی شدند",
    workIndex: "۰۴ / کارهای منتخب",
    journeyEyebrow: "نقطه‌های عطف و حرکت رو به جلو",
    journeyIndex: "۰۵ / مسیر",
    education: "تحصیلات",
    achievements: "دستاوردها",
    goalsEyebrow: "نگاهی به آینده",
    contactEyebrow: "فصل بعدی می‌تواند از اینجا شروع شود",
    socialLinks: "پیوندهای شبکه‌های اجتماعی",
    emailButton: "ارسال ایمیل",
    footerNote: "نمونه‌کاری زنده و در حال رشد",
    backToTop: "بازگشت به بالا",
    loadError: "اطلاعات پورتفولیو بارگذاری نشد. معتبر بودن data.json و اجرای سایت با وب‌سرور را بررسی کن.",
    emptyAbout: "چند خط درباره‌ی خودت را در data.json اضافه کن.",
    emptyTicker: "علایق و مهارت‌ها را در data.json اضافه کن",
    emptyStory: "چند لحظه‌ی مهم از داستانت را در data.json بنویس.",
    defaultStoryTitle: "فصلی از داستان تو",
    emptyInterests: "موضوع‌هایی را که برایت مهم‌اند در data.json اضافه کن.",
    defaultInterest: "یکی از علایقت",
    emptyHobbies: "سرگرمی‌ها یا راه‌های استراحتت را در data.json بنویس.",
    defaultHobby: "یک سرگرمی",
    emptySkills: "مهارت‌هایی را که می‌خواهی معرفی کنی در data.json اضافه کن.",
    defaultSkill: "مهارتی که بلدی",
    skillCategory: "مهارت",
    emptyProjects: "پروژه‌هایی را که دوست داری معرفی کنی در data.json اضافه کن.",
    defaultProject: "یک پروژه",
    projectCategory: "پروژه",
    emptyEducation: "تحصیلات یا تجربه‌های یادگیری را در data.json اضافه کن.",
    defaultEducation: "فصلی از یادگیری",
    emptyAchievements: "دستاوردهایی را که مایل به اشتراکشان هستی در data.json اضافه کن.",
    defaultAchievement: "یک دستاورد",
    emptyGoals: "هدفی را که برایش تلاش می‌کنی در data.json بنویس.",
    defaultGoal: "هدفی در مسیر تو",
    emptySocials: "پیوند شبکه‌های اجتماعی‌ات را در data.json اضافه کن.",
    defaultSocial: "صفحه‌ی اجتماعی",
    profilePortrait: "تصویر پروفایل",
    projectImageSuffix: "، تصویر پروژه"
  },
  en: {
    pageTitle: "Personal portfolio",
    pageDescription: "A personal portfolio",
    skipContent: "Skip to content",
    brandHome: "Go to top",
    menuOpen: "Open navigation",
    menuClose: "Close navigation",
    mainNavigation: "Main navigation",
    languageToggle: "Switch language to Persian",
    navAbout: "About",
    navStory: "Story",
    navInterests: "Interests",
    navWork: "Work",
    navJourney: "Journey",
    navContact: "Say hello",
    personalArchive: "A personal archive",
    exploreWork: "Explore the work",
    aboutMe: "A little about me",
    scrollExplore: "Scroll to explore",
    sectionCount: "01 — 08",
    yourPortrait: "Your portrait",
    portraitFigure: "Figure 01",
    inFocus: "In focus",
    manyThings: "Made of many things",
    tickerLabel: "A few things I care about",
    aboutIndex: "01 / The person",
    aboutEyebrow: "Beyond the bio",
    storyEyebrow: "How it all connects",
    storyIndex: "02 / My story",
    interestsEyebrow: "The sparks behind the work",
    interestsIndex: "03 / Curiosities",
    interestFeatureLabel: "Things I keep coming back to",
    interestCaption: "A personal constellation",
    hobbiesEyebrow: "Off the clock",
    skillsEyebrow: "Tools in the toolbox",
    workEyebrow: "A few things made real",
    workIndex: "04 / Selected work",
    journeyEyebrow: "Milestones & momentum",
    journeyIndex: "05 / The path",
    education: "Education",
    achievements: "Achievements",
    goalsEyebrow: "Looking a little ahead",
    contactEyebrow: "The next chapter could start here",
    socialLinks: "Social links",
    emailButton: "Send me an email",
    footerNote: "A living, breathing portfolio",
    backToTop: "Back to the top",
    loadError: "Portfolio details could not load. Check that data.json is valid and open this page using a web server.",
    emptyAbout: "Add a few lines about yourself in data.json.",
    emptyTicker: "Add interests and skills in data.json",
    emptyStory: "Add a few story moments in data.json.",
    defaultStoryTitle: "A chapter in your story",
    emptyInterests: "Add the topics you care about in data.json.",
    defaultInterest: "An interest of yours",
    emptyHobbies: "Add hobbies or favorite ways to recharge in data.json.",
    defaultHobby: "A hobby",
    emptySkills: "Add skills you want to share in data.json.",
    defaultSkill: "A skill you use",
    skillCategory: "Skill",
    emptyProjects: "Add projects you are proud to share in data.json.",
    defaultProject: "A project",
    projectCategory: "Project",
    emptyEducation: "Add education or learning experiences in data.json.",
    defaultEducation: "A learning chapter",
    emptyAchievements: "Add achievements you want to share in data.json.",
    defaultAchievement: "An achievement",
    emptyGoals: "Add a goal or ambition in data.json.",
    defaultGoal: "A goal you are moving toward",
    emptySocials: "Add public social links in data.json.",
    defaultSocial: "Social profile",
    profilePortrait: "Profile portrait",
    projectImageSuffix: " image"
  }
};

let currentLanguage = "fa";
let portfolioData = null;

const translate = (key) => translations[currentLanguage][key] || translations.en[key] || key;

const getValue = (data, path) => path.split(".").reduce((value, key) => (
  value && typeof value === "object" ? value[key] : undefined
), data);

const setText = (node, value) => {
  node.textContent = value;
  node.dir = "auto";
  node.lang = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(value) ? "fa" : "en";
};

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) setText(node, text);
  return node;
};

const localizedElement = (tag, className, key) => {
  const node = element(tag, className, translate(key));
  node.dataset.i18n = key;
  return node;
};

const textValue = (value) => typeof value === "string" ? value.trim() : "";
const listValue = (value) => Array.isArray(value)
  ? value.filter((item) => item && typeof item === "object" && !Array.isArray(item))
  : [];
const formatNumber = (value) => new Intl.NumberFormat(
  currentLanguage === "fa" ? "fa-IR" : "en",
  { minimumIntegerDigits: 2 }
).format(value);
const numberedElement = (tag, className, value) => {
  const node = element(tag, className, formatNumber(value));
  node.dataset.number = String(value);
  return node;
};

function applyTranslations() {
  const root = document.documentElement;
  root.lang = currentLanguage;
  root.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    setText(node, translate(node.dataset.i18n));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    let key = node.dataset.i18nAria;
    if (key === "menuOpen" && node.getAttribute("aria-expanded") === "true") key = "menuClose";
    node.setAttribute("aria-label", translate(key));
  });
  document.querySelectorAll("[data-number]").forEach((node) => {
    setText(node, formatNumber(Number(node.dataset.number)));
  });

  const languageToggle = document.querySelector("#language-toggle");
  languageToggle.setAttribute("aria-pressed", String(currentLanguage === "fa"));
  languageToggle.dataset.language = currentLanguage;

  if (portfolioData) {
    const profile = portfolioData.profile || {};
    const name = textValue(profile.name);
    const role = textValue(profile.role);
    document.title = name ? `${name} — ${role || translate("pageTitle")}` : translate("pageTitle");
    const description = document.querySelector('meta[name="description"]');
    description.content = textValue(profile.intro) || translate("pageDescription");
    const emailLabel = getValue(portfolioData, "contact.label");
    if (emailLabel === "Send me an email") {
      setText(document.querySelector('[data-field="contact.label"]'), translate("emailButton"));
    }
    const image = document.querySelector(".profile-image");
    if (image.src) {
      image.alt = currentLanguage === "fa"
        ? `${name ? `${name}، ` : ""}${translate("profilePortrait")}`
        : `${name ? `${name} ` : ""}${translate("profilePortrait")}`;
    }
    document.querySelectorAll(".project-image").forEach((projectImage) => {
      const title = projectImage.dataset.projectTitle || translate("defaultProject");
      projectImage.alt = `${title}${translate("projectImageSuffix")}`;
    });
  } else {
    document.title = translate("pageTitle");
    document.querySelector('meta[name="description"]').content = translate("pageDescription");
  }
}

function setupLanguageToggle() {
  const button = document.querySelector("#language-toggle");
  button.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fa" ? "en" : "fa";
    const menuButton = document.querySelector(".menu-toggle");
    menuButton.setAttribute("aria-expanded", "false");
    document.querySelector(".site-nav").classList.remove("is-open");
    applyTranslations();
  });
}

function safeWebUrl(value) {
  const address = textValue(value);
  if (!address) return "";
  try {
    const url = new URL(address);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function rootFilename(value) {
  const filename = textValue(value);
  if (!filename || filename === "." || filename === ".." || /[\\/]/.test(filename)) return "";
  return filename;
}

function renderFields(data) {
  document.querySelectorAll("[data-field]").forEach((node) => {
    const value = getValue(data, node.dataset.field);
    if (typeof value === "string") setText(node, value);
  });

  const profile = data.profile && typeof data.profile === "object" ? data.profile : {};
  const name = textValue(profile.name);
  const intro = textValue(profile.intro);
  const description = document.querySelector('meta[name="description"]');
  if (description && intro) description.content = intro;

  const initials = textValue(profile.initials) || name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2);
  document.querySelectorAll('[data-field="profile.initials"]').forEach((node) => { setText(node, initials); });
  if (!textValue(profile.availability)) document.querySelector(".hero .eyebrow").hidden = true;
  if (!textValue(profile.role)) document.querySelector(".hero-overline").hidden = true;
  if (!textValue(profile.focus)) document.querySelector(".coordinate-focus").hidden = true;
  if (!textValue(profile.location)) {
    document.querySelector(".coordinate-location").hidden = true;
    document.querySelector(".hero-identity").hidden = true;
  }

  const photoName = rootFilename(profile.image);
  if (photoName) {
    const alt = currentLanguage === "fa"
      ? `${name ? `${name}، ` : ""}${translate("profilePortrait")}`
      : `${name ? `${name} ` : ""}${translate("profilePortrait")}`;
    loadImage(document.querySelector(".profile-image"), photoName, alt);
  }

  const contact = data.contact && typeof data.contact === "object" ? data.contact : {};
  const email = textValue(contact.email);
  const emailLink = document.querySelector('[data-link="contact.email"]');
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailLink.href = `mailto:${email}`;
  } else {
    emailLink.removeAttribute("href");
    emailLink.setAttribute("aria-disabled", "true");
    emailLink.tabIndex = -1;
  }
}

function loadImage(image, filename, alt) {
  image.alt = alt;
  image.addEventListener("load", () => {
    image.hidden = false;
    const fallback = image.parentElement.querySelector(".portrait-fallback, .project-art-symbol");
    if (fallback) fallback.hidden = true;
  }, { once: true });
  image.addEventListener("error", () => {
    image.hidden = true;
  }, { once: true });
  image.src = filename;
}

function listOrEmpty(container, items, renderItem, message) {
  container.replaceChildren();
  const records = Array.isArray(items) ? items : [];
  if (records.length === 0) {
    container.append(localizedElement("p", "empty-note", message));
    return;
  }
  records.forEach((item, index) => container.append(renderItem(item, index)));
}

function renderAbout(data) {
  const about = data.about && typeof data.about === "object" ? data.about : {};
  listOrEmpty(
    document.querySelector('[data-list="about.paragraphs"]'),
    Array.isArray(about.paragraphs) ? about.paragraphs.filter((item) => typeof item === "string" && item.trim()) : [],
    (paragraph) => element("p", "", paragraph),
    "emptyAbout"
  );
}

function renderTicker(data) {
  const interests = listValue(getValue(data, "interests.items")).map((item) => textValue(item.name)).filter(Boolean);
  const skills = listValue(getValue(data, "skills.items")).map((item) => textValue(item.name)).filter(Boolean);
  const labels = [...interests, ...skills];
  const track = document.querySelector('[data-list="ticker"]');
  track.replaceChildren();
  if (labels.length === 0) {
    track.append(localizedElement("span", "ticker-item", "emptyTicker"));
    return;
  }
  [...labels, ...labels].forEach((label) => track.append(element("span", "ticker-item", label)));
}

function renderStory(data) {
  const story = data.story && typeof data.story === "object" ? data.story : {};
  listOrEmpty(
    document.querySelector('[data-list="story.entries"]'),
    listValue(story.entries),
    (entry) => {
      const card = element("article", "story-card reveal");
      card.append(element("span", "story-period", textValue(entry.period)));
      card.append(textValue(entry.title)
        ? element("h3", "", textValue(entry.title))
        : localizedElement("h3", "", "defaultStoryTitle"));
      card.append(element("p", "", textValue(entry.description)));
      return card;
    },
    "emptyStory"
  );
}

function renderInterests(data) {
  const interests = data.interests && typeof data.interests === "object" ? data.interests : {};
  listOrEmpty(
    document.querySelector('[data-list="interests.items"]'),
    listValue(interests.items),
    (interest) => {
      const card = element("article", "interest-card reveal");
      card.append(element("span", "interest-symbol", textValue(interest.symbol) || "✳"));
      card.lastElementChild.setAttribute("aria-hidden", "true");
      card.append(textValue(interest.name)
        ? element("h3", "", textValue(interest.name))
        : localizedElement("h3", "", "defaultInterest"));
      card.append(element("p", "", textValue(interest.reason)));
      return card;
    },
    "emptyInterests"
  );

  const hobbies = data.hobbies && typeof data.hobbies === "object" ? data.hobbies : {};
  listOrEmpty(
    document.querySelector('[data-list="hobbies.items"]'),
    listValue(hobbies.items),
    (hobby) => {
      const chip = element("article", "hobby-chip reveal");
      chip.append(textValue(hobby.name)
        ? element("strong", "", textValue(hobby.name))
        : localizedElement("strong", "", "defaultHobby"));
      const description = textValue(hobby.description);
      if (description) chip.append(element("span", "", description));
      return chip;
    },
    "emptyHobbies"
  );
}

function renderSkills(data) {
  listOrEmpty(
    document.querySelector('[data-list="skills.items"]'),
    listValue(getValue(data, "skills.items")),
    (skill, index) => {
      const card = element("article", "skill-card reveal");
      card.append(numberedElement("span", "skill-number", index + 1));
      card.append(textValue(skill.category)
        ? element("span", "skill-category", textValue(skill.category))
        : localizedElement("span", "skill-category", "skillCategory"));
      card.append(textValue(skill.name)
        ? element("h3", "", textValue(skill.name))
        : localizedElement("h3", "", "defaultSkill"));
      card.append(element("p", "", textValue(skill.description)));
      return card;
    },
    "emptySkills"
  );
}

function renderProjects(data) {
  listOrEmpty(
    document.querySelector('[data-list="projects.items"]'),
    listValue(getValue(data, "projects.items")),
    (project, index) => {
      const card = element("article", "project-card reveal");
      const artwork = element("div", "project-artwork");
      const artLabel = element("span", "project-art-label");
      artLabel.dir = "ltr";
      artLabel.append(numberedElement("span", "", index + 1), document.createTextNode(" / "));
      artLabel.append(textValue(project.category)
        ? element("span", "", textValue(project.category))
        : localizedElement("span", "", "projectCategory"));
      artwork.append(artLabel);

      const image = element("img", "project-image");
      image.hidden = true;
      image.dataset.projectTitle = textValue(project.title);
      artwork.append(image);
      const artSymbol = element("span", "project-art-symbol", "✳");
      artSymbol.setAttribute("aria-hidden", "true");
      artwork.append(artSymbol);
      const projectImage = rootFilename(project.image);
      if (projectImage) {
        const title = textValue(project.title) || translate("defaultProject");
        const alt = `${title}${translate("projectImageSuffix")}`;
        loadImage(image, projectImage, alt);
      }

      const info = element("div", "project-info");
      const details = element("div", "project-details");
      const projectTitle = textValue(project.title);
      const title = element("h3", "project-title");
      const href = safeWebUrl(project.url);
      if (href) {
        const link = element("a", "");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        if (projectTitle) link.append(element("span", "", projectTitle));
        else link.append(localizedElement("span", "", "defaultProject"));
        link.append(element("span", "project-link-mark", "↗"));
        title.append(link);
      } else if (projectTitle) {
        setText(title, projectTitle);
      } else {
        title.append(localizedElement("span", "", "defaultProject"));
      }
      details.append(textValue(project.category)
        ? element("p", "project-category", textValue(project.category))
        : localizedElement("p", "project-category", "projectCategory"));
      details.append(title);
      if (textValue(project.role)) details.append(element("p", "project-role", textValue(project.role)));
      details.append(element("p", "project-description", textValue(project.description)));

      const tags = element("div", "project-tags");
      const projectTags = Array.isArray(project.tags) ? project.tags.filter((tag) => typeof tag === "string" && tag.trim()) : [];
      projectTags.forEach((tag) => tags.append(element("span", "project-tag", tag)));
      details.append(tags);
      info.append(details, element("span", "project-year", textValue(project.year)));
      card.append(artwork, info);
      return card;
    },
    "emptyProjects"
  );
}

function renderJourneyList(selector, entries, type) {
  listOrEmpty(
    document.querySelector(selector),
    listValue(entries),
    (entry) => {
      const item = element("article", "journey-item reveal");
      const meta = element("div", "journey-meta");
      [entry.period || entry.year, entry.institution || entry.organization].forEach((value) => {
        if (textValue(value)) meta.append(element("span", "", textValue(value)));
      });
      item.append(meta);
      const heading = element("h4", "");
      const headingText = textValue(entry.degree || entry.title);
      const href = safeWebUrl(entry.url);
      if (href) {
        const link = element("a", "");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        if (headingText) link.append(element("span", "", headingText));
        else link.append(localizedElement("span", "", type === "education" ? "defaultEducation" : "defaultAchievement"));
        link.append(element("span", "project-link-mark", "↗"));
        heading.append(link);
      } else if (headingText) {
        setText(heading, headingText);
      } else {
        heading.append(localizedElement("span", "", type === "education" ? "defaultEducation" : "defaultAchievement"));
      }
      item.append(heading);
      if (textValue(entry.description)) item.append(element("p", "", textValue(entry.description)));
      return item;
    },
    type === "education" ? "emptyEducation" : "emptyAchievements"
  );
}

function renderGoals(data) {
  listOrEmpty(
    document.querySelector('[data-list="goals.items"]'),
    listValue(getValue(data, "goals.items")),
    (goal, index) => {
      const item = element("article", "goal-item reveal");
      item.append(numberedElement("span", "goal-index", index + 1));
      const details = element("div", "");
      if (textValue(goal.horizon)) details.append(element("span", "goal-horizon", textValue(goal.horizon)));
      details.append(textValue(goal.title)
        ? element("h3", "", textValue(goal.title))
        : localizedElement("h3", "", "defaultGoal"));
      details.append(element("p", "", textValue(goal.description)));
      item.append(details);
      return item;
    },
    "emptyGoals"
  );
}

function renderSocials(data) {
  const container = document.querySelector('[data-list="socials"]');
  container.replaceChildren();
  const links = listValue(data.socials)
    .map((social) => ({ social, href: safeWebUrl(social.url) }))
    .filter((item) => item.href);
  if (links.length === 0) {
    container.append(localizedElement("p", "empty-note", "emptySocials"));
    return;
  }
  links.forEach(({ social, href }) => {
    const link = element("a", "social-link");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const label = textValue(social.label) || textValue(social.platform);
    if (label) link.append(element("span", "", label));
    else link.append(localizedElement("span", "", "defaultSocial"));
    link.append(element("span", "", "↗"));
    container.append(link);
  });
}

function setupNavigation() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const close = () => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", translate("menuOpen"));
    nav.classList.remove("is-open");
  };

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", translate(isOpen ? "menuClose" : "menuOpen"));
    nav.classList.toggle("is-open", isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !button.contains(event.target)) close();
  });
}

function setupScrollEffects() {
  const progress = document.querySelector(".reading-progress span");
  let queued = false;
  const update = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = distance > 0 ? (window.scrollY / distance) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    queued = false;
  };
  window.addEventListener("scroll", () => {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function setupRevealAnimations() {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = document.querySelectorAll(
    ".about-layout, .section-topline, .story-card, .interest-feature, .interest-card, .hobbies-heading, .hobby-chip, .skill-card, .project-card, .journey-item, .goal-item, .contact-content > *"
  );
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((target) => {
    target.classList.add("reveal");
    observer.observe(target);
  });
}

function setupActiveNavigation() {
  if (!("IntersectionObserver" in window)) return;
  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-34% 0px -56% 0px" });
  sections.forEach((section) => observer.observe(section));
}

async function initializePortfolio() {
  setupLanguageToggle();
  applyTranslations();
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error(`Could not load data.json: ${response.status}`);
    const data = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("data.json must contain a JSON object");
    }

    portfolioData = data;
    renderFields(data);
    applyTranslations();
    renderAbout(data);
    renderTicker(data);
    renderStory(data);
    renderInterests(data);
    renderSkills(data);
    renderProjects(data);
    renderJourneyList('[data-list="education"]', data.education, "education");
    renderJourneyList('[data-list="achievements"]', data.achievements, "achievements");
    renderGoals(data);
    renderSocials(data);
    setupNavigation();
    setupScrollEffects();
    setupRevealAnimations();
    setupActiveNavigation();
  } catch (error) {
    console.error("Portfolio could not be initialized:", error);
    document.querySelector(".load-error").hidden = false;
  }
}

initializePortfolio();
