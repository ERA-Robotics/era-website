import Link from "next/link";
import type { ReactNode } from "react";

/** A block of article content. Text supports [links](/path) and **bold**. */
export type Block =
  | { type: "p" | "h2" | "h3" | "quote" | "note"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

const inlinePattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** Turns [text](href) and **bold** into links and <strong>; everything else stays plain text. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] !== undefined) {
      const href = match[2];
      parts.push(
        href.startsWith("/") ? (
          <Link key={index} href={href}>
            {match[1]}
          </Link>
        ) : (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">
            {match[1]}
          </a>
        ),
      );
    } else {
      parts.push(<strong key={index}>{match[3]}</strong>);
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Plain text of a block's inline markup, for reading-time and schema use. */
export function plainText(text: string) {
  return text.replace(inlinePattern, (_, linkText, _href, bold) => linkText ?? bold);
}

export function blockWords(blocks: Block[]) {
  const text = blocks
    .map((block) =>
      "text" in block
        ? block.text
        : "items" in block
          ? block.items.join(" ")
          : [...block.head, ...block.rows.flat()].join(" "),
    )
    .join(" ");
  return plainText(text).split(/\s+/).filter(Boolean).length;
}

export function slugify(text: string) {
  return plainText(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={slugify(block.text)}>
                <Inline text={block.text} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i}>
                <Inline text={block.text} />
              </h3>
            );
          case "quote":
            return (
              <blockquote key={i}>
                <Inline text={block.text} />
              </blockquote>
            );
          case "note":
            return (
              <p key={i} className="prose-note">
                <Inline text={block.text} />
              </p>
            );
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List key={i}>
                {block.items.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return (
              <div className="prose-table" key={i}>
                <table>
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell} scope="col">
                          <Inline text={cell} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              <Inline text={cell} />
                            </th>
                          ) : (
                            <td key={c}>
                              <Inline text={cell} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return (
              <p key={i}>
                <Inline text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
