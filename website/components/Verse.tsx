"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { Scenery } from "./Scenery";

const KJV =
  "For there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease. Though the root thereof wax old in the earth, and the stock thereof die in the ground; yet through the scent of water it will bud, and bring forth boughs like a plant.";

const LSG =
  "Un arbre a de l’espérance : Quand on le coupe, il repousse, Il produit encore des rejetons ; Quand sa racine a vieilli dans la terre, Quand son tronc meurt dans la poussière, Il reverdit à l’approche de l’eau, Il pousse des branches comme une jeune plante.";

/** Full-bleed verse band with the complete Job 14:7–9 passage over still-water scenery. */
export function VerseBand({ id = "verse" }: { id?: string }) {
  const { lang } = useLang();
  const fr = lang === "fr";

  return (
    <section id={id} className="verse-band" aria-labelledby={`${id}-cite`}>
      <div className="verse-band-scene" aria-hidden="true">
        <Scenery variant="water" lazy />
      </div>
      <div className="verse-band-veil" aria-hidden="true" />
      <div className="wrap verse-band-inner">
        <figure className="verse-band-figure">
          <blockquote className="display verse-band-quote">
            <p>{fr ? LSG : KJV}</p>
          </blockquote>
          <figcaption id={`${id}-cite`} className="verse-band-cite">
            <span className="verse-band-ref">Job 14:7–9</span>
            <span className="verse-band-version">{fr ? "Louis Segond 1910" : "King James Version"}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Compact scenic verse strip for interior pages. */
export function VerseBanner({ id = "page-verse" }: { id?: string }) {
  const { lang, t } = useLang();
  const fr = lang === "fr";

  return (
    <section id={id} className="verse-banner" aria-label="Job 14:7–9">
      <div className="verse-banner-scene" aria-hidden="true">
        <Scenery variant="dawn" stars={false} lazy />
      </div>
      <div className="verse-banner-veil" aria-hidden="true" />
      <div className="wrap verse-banner-inner">
        <p className="display verse-banner-quote">
          {fr
            ? "« Un arbre a de l’espérance : Quand on le coupe, il repousse. »"
            : "“For there is hope of a tree, if it be cut down, that it will sprout again.”"}
        </p>
        <div className="verse-banner-meta">
          <p className="verse-banner-cite">
            <span>Job 14:7</span>
            {fr ? "Louis Segond 1910" : "King James Version"}
          </p>
          <Link href="/#verse" className="text-link">
            {t("Read the whole passage", "Lire le passage entier")}
          </Link>
        </div>
      </div>
    </section>
  );
}
