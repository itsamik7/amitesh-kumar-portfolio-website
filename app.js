const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

root.classList.add("has-js");

const navToggle = document.querySelector(".nav-toggle");
const mainNavigation = document.querySelector("#main-navigation");

if (navToggle && mainNavigation) {
  const setNavigationOpen = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    mainNavigation.classList.toggle("is-open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  mainNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setNavigationOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      navToggle.focus();
    }
  });
}

const experienceMarkers = [...document.querySelectorAll("[data-experience]")];
const experiencePanels = [...document.querySelectorAll("[data-experience-panel]")];
const experienceCurrent = document.querySelector("[data-experience-current]");
const experienceMap = document.querySelector(".experience-map");
const experienceStepButtons = [...document.querySelectorAll("[data-experience-step]")];

if (experienceMarkers.length && experiencePanels.length) {
  let selectedExperience = Math.max(
    0,
    experienceMarkers.findIndex((marker) => marker.getAttribute("aria-pressed") === "true"),
  );

  const selectExperience = (index, shouldScroll = false) => {
    selectedExperience = Math.max(0, Math.min(index, experienceMarkers.length - 1));

    experienceMarkers.forEach((marker, markerIndex) => {
      marker.setAttribute("aria-pressed", String(markerIndex === selectedExperience));
    });

    experiencePanels.forEach((panel) => {
      const isSelected = panel.dataset.experiencePanel === experienceMarkers[selectedExperience].dataset.experience;
      panel.hidden = !isSelected;
      panel.classList.toggle("is-selected", isSelected);
    });

    if (experienceCurrent) {
      experienceCurrent.textContent = String(selectedExperience + 1).padStart(2, "0");
    }

    experienceStepButtons.forEach((button) => {
      const direction = Number(button.dataset.experienceStep);
      button.disabled =
        (direction < 0 && selectedExperience === 0) ||
        (direction > 0 && selectedExperience === experienceMarkers.length - 1);
    });

    if (shouldScroll && experienceMap) {
      experienceMarkers[selectedExperience].scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    }
  };

  experienceMarkers.forEach((marker, index) => {
    marker.addEventListener("click", () => selectExperience(index));
    marker.addEventListener("keydown", (event) => {
      const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1
          : 0;

      if (direction) {
        event.preventDefault();
        const nextIndex = Math.max(0, Math.min(index + direction, experienceMarkers.length - 1));
        selectExperience(nextIndex, true);
        experienceMarkers[nextIndex].focus();
      }
    });
  });

  experienceStepButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectExperience(selectedExperience + Number(button.dataset.experienceStep), true);
      experienceMarkers[selectedExperience].focus();
    });
  });

  selectExperience(selectedExperience);
}

const categoryButtons = [...document.querySelectorAll("[data-skill-category]")];
const skillOptionGroups = [...document.querySelectorAll("[data-skill-options]")];
const selectedSkillLabel = document.querySelector("[data-selected-skill]");
const skillCategoryTitle = document.querySelector("[data-skill-category-title]");

if (categoryButtons.length && skillOptionGroups.length) {
  const selectSkill = (skillButton) => {
    document.querySelectorAll(".skill-choice").forEach((button) => {
      const isSelected = button === skillButton;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    if (selectedSkillLabel) {
      selectedSkillLabel.textContent = skillButton.dataset.skillName;
    }
  };

  const selectCategory = (category, shouldSelectFirstSkill = true) => {
    categoryButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.skillCategory === category));
    });

    skillOptionGroups.forEach((group) => {
      group.hidden = group.dataset.skillOptions !== category;
    });

    const selectedCategory = categoryButtons.find((button) => button.dataset.skillCategory === category);
    const selectedOptions = skillOptionGroups.find((group) => group.dataset.skillOptions === category);

    if (skillCategoryTitle && selectedCategory) {
      skillCategoryTitle.textContent = selectedCategory.textContent.trim();
    }

    if (shouldSelectFirstSkill && selectedOptions) {
      const firstSkill = selectedOptions.querySelector(".skill-choice");
      if (firstSkill) {
        selectSkill(firstSkill);
      }
    }
  };

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => selectCategory(button.dataset.skillCategory));
  });

  skillOptionGroups.forEach((group) => {
    group.querySelectorAll(".skill-choice").forEach((button) => {
      button.addEventListener("click", () => selectSkill(button));
    });
  });

  const initialCategory = categoryButtons.find((button) => button.getAttribute("aria-pressed") === "true");
  const initialSkill = document.querySelector(".skill-choice[aria-pressed='true']");

  if (initialCategory) {
    selectCategory(initialCategory.dataset.skillCategory, !initialSkill);
  }
}

const revealTargets = document.querySelectorAll(
  ".about-section, .experience-section, .education-section, .beyond-section, .proof-section, .skills-section, .contact-section",
);

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  revealTargets.forEach((target) => {
    target.dataset.reveal = "";
    revealObserver.observe(target);
  });
}
