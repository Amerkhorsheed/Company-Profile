/** A heading whose second phrase sits on its own line in a softer ink. */
export default function TwoPartHeading({ as: Tag = "h2", title, accent, className = "", id }) {
  return (
    <Tag className={className} id={id}>
      {title}
      {accent && (
        <>
          {" "}
          <span className="heading-soft">{accent}</span>
        </>
      )}
    </Tag>
  );
}
