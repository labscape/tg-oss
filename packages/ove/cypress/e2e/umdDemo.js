// UMDDemo.html loads the published UMD bundle from unpkg. To test this repo's code instead, build
// the bundle here (only the CI job that runs this spec pays for it) and serve it in place of the
// unpkg files.
const UNPKG = "https://unpkg.com/@opencloning/tg-oss-ove";
const DIST = "../../dist/ove";

describe("umd demo", function () {
  before(() => {
    cy.task("buildUmd", null, { timeout: 300000 });
  });
  beforeEach(() => {
    cy.readFile(`${DIST}/index.umd.js`).then(body =>
      cy.intercept("GET", `${UNPKG}/index.umd.js`, {
        body,
        headers: { "content-type": "application/javascript" }
      })
    );
    cy.readFile(`${DIST}/style.css`).then(body =>
      cy.intercept("GET", `${UNPKG}/style.css`, {
        body,
        headers: { "content-type": "text/css" }
      })
    );
  });
  it(`the umd demo should load and show the editors`, () => {
    cy.visit("/UMDDemo.html");
    cy.contains("Untitled Sequence");
    cy.contains("Another Sequence");
    cy.contains("Wait for Me!");
    cy.contains(".veRowViewFeature", "2nd Feature");
  });
  it("reuses a mount node and keeps portal styling until the last editor closes", () => {
    cy.visit("/UMDDemo.html");
    cy.contains("Wait for Me!");
    cy.window().then(win => {
      win.eval("editor.close(); editor2.close(); editor3.close();");
    });
    cy.get("body").should("not.have.class", "tg-ove-editor-mounted");

    let first;
    let second;
    let mount;
    cy.window().then(win => {
      mount = win.document.createElement("div");
      mount.id = "lifecycle-test";
      win.document.body.appendChild(mount);
      first = win.createVectorEditor(mount, { editorName: "LifecycleFirst" });
      second = win.createVectorEditor("createDomNodeForMe", {
        editorName: "LifecycleSecond"
      });
    });
    cy.get("#lifecycle-test .LifecycleFirst").should("exist");
    cy.get(".LifecycleSecond").should("exist");
    cy.window().then(win => {
      first = win.createVectorEditor(mount, { editorName: "LifecycleUpdated" });
    });
    cy.get("#lifecycle-test .LifecycleUpdated").should("exist");
    cy.get("#lifecycle-test .LifecycleFirst").should("not.exist");
    cy.then(() => first.close());
    cy.get("body").should("have.class", "tg-ove-editor-mounted");
    cy.then(() => second.close());
    cy.get("body").should("not.have.class", "tg-ove-editor-mounted");
  });
  it("can remount a standalone editor after unmounting its exposed root", () => {
    cy.visit("/UMDDemo.html");
    cy.contains("Wait for Me!");

    let mount;
    let oldRoot;
    cy.window().then(win => {
      mount = win.document.body.appendChild(win.document.createElement("div"));
      oldRoot = win.createVectorEditor(mount, {
        editorName: "BeforeUnmount"
      }).renderResponse;
    });
    cy.get(".BeforeUnmount").should("exist");
    cy.window().then(win => {
      oldRoot.unmount();
      const newRoot = win.createVectorEditor(mount, {
        editorName: "AfterRemount"
      }).renderResponse;
      expect(newRoot).not.to.equal(oldRoot);
      oldRoot.unmount();
      expect(win.createVectorEditor(mount).renderResponse).to.equal(newRoot);
      win.createVectorEditor(mount, { editorName: "AfterRemount" });
    });
    cy.get(".BeforeUnmount").should("not.exist");
    cy.get(".AfterRemount").should("exist");
  });
});
