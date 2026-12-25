import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Copyright & Usage — Shubhranshu Sudeepta Panda",
  alternates: { canonical: "/copyright/" },
  description:
    "Copyright and permitted-use terms for the portfolio of Shubhranshu Sudeepta Panda.",
};

export default function CopyrightPage() {
  return (
    <div className="page">
      <main>
        <p>
          <Link href="/">Shubhranshu Sudeepta Panda</Link>
        </p>
        <h1>Copyright and usage</h1>
        <p>
          This portfolio is the personal work of Shubhranshu Sudeepta Panda. Its
          original design, written content, graphics, and presentation are
          protected and may not be copied or republished without permission.
        </p>

        <section>
          <h2>Ownership</h2>
          <p>
            Unless otherwise identified, the original visual design, layout,
            copy, project descriptions, and branded graphics on this website
            belong to Shubhranshu Sudeepta Panda.
          </p>
        </section>
        <section>
          <h2>Restricted use</h2>
          <p>
            You may not reproduce, adapt, distribute, sell, publish, or present
            substantial parts of this website as your own, including close
            recreations of its distinctive design and content, without prior
            written permission.
          </p>
        </section>
        <section>
          <h2>Permitted use</h2>
          <p>
            You may link to this website, view it for personal or recruitment
            purposes, and quote brief excerpts with clear attribution and a link
            to the original page.
          </p>
        </section>
        <section>
          <h2>Requests</h2>
          <p>
            For licensing, reuse, attribution, or copyright concerns, contact{" "}
            <a href="mailto:shubhranshusudeeptapanda@gmail.com">
              shubhranshusudeeptapanda@gmail.com
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="muted">
        © 2026 Shubhranshu Sudeepta Panda. All rights reserved. Effective 11
        July 2026.
      </footer>
    </div>
  );
}
