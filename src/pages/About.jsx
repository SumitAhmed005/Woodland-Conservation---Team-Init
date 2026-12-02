/**
 * ================================================================================
 * File: About.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations, fixed Natural Burial link
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Description: About page displaying site history, mission highlights, timeline,
 * and photo stories with integrated prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React from "react";
import { Link } from "react-router-dom";
import lakeshoreImage from "../assets/about/brinelakelookout.jpg";
import exerciseImage from "../assets/about/exercise.jpg";
import labyrinthImage from "../assets/about/labrynth.jpg";
import telephoneImage from "../assets/about/restingandphone.jpg";
import farmhouseImage from "../assets/about/farmhousefoundation.jpg";
import historicWellImage from "../assets/about/historicwell.jpg";
import donationImage from "../assets/about/BrineGravestone.jpg";
import churchSketchImage from "../assets/about/stpaulchurchskech old.png";
import ecologyImage from "../assets/about/neighbour.JPG";
import ImageAudioButton from "../components/ImageAudioButton";
import {
  FaTree,
  FaWater,
  FaHandsHelping,
  FaMapMarkedAlt,
  FaLeaf,
  FaRoute,
  FaCompass,
} from "react-icons/fa";
import { BsArrowUpRight } from "react-icons/bs";
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";

// ============================================================================
// Constants & Configuration
// ============================================================================

// Reusable glass morphism styling
const glassPanel =
  "rounded-3xl border border-white/40 bg-white/60 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/55";

// Mission highlight cards - title/text are translation keys (see about.mission in the locale files)
const missionHighlights = [
  {
    icon: <FaTree className="text-emerald-500 text-3xl" />,
    title: "about.mission.gifted.title",
    text: "about.mission.gifted.text",
  },
  {
    icon: <FaWater className="text-sky-500 text-3xl" />,
    title: "about.mission.lake.title",
    text: "about.mission.lake.text",
  },
  {
    icon: <FaHandsHelping className="text-rose-500 text-3xl" />,
    title: "about.mission.volunteer.title",
    text: "about.mission.volunteer.text",
  },
  {
    icon: <FaMapMarkedAlt className="text-amber-500 text-3xl" />,
    title: "about.mission.explore.title",
    text: "about.mission.explore.text",
  },
];

// Interactive discovery prompts - translation keys (see about.prompts)
const trailDiscoveryIdeas = [
  "about.prompts.rings",
  "about.prompts.birch",
  "about.prompts.telephone",
  "about.prompts.lookout",
];

const timeline = [
  {
    year: "about.timeline.roots.year",
    title: "about.timeline.roots.title",
    body: "about.timeline.roots.body",
  },
  {
    year: "about.timeline.donation.year",
    title: "about.timeline.donation.title",
    body: "about.timeline.donation.body",
  },
  {
    year: "about.timeline.motion.year",
    title: "about.timeline.motion.title",
    body: "about.timeline.motion.body",
  },
  {
    year: "about.timeline.report.year",
    title: "about.timeline.report.title",
    body: "about.timeline.report.body",
  },
  {
    year: "about.timeline.today.year",
    title: "about.timeline.today.title",
    body: "about.timeline.today.body",
  },
];

// Photo story cards - title/caption are translation keys; link picks which button to show
const photoStories = [
  {
    image: exerciseImage,
      title: "about.stories.warmup.title",
    link: "map",
    caption: "about.stories.warmup.caption",
    audioId: "about-exercise",
  },
  {
    image: labyrinthImage,
    title: "about.stories.labyrinth.title",
    link: "map",
    caption: "about.stories.labyrinth.caption",
    audioId: "about-labyrinth",
  },
  {
    image: telephoneImage,
    title: "about.stories.telephone.title",
    link: "map",
    caption: "about.stories.telephone.caption",
    audioId: "about-telephone",
  },
  {
    image: farmhouseImage,
    title: "about.stories.farmhouse.title",
    link: "map",
    caption: "about.stories.farmhouse.caption",
    audioId: "about-farmhouse",
  },
  {
    image: historicWellImage,
    title: "about.stories.wells.title",
    link: "map",
    caption: "about.stories.wells.caption",
    audioId: "about-historicwell",
  },
  {
    image: ecologyImage,
    title: "about.stories.neighbours.title",
    link: "ecology",
    caption: "about.stories.neighbours.caption",
    audioId: "about-neighbour",
  },
];

// ============================================================================
// About Component
// ============================================================================

/**
 * About Component - Displays site information, history, and mission
 * @returns {JSX.Element}
 */
export default function About() {
  const { t } = useLanguage();

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">
      {/* HERO SECTION */}
      <section
        className={`${glassPanel} flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="flex-1 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">
            {t("about.eyebrow")}
          </p>
          <h1 className="text-2xl font-semibold md:text-3xl">
            {t("about.title")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.intro")}
          </p>
          <div className="grid gap-2 text-xs text-slate-500 dark:text-slate-400 sm:grid-cols-2">
            <div>
              <strong>{t("about.trailheadLabel")}</strong> {t("about.trailheadText")}
            </div>
          </div>

          {/* AUDIO CONTROLS: HERO SECTION */}
          <div className="space-y-2 pt-2">
            <NarrationButton filename="about-intro.mp3" />
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/sitemap"
              className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/90 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {t("about.links.trailMap")}
              <FaMapMarkedAlt />
            </Link>
            <Link
              to="/ecology"
              className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/90 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {t("about.links.ecology")}
              <BsArrowUpRight />
            </Link>
            <Link
              to="/gallery"
              className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/90 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {t("about.links.gallery")}
              <BsArrowUpRight />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/90 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {t("about.links.contact")}
              <BsArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:flex-col">
          <figure className="mt-6 w-full overflow-hidden rounded-3xl border border-white/40 shadow-inner shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-700/60 sm:mx-automd:mt-8 lg:mt-0 lg:w-[28rem] xl:w-[32rem]">
            <div className="relative">
            <img
              src={churchSketchImage}
              alt={t("about.churchAlt")}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 right-3 z-20">
              <ImageAudioButton id="about-churchsketch" />
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section className={`${glassPanel} grid gap-4 md:grid-cols-4`}>
        {missionHighlights.map(({ icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl border border-white/40 bg-white/70 p-4 shadow-inner shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 dark:border-slate-700/60 dark:bg-slate-900/55"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/60 bg-white/80 shadow-inner shadow-slate-900/5 dark:border-slate-600/60 dark:bg-slate-900/60">
              {icon}
            </div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              {t(title)}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t(text)}
            </p>
          </article>
        ))}
      </section>

      {/* WHY THIS WOODLAND MATTERS */}
      <section className={`${glassPanel} grid gap-6 md:grid-cols-2`}>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">{t("about.why.title")}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.why.p1")}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.why.p2")}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.why.p3")}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.why.p4")}
          </p>

          <div className="pt-2">
            <Link
              to="/natural-burial"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/90 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {t("about.links.naturalBurial")}
              <BsArrowUpRight />
            </Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-white/40 shadow-inner shadow-slate-900/10 dark:border-slate-700/60">
          <div className="relative">
          <img
            src={donationImage}
            alt={t("about.donationAlt")}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-3 right-3 z-20">
              <ImageAudioButton id="about-donation" />
           </div>
           </div>
        </figure>
      </section>

      <section className={`${glassPanel} space-y-4`}>
        <h2 className="text-2xl font-semibold">{t("about.timelineTitle")}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t("about.timelineIntro")}
        </p>

        <div className="grid gap-4 md:grid-cols-5">
          {timeline.map(({ year, title, body }) => (
            <article
              key={year}
              className="group rounded-2xl border border-white/40 bg-white/70 p-4 shadow-inner shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 dark:border-slate-700/60 dark:bg-slate-900/55"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500 dark:text-emerald-300">
                {t(year)}
              </p>
              <h3 className="mt-2 text-base font-semibold text-slate-800 dark:text-slate-100">
                {t(title)}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t(body)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${glassPanel} space-y-6`}>
        <h2 className="text-2xl font-semibold">
          {t("about.storiesTitle")}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t("about.storiesIntro")}
        </p>

        <div className="grid gap-4 md:grid-cols-2">

          {photoStories.map(({ image, title, caption, link, audioId }) => (

            <figure
              key={title}
              className="overflow-hidden rounded-2xl border border-white/40 bg-white/60 shadow-inner shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 dark:border-slate-700/60 dark:bg-slate-900/55"
            >
              <div className="relative">
              <img
                src={image}
                alt={t(title)}
                className="h-56 w-full object-cover sm:h-64"
              />
               {/*Audio buttons*/}
               <div className="absolute bottom-3 right-3 z-20">
               <ImageAudioButton id={audioId} />
               </div>
              </div>

              <figcaption className="space-y-3 px-5 py-4">
                <div>
                  <h3 className="text-lg font-semibold">{t(title)}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {t(caption)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {link === "map" ? (
                    <Link
                      to="/sitemap"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:underline dark:text-slate-200"
                    >
                      {t("about.links.trailMap")}
                      <FaMapMarkedAlt className="text-sm" />
                    </Link>
                  ) : null}
                  {link === "ecology" ? (
                    <Link
                      to="/ecology"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:underline dark:text-slate-200"
                    >
                      {t("about.links.ecology")}
                      <BsArrowUpRight />
                    </Link>
                  ) : null}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${glassPanel} space-y-4`}>
        <h2 className="text-2xl font-semibold">{t("about.promptsTitle")}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t("about.promptsIntro")}
        </p>
        <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-2">
          {trailDiscoveryIdeas.map((idea) => (
            <div
              key={idea}
              className="flex items-start gap-2 rounded-2xl border border-white/40 bg-white/65 p-3 shadow-inner shadow-slate-900/5 dark:border-slate-700/60 dark:bg-slate-900/55"
            >
              <FaCompass className="mt-1 text-emerald-500" />
              <span>{t(idea)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${glassPanel} grid gap-6 md:grid-cols-2`}>
        <figure className="order-last overflow-hidden rounded-2xl border border-white/40 shadow-inner shadow-slate-900/10 dark:border-slate-700/60 md:order-first">
          <div className="relative">
            <img
            src={lakeshoreImage}
            alt={t("about.lakeAlt")}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-3 right-3 z-20">
         <ImageAudioButton id="about-lakeshore" />
         </div>
         </div>
        </figure>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">{t("about.promise.title")}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.promise.p1")}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("about.promise.p2")}
          </p>
          <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2">
              <FaLeaf className="mt-1 text-emerald-500" />
              <span>
                {t("about.promise.contactLead")}{" "}
                <Link
                  to="/contact"
                  className="underline decoration-emerald-400 decoration-2 underline-offset-4"
                >
                  {t("about.promise.contactLink")}
                </Link>
                .
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}