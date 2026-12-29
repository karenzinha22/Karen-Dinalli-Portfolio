export function ApplicantsRole() {
  return (
    <section className="ap-section" aria-labelledby="applicants-role-heading">
      <div className="ap-column ap-stack">
        <div className="ap-role">
          <p className="ap-kicker">3.0 · MY ROLE & STACK</p>
          <h2 id="applicants-role-heading" className="ap-title ap-role__heading">
            My role
          </h2>
          <p className="ap-lede">
            I owned the product scope, interface design, component system and AI integration,
            working closely with a team of one Product Manager and one Developer.
          </p>
        </div>

        <div className="ap-role">
          <h3 className="ap-title ap-role__heading">Stack</h3>
          <p className="ap-lede">
            Figma, FigJam and Confluence supported my design process, from exploring ideas and
            structuring information to documenting decisions.
          </p>
          <p className="ap-lede ap-lede--follow">
            I also integrated AI tools into different stages of my workflow. ChatGPT and Claude
            helped me explore design directions, analyse DataDog metrics and make sense of
            research findings. I used Granola to capture user interviews and generate meeting
            notes, while Claude helped synthesise the findings into a report with key insights
            and improvement opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
