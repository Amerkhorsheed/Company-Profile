import ArtPanel from "../../components/ArtPanel/ArtPanel.jsx";
import ButtonLink from "../../components/ButtonLink/ButtonLink.jsx";
import ChipList from "../../components/ChipList/ChipList.jsx";
import PageHero from "../../components/PageHero/PageHero.jsx";
import styles from "./DivisionHero.module.css";

/** Opening of a division page: its promise, its illustration and what it delivers. */
export default function DivisionHero({ solution }) {
  const { overview } = solution;
  return (
    <PageHero
      trail={[
        { href: "/", label: "Home" },
        { href: "/solutions", label: "Solutions" },
        { label: solution.name },
      ]}
      title={overview.title}
      accent={overview.accent}
      lead={overview.paragraphs[0]}
      aside={<ArtPanel slug={solution.slug} />}
      wave={false}
    >
      <div className={styles.extras}>
        <ChipList items={overview.capabilities} />
        <div className={styles.actions}>
          <ButtonLink href="/contact">Discuss your project</ButtonLink>
          {solution.sections[0] && (
            <ButtonLink href={`#${solution.sections[0].id}`} variant="ghost" icon="chevronDown">
              See the details
            </ButtonLink>
          )}
        </div>
      </div>
    </PageHero>
  );
}
