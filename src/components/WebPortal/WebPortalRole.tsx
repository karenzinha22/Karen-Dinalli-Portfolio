import { Label } from './WebPortalPrimitives';

export function WebPortalRole() {
  return (
    <section className="wp-section" aria-labelledby="wp-role-heading">
      <div className="page-container">
        <Label>4.0 · MY ROLE & STACK</Label>
        <div className="wp-role-split">
          <div className="wp-role">
            <h2 id="wp-role-heading" className="wp-role__heading">
              My role
            </h2>
            <p className="wp-body">
              Working alongside another Product Designer, we shared responsibility for the
              overall page architecture, user research and interviews. Once the structure and
              direction were defined, I owned the Search and Transaction screens, leading the
              interface design, exploring solutions and collaborating closely with the Product
              Manager and engineering team.
            </p>
          </div>
          <div className="wp-role">
            <h3 className="wp-role__heading">Stack</h3>
            <p className="wp-body">
              Figma and FigJam supported the design process, from exploring ideas to creating
              and refining prototypes.
            </p>
            <p className="wp-body">
              I used Claude to explore design directions and iterate on solutions, while Lovable
              and v0 helped me generate alternative prototype variations to compare different
              approaches and evaluate the results. ChatGPT supported me in crafting prompts for
              these explorations.
            </p>
            <p className="wp-body">
              I used the prototypes in refinement meetings to present design proposals, gather
              feedback and discuss solutions with the team.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
