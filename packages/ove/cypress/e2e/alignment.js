describe("alignment", function () {
  it("it should re-draw the labels of features/parts/primers when a feature is so long that the middle of the label does not fit into view", function () {
    cy.visit("#/Alignment");
    cy.get(".tg-alignment-visibility-toggle").click();
    cy.contains("cds feature").should("not.exist");
    cy.get(".bp3-popover .bp3-menu-item:contains(Features)").click();
    cy.contains("cds feature");
    cy.get(".tg-alignment-visibility-toggle").click();
    cy.contains("text", "long feat whose label should still appear").should(
      "be.visible"
    );
  });
  it("it should show an unmapped warning", function () {
    cy.visit("#/Alignment");
    cy.get(".bp3-icon-warning-sign");
  });

  it("allowTrimming should work properly", function () {
    cy.visit("#/Alignment");
    cy.get(`[data-tick-mark="20"]:first`).rightclick();
    cy.get(".tg-trimmed-region").should("not.exist");
    cy.contains("Ignore Before").should("not.exist");
    cy.tgToggle("allowTrimming");
    cy.get(`[data-tick-mark="20"]:first`).rightclick();
    cy.contains("Ignore Before").click();
    cy.get(".tg-trimmed-region").should("exist");
  });
  it("allowTrackRearrange should work properly", function () {
    cy.visit("#/Alignment");
    cy.get(".isDragDisabled").should("exist");
    cy.tgToggle("allowTrackRearrange");
    cy.get(".isDragDisabled").should("not.exist");
  });
  it("allowTrackNameEdit should work properly and shouldAutosave should work properly for alignments", function () {
    cy.visit("#/Alignment");
    cy.contains("F05206 lallasdfasldfalsdflasdf");
    cy.get(`.veAlignmentType:contains(Multiple Sequence Alignment)`);
    cy.get(".edit-track-name-btn").should("not.exist");
    cy.tgToggle("shouldAutosave");
    cy.tgToggle("allowTrackNameEdit");
    cy.get(".edit-track-name-btn:first").click();
    // eslint-disable-next-line cypress/no-unnecessary-waiting
    cy.wait(0);
    cy.focused().type("{selectall}asdfasdf{enter}");
    cy.contains("F05206 lallasdfasldfalsdflasdf").should("not.exist");
    cy.contains(".alignmentTrackNameDiv", "asdfasdf");
    cy.get(`.veAlignmentType:contains(Multiple Sequence Alignment)`);
    cy.contains("Autosave Triggered");
  });
  it("adding selection right click options should work", function () {
    cy.visit("#/Alignment");
    cy.tgToggle("addSelectionRightClickOptions");
    cy.selectAlignmentRange(10, 20);
    cy.get(".veAlignmentSelectionLayer:first").rightclick({ force: true });
    cy.contains(".bp3-menu-item", "I'm an additional option").click();
    cy.contains(".bp3-toast", "You did it");
  });
  it("overriding right click options should work", function () {
    cy.visit("#/Alignment");
    cy.tgToggle("overrideSelectionRightClick");
    cy.selectAlignmentRange(10, 20);
    cy.get(".veAlignmentSelectionLayer:first").rightclick({ force: true });
    cy.contains(".bp3-toast", "lezzz goooo!");
  });
  it("selection right click options should work and the additionalTopEl should be visible", function () {
    cy.visit("#/Alignment");
    cy.contains("Additional Top El");
    cy.selectAlignmentRange(10, 20);
    cy.get(".veAlignmentSelectionLayer:first").rightclick({ force: true });
    cy.contains(".bp3-menu-item", "Copy Selection of F05224 as Fasta");
    cy.contains(".bp3-menu-item", "Copy Selection of All Alignments ").click();
    cy.contains(".bp3-toast", "Selection Copied");
  });

  it("dragging in the alignment should only allow non-origin wrapping selections", function () {
    cy.visit("#/Alignment");
    cy.get(".veAlignmentName");
    cy.scrollAlignmentToPercent(0.0257);
    cy.get(`[data-alignment-track-index="1"] [data-test=100]`).click();
    cy.get("body").type("{shift}", { release: false });
    cy.get(`[data-alignment-track-index="1"] [data-test=110]`).click();
    cy.get(`[title="Selecting 10 bps from 101 to 110"]`);
    cy.get(`[title="Caret Between Bases 100 and 101"]`)
      .first()
      .then(el => {
        cy.get(`[data-alignment-track-index="1"] [data-test=120]`)
          .first()
          .then(el2 => {
            cy.dragBetweenSimple(el, el2);
          });
      });
    cy.get(`[title="Selecting 11 bps from 111 to 121"]`);
    cy.get(`[title="Caret Between Bases 121 and 122"]`).then(el => {
      cy.get(`[data-alignment-track-index="1"] [data-test=100]`)
        .first()
        .then(el2 => {
          cy.dragBetweenSimple(el, el2);
        });
    });
    cy.get(`[title="Selecting 10 bps from 101 to 110"]`);
  });
  it("shift clicking in the alignment should only allow non-origin wrapping selections (no selection present)", function () {
    cy.visit("#/Alignment");
    cy.contains(`[data-alignment-track-index="1"] text`, 10).click();
    cy.get("body").type("{shift}", { release: false });
    cy.scrollAlignmentToPercent(0.99);
    cy.contains(`[data-alignment-track-index="1"] text`, 3510).click();
    cy.get(`[title="Selecting 3500 bps from 11 to 3510"]`);
  });
  it("the alignment should show axis numbers correctly", function () {
    cy.visit("#/Alignment?alignmentDataId=39");
    cy.get(".veAlignmentName");
    cy.scrollAlignmentToPercent(0.3);
    cy.contains(`[data-alignment-track-index="5"] .veAxis`, "290");
    cy.contains(`[data-alignment-track-index="5"] .veAxis`, "300");
    cy.contains(`[data-alignment-track-index="5"] .veAxis`, "310");
  });
  it("shift clicking in the alignment should only allow non-origin wrapping selections (with a selection already present)", function () {
    cy.visit("#/Alignment");
    // cy.tgToggle("isFullyZoomedOut");
    cy.get(`[data-alignment-track-index="1"]`);
    cy.selectAlignmentRange(56, 67);

    cy.get("body").type("{shift}", { release: false });
    cy.scrollAlignmentToPercent(0.99);
    cy.contains(`[data-alignment-track-index="1"] text`, 3510).click();
    cy.get(`[title="Selecting 3455 bps from 56 to 3510"]`);
  });
  it("scrolls the yellow scroll handle correctly", function () {
    cy.visit("#/Alignment");
    cy.contains("F05233").should("not.exist");
    cy.get(`[data-lane-index="13"]`).click();
    cy.contains("F05233").should("exist");
  });
  it("can turn on/off the axis with one click", function () {
    cy.visit("#/Alignment");
    cy.contains(".alignmentHolder .veRowViewAxis", 1);
    cy.get("button .bp3-icon-eye-open").click();

    cy.contains(".bp3-menu-item", "Axis").click();
    cy.contains(".alignmentHolder .veRowViewAxis", 1).should("not.exist");
  });

  it("can drag the alignment", function () {
    cy.visit("#/Alignment");
    //cy.get(".veAlignmentSelectionLayer").should("not.exist"); djr this class is used by other dom elements
    cy.get(`[title="Selecting 1001 bps from 997 to 1997"]`).should("not.exist");
    cy.tgToggle("isFullyZoomedOut");

    cy.contains("text", "1000").then(el => {
      cy.contains("text", "2000")
        .first()
        .then(el2 => {
          cy.dragBetweenSimple(el, el2);
        });
    });
    cy.get(`[title="Selecting 1001 bps from 997 to 1997"]`).should(
      "be.visible"
    );
  });
  /**
   * This verifies that clicking is disabled by clicking on the screen after toggle
   * and making sure a selection caret does not appear
   */
  it("can disable clicking and dragging within the alignment", function () {
    cy.visit("#/Alignment");
    cy.tgToggle("noClickDragHandlers");
    //cy.get(".veAlignmentSelectionLayer").should("not.exist"); this class is used by other elemnents in the dom
    cy.get(".selectionLayerCaret").should("not.be.visible");
    cy.tgToggle("isFullyZoomedOut");
    cy.contains("text", "1000").then(el => {
      cy.contains("text", "2000")
        .first()
        .then(el2 => {
          cy.dragBetweenSimple(el, el2);
        });
    });
    cy.get(".selectionLayerCaret").should("not.be.visible");
  });
  it("dragging the track name handle should resize the name column and keep click-to-select accurate", function () {
    // read the width React set (a negative value would be ignored by the browser,
    // so the on-screen width can't detect a bad value)
    const reactWidth = el => {
      const key = Object.keys(el).find(k => k.startsWith("__reactProps$"));
      return el[key].style.width;
    };
    const dragHandle = dx => {
      cy.get(".veAlignmentNameDragHandle")
        .first()
        .then(handle => {
          const { left } = handle[0].getBoundingClientRect();
          cy.wrap(handle).trigger("mousedown", { clientX: left });
          cy.document().trigger("mousemove", { clientX: left - dx });
          cy.document().trigger("mouseup", { clientX: left - dx });
        });
    };
    cy.visit("#/Alignment");
    cy.get(".veAlignmentName");
    cy.get(".alignmentTrackName")
      .first()
      .should(el => expect(reactWidth(el[0])).to.equal(137));

    // drag 60px to the left: 140 -> 80
    dragHandle(60);
    cy.get(".alignmentTrackName")
      .first()
      .should(el => {
        expect(reactWidth(el[0])).to.equal(77);
        expect(el[0].getBoundingClientRect().width).to.be.closeTo(77, 1);
      });

    // clicking a base should still put the caret right next to it
    cy.get(`[data-alignment-track-index="1"] [data-test=20]`).first().click();
    cy.get(`[title="Caret Between Bases 20 and 21"]`);

    // dragging far to the left should clamp to the minimum width (50)
    dragHandle(500);
    cy.get(".alignmentTrackName")
      .first()
      .should(el => expect(reactWidth(el[0])).to.equal(47));
  });
  it("narrowing the track name column should render the sequence up to the right edge", function () {
    cy.visit("#/Alignment");
    cy.get(".veAlignmentName");
    // drag the name column from 140 down to the minimum (50)
    cy.get(".veAlignmentNameDragHandle")
      .first()
      .then(handle => {
        const { left } = handle[0].getBoundingClientRect();
        cy.wrap(handle).trigger("mousedown", { clientX: left });
        cy.document().trigger("mousemove", { clientX: left - 200 });
        cy.document().trigger("mouseup", { clientX: left - 200 });
      });
    const trackTexts = doc =>
      doc.querySelectorAll(
        '[data-alignment-track-index="1"] text.ve-monospace-font'
      );
    // Only the sequence chunks in view are rendered. Scroll to where a chunk starts
    // inside the 90px that a viewport computed with the old 140px column would miss.
    cy.window().then(win => win.Cypress.scrollAlignmentToPercent(0.5));
    cy.window().should(win => {
      expect(trackTexts(win.document).length).to.be.at.least(2);
    });
    cy.window().then(win => {
      const holder = win.document.querySelector(".alignmentHolder");
      const [a, b] = trackTexts(win.document);
      const chunkW = Number(b.getAttribute("x")) - Number(a.getAttribute("x"));
      const seqWidth = a.closest("svg").getBoundingClientRect().width;
      const oldVw = holder.clientWidth - 140;
      const newVw = holder.clientWidth - 50;
      let percent;
      for (let p = 0.01; p < 0.99 && percent === undefined; p += 0.0005) {
        const oldEnd = p * (seqWidth - oldVw) + oldVw;
        const newEnd = p * (seqWidth - newVw) + newVw;
        const chunkStart = Math.ceil(oldEnd / chunkW) * chunkW;
        if (chunkStart > oldEnd + 2 && chunkStart < newEnd - 30) percent = p;
      }
      expect(percent).to.be.a("number");
      win.Cypress.scrollAlignmentToPercent(percent);
    });
    cy.get(".alignmentHolder").should(holderEl => {
      const holder = holderEl[0];
      const paneRight =
        holder.getBoundingClientRect().left + holder.clientWidth;
      const rendered = [...trackTexts(holder.ownerDocument)].map(t =>
        t.getBoundingClientRect()
      );
      expect(
        rendered.some(r => r.left < paneRight - 5 && r.right >= paneRight - 5),
        "a sequence chunk reaches the right edge of the view"
      ).to.equal(true);
    });
  });
});

Cypress.on("uncaught:exception", (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  console.warn("err, runnable:", err, runnable);
  return false;
});
